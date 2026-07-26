'use strict';
/*
 * Camumila · Matemática — servidor MVP (Node puro, zero dependências).
 * - Serve o front-end estático em /public
 * - POST /api/evaluate: avalia a explicação livre do aluno (o "teach-back" Feynman)
 *     • com ANTHROPIC_API_KEY definido  -> usa Claude (Haiku 4.5), contrato JSON estrito
 *     • sem chave / em erro             -> avaliador heurístico (modo demonstração)
 *
 * Rodar:  node server.js   (porta 3000; PORT env para trocar)
 * IA real: defina a variável de ambiente ANTHROPIC_API_KEY antes de iniciar.
 */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const MODEL = process.env.CAMUMILA_MODEL || 'claude-haiku-4-5-20251001';
const HAS_KEY = !!process.env.ANTHROPIC_API_KEY;
const LIMIAR_IC = 75;

// ---------- carregar conteúdo ----------
const NODES_PATH = path.join(__dirname, 'content', 'nodes.json');
let NODES = [];
let NODE_BY_ID = {};
function loadNodes() {
  try {
    NODES = JSON.parse(fs.readFileSync(NODES_PATH, 'utf8'));
    NODE_BY_ID = {};
    for (const n of NODES) NODE_BY_ID[n.id] = n;
    console.log(`[camumila] ${NODES.length} nós carregados.`);
  } catch (e) {
    console.error('[camumila] falha ao ler content/nodes.json:', e.message);
    NODES = []; NODE_BY_ID = {};
  }
}
loadNodes();

// ---------- utilidades ----------
function normalizar(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}
function clamp01(x) { return Math.max(0, Math.min(1, x)); }

// ---------- avaliador heurístico (fallback sem IA) ----------
const STOP = new Set(['o','a','os','as','de','do','da','das','dos','que','em','e','um','uma','no','na','com','por','se','ao','pra','para','sao','ser','isso','tem','the']);
function stems(txt) { return txt.split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.slice(0, 5)); }
function keywordHit(kwNorm, textStems) {
  const kw = kwNorm.split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.slice(0, 5));
  if (!kw.length) return textStems.includes(kwNorm.slice(0, 5)) ? 1 : 0;
  let hit = 0; for (const k of kw) if (textStems.includes(k)) hit++;
  const frac = hit / kw.length;
  return frac >= 0.6 ? 1 : frac; // crédito parcial por radicais de palavra
}
function avaliarHeuristico(node, explicacao) {
  const texto = normalizar(explicacao);
  const nPalavras = texto.split(/\s+/).filter(Boolean).length;
  const textStems = stems(texto);
  const criterios = {};
  let score = 0, somaPeso = 0;

  for (const c of node.criterios_maestria) {
    const chaves = (c.palavras_chave || []).map(normalizar);
    let acc = 0;
    for (const k of chaves) acc += keywordHit(k, textStems);
    let s = chaves.length ? acc / chaves.length : 0.5;
    if (nPalavras < 6) s *= 0.5; // penaliza explicação curtíssima
    s = clamp01(s);
    criterios[c.id] = Number(s.toFixed(2));
    score += s * c.peso; somaPeso += c.peso;
  }
  const scoreGlobal = somaPeso ? score / somaPeso : 0;

  // portão de maestria (mesma lógica do MVP)
  const nucleoOk = node.criterios_maestria.every(c => !c.nucleo || criterios[c.id] >= 0.6);
  const pesadosOk = node.criterios_maestria.every(c => c.peso < 0.25 || criterios[c.id] >= 0.5);
  const dominou = (scoreGlobal * 100 >= LIMIAR_IC) && nucleoOk && pesadosOk;

  // critério mais fraco = lacuna principal
  let lacuna = null, min = 2;
  for (const c of node.criterios_maestria) {
    if (!dominou && criterios[c.id] < min) { min = criterios[c.id]; lacuna = c.id; }
  }

  const idx = node.criterios_maestria.findIndex(c => c.id === lacuna);
  const critLac = idx >= 0 ? node.criterios_maestria[idx] : null;
  const andaime = (node.estudio && node.estudio.andaimes && node.estudio.andaimes[idx]) || (critLac && critLac.desc) || '';

  let cami_fala, dica;
  if (dominou) {
    cami_fala = 'Aaah, agora eu ENTENDI! 💡 Você não decorou — você me explicou de verdade. Valeu!';
    dica = '';
  } else if (nPalavras < 4) {
    cami_fala = 'Hmm, me conta um pouco mais? Fala como se eu tivesse 12 anos. 🙂';
    dica = 'Tente escrever pelo menos uma frase inteira explicando o porquê.';
  } else {
    cami_fala = `Quase! Ainda não ficou claro pra mim: ${critLac ? critLac.desc.toLowerCase() : 'o porquê'}… 🤔`;
    dica = andaime ? `Pensa nisto: ${andaime}` : 'Foque no “porquê”, não só no “como”.';
  }

  return {
    modo: 'demo',
    criterios,
    score_global: Number(scoreGlobal.toFixed(2)),
    ic: Math.round(scoreGlobal * 100),
    veredito: dominou ? 'maestria' : (nPalavras < 4 ? 'incompreensivel' : 'lacuna'),
    lacuna_principal: lacuna,
    misconception_detectada: null,
    trecho_ancora: '',
    confianca: 0.5,
    dominado: dominou,
    cami_fala,
    dica,
  };
}

// ---------- avaliador com IA (Claude) ----------
function promptSistema(node) {
  const crit = node.criterios_maestria.map(c =>
    `  - ${c.id} (peso ${c.peso}${c.nucleo ? ', NÚCLEO' : ''}): ${c.desc}`).join('\n');
  const misc = (node.misconceptions || []).map(m => `  - ${m.cod}: ${m.sintoma}`).join('\n');
  return `Você é a Cami, uma pupila curiosa de ~12 anos, e também o avaliador de uma explicação de matemática.
O aluno está te ENSINANDO o conceito: "${node.titulo}".
Essência correta: ${node.essencia_1_frase}
Modelo mental alvo: ${node.modelo_mental_alvo}

RUBRICA (avalie cada critério de 0 a 1, com base APENAS no que o aluno escreveu):
${crit}

MISCONCEPTIONS a vigiar:
${misc || '  - (nenhuma catalogada)'}

REGRAS DE OURO:
- NUNCA revele a resposta nem a explicação correta. Se houver lacuna, faça uma pergunta socrática que ajude o aluno a chegar sozinho.
- A "dica" deve subir de dificuldade conforme o aluno já recebeu dicas (nº de dicas já dadas nesta sessão será informado).
- Se a evidência for insuficiente para julgar, seja conservador (confianca baixa).
- "cami_fala" é a SUA reação (Cami) ao que o aluno disse, calorosa e específica, na 1ª pessoa. Se ele acertou, comemore o entendimento.
- Cite em "trecho_ancora" um pedaço curto do que o aluno escreveu que justifica sua avaliação.

Responda SOMENTE com um objeto JSON (sem texto fora do JSON, sem crases) com EXATAMENTE estas chaves:
{"criterios":{${node.criterios_maestria.map(c => `"${c.id}":0..1`).join(',')}},"score_global":0..1,"veredito":"maestria|lacuna|incompreensivel","lacuna_principal":"<id ou null>","misconception_detectada":"<cod ou null>","trecho_ancora":"<citação curta>","confianca":0..1,"cami_fala":"<sua reação>","dica":"<pergunta socrática ou vazio se maestria>"}`;
}

function callClaude(system, userMsg) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      model: MODEL, max_tokens: 900, system,
      messages: [{ role: 'user', content: userMsg }],
    });
    const req = https.request({
      hostname: 'api.anthropic.com', path: '/v1/messages', method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-length': Buffer.byteLength(payload),
      },
    }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        try {
          const j = JSON.parse(d);
          if (j.error) return reject(new Error(j.error.message || 'erro da API'));
          const txt = (j.content && j.content[0] && j.content[0].text) || '';
          resolve(txt);
        } catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.write(payload); req.end();
  });
}

function extrairJSON(txt) {
  let t = txt.trim().replace(/^```(?:json)?/i, '').replace(/```$/,'').trim();
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) t = t.slice(a, b + 1);
  return JSON.parse(t);
}

async function avaliarComIA(node, explicacao, dicasDadas) {
  const system = promptSistema(node);
  const user = `Explicação do aluno:\n"""\n${explicacao}\n"""\nDicas já dadas nesta sessão: ${dicasDadas}.`;
  const txt = await callClaude(system, user);
  const r = extrairJSON(txt);

  // portão de maestria calculado pelo SERVIDOR (não confiamos cegamente no veredito do modelo)
  const crit = r.criterios || {};
  const nucleoOk = node.criterios_maestria.every(c => !c.nucleo || (crit[c.id] ?? 0) >= 0.6);
  const pesadosOk = node.criterios_maestria.every(c => c.peso < 0.25 || (crit[c.id] ?? 0) >= 0.5);
  const scoreGlobal = typeof r.score_global === 'number' ? r.score_global : 0;
  const dominado = (scoreGlobal * 100 >= LIMIAR_IC) && nucleoOk && pesadosOk &&
                   !r.misconception_detectada && (r.confianca ?? 0) >= 0.65;

  return {
    modo: 'ia',
    criterios: crit,
    score_global: Number(scoreGlobal.toFixed(2)),
    ic: Math.round(scoreGlobal * 100),
    veredito: dominado ? 'maestria' : (r.veredito || 'lacuna'),
    lacuna_principal: dominado ? null : (r.lacuna_principal || null),
    misconception_detectada: r.misconception_detectada || null,
    trecho_ancora: r.trecho_ancora || '',
    confianca: r.confianca ?? 0.7,
    dominado,
    cami_fala: r.cami_fala || (dominado ? 'Entendi! 💡' : 'Ainda não ficou claro pra mim…'),
    dica: dominado ? '' : (r.dica || ''),
  };
}

// ---------- HTTP ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

function servirEstatico(req, res) {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  const full = path.join(__dirname, 'public', path.normalize(urlPath));
  if (!full.startsWith(path.join(__dirname, 'public'))) { res.writeHead(403); return res.end('403'); }
  fs.readFile(full, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'content-type': MIME[path.extname(full)] || 'application/octet-stream' });
    res.end(buf);
  });
}

function lerBody(req) {
  return new Promise((resolve) => {
    let d = ''; req.on('data', c => d += c); req.on('end', () => resolve(d));
  });
}

const server = http.createServer(async (req, res) => {
  // API
  if (req.url === '/api/nodes' && req.method === 'GET') {
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ nodes: NODES, ia: HAS_KEY, limiar: LIMIAR_IC }));
  }
  if (req.url === '/api/evaluate' && req.method === 'POST') {
    try {
      const body = JSON.parse((await lerBody(req)) || '{}');
      const node = NODE_BY_ID[body.nodeId];
      if (!node) { res.writeHead(400); return res.end(JSON.stringify({ erro: 'nó desconhecido' })); }
      const expl = (body.explanation || '').toString().slice(0, 4000);
      const dicas = Number(body.hintsGiven || 0);
      let resultado;
      if (HAS_KEY && expl.trim().length >= 3) {
        try { resultado = await avaliarComIA(node, expl, dicas); }
        catch (e) { console.error('[camumila] IA falhou, usando heurística:', e.message); resultado = avaliarHeuristico(node, expl); }
      } else {
        resultado = avaliarHeuristico(node, expl);
      }
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify(resultado));
    } catch (e) {
      res.writeHead(500); return res.end(JSON.stringify({ erro: e.message }));
    }
  }
  // estático
  servirEstatico(req, res);
});

server.listen(PORT, () => {
  console.log(`\n🌼 Camumila · Matemática rodando em http://localhost:${PORT}`);
  console.log(`   Avaliação: ${HAS_KEY ? 'IA (Claude ' + MODEL + ')' : 'MODO DEMONSTRAÇÃO (heurístico — defina ANTHROPIC_API_KEY para IA real)'}\n`);
});
