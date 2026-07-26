'use strict';
/* Camumila · Matemática — engine do front (vanilla, sem build). */

const S = { nodes: [], byId: {}, ia: false, limiar: 75, progress: {} };
const LS = 'camumila.progress.v1';

// ---------- util ----------
const $ = (s, r = document) => r.querySelector(s);
const app = () => document.getElementById('app');
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function loadProgress() { try { S.progress = JSON.parse(localStorage.getItem(LS)) || {}; } catch { S.progress = {}; } }
function saveProgress() { localStorage.setItem(LS, JSON.stringify(S.progress)); }
function lvlClass(faixa) { const f = (faixa || '').toUpperCase(); if (f.startsWith('EM')) return 'm'; if (f.startsWith('ES')) return 's'; if (f.startsWith('AV')) return 'a'; return 'f'; }

const CONSTEL = [
  ['fracoes.', 'Frações'], ['inteiros.', 'Inteiros e sinais'], ['ordem.', 'Ordem das operações'],
  ['algebra.', 'Álgebra inicial'], ['eq1g.', 'Equações do 1º grau'],
];
function constelDe(id) { const c = CONSTEL.find(([p]) => id.startsWith(p)); return c ? c[1] : 'Outros'; }

function statusOf(n) {
  const p = S.progress[n.id];
  if (p && p.dominado) return 'dominado';
  const disp = (n.pre_requisitos || []).every(r => S.progress[r] && S.progress[r].dominado);
  if (p && p.ic > 0) return disp ? 'em_progresso' : 'em_progresso';
  return disp ? 'disponivel' : 'bloqueado';
}
function icDe(n) { const p = S.progress[n.id]; return p ? (p.ic || 0) : 0; }

// ---------- Cami (SVG) ----------
function cami(mood = 'curiosa', size = 46) {
  const glow = mood === 'iluminada' || mood === 'feliz';
  const belly = glow ? 'var(--gold-lite)' : (mood === 'confusa' ? 'var(--gold)' : 'var(--gold-lite)');
  let eyes = '<circle cx="26" cy="31" r="2" fill="#fff"/><circle cx="34" cy="31" r="2" fill="#fff"/>';
  let mouth = '';
  if (mood === 'confusa') mouth = '<path d="M22 26 q3 -3 6 -1" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  if (mood === 'feliz' || mood === 'iluminada') mouth = '<path d="M25 37 q5 4 10 0" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  return `<svg width="${size}" height="${size}" viewBox="0 0 60 60" aria-label="Cami, ${mood}">
    <ellipse cx="18" cy="24" rx="9" ry="5" fill="var(--teal-2)" opacity=".32" transform="rotate(-25 18 24)"/>
    <ellipse cx="42" cy="24" rx="9" ry="5" fill="var(--teal-2)" opacity=".32" transform="rotate(25 42 24)"/>
    <circle class="${glow ? 'glow' : ''}" cx="30" cy="34" r="${glow ? 18 : 16}" fill="var(--gold)" opacity=".24"/>
    <circle cx="30" cy="33" r="13" fill="var(--primary)"/>
    <circle class="${glow ? 'glow' : ''}" cx="30" cy="38" r="${glow ? 7 : 6}" fill="${belly}"/>
    ${eyes}${mouth}
    <path d="M25 20 q-4 -7 -8 -8" stroke="var(--primary)" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <path d="M35 20 q4 -7 8 -8" stroke="var(--primary)" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <circle cx="17" cy="12" r="1.7" fill="var(--gold)"/><circle cx="43" cy="12" r="1.7" fill="var(--gold)"/>
  </svg>`;
}

// ---------- topbar ----------
function topbar() {
  const iaBadge = S.ia ? '<span class="badge ia">✦ IA ativa</span>' : '<span class="badge demo" title="Defina ANTHROPIC_API_KEY para avaliação com IA">◐ Modo demonstração</span>';
  return `<div class="topbar">
    <a class="brand" href="#/mapa">
      <svg viewBox="0 0 48 48"><g fill="none" stroke="var(--primary)" stroke-width="2.2">
        <ellipse cx="24" cy="14" rx="4.2" ry="7"/><ellipse cx="34" cy="20" rx="4.2" ry="7" transform="rotate(60 34 20)"/>
        <ellipse cx="34" cy="30" rx="4.2" ry="7" transform="rotate(120 34 30)"/><ellipse cx="24" cy="36" rx="4.2" ry="7"/>
        <ellipse cx="14" cy="30" rx="4.2" ry="7" transform="rotate(60 14 30)"/><ellipse cx="14" cy="20" rx="4.2" ry="7" transform="rotate(120 14 20)"/></g>
        <circle cx="24" cy="25" r="6.5" fill="var(--gold)"/><circle cx="24" cy="25" r="10" fill="var(--gold)" opacity=".28"/></svg>
      <span><b>Camumila</b> <span style="color:var(--ink-soft)">· Matemática</span><br><span class="sub">Entenda de verdade. Com calma.</span></span>
    </a>
    <span class="grow"></span>
    ${iaBadge}
    <button class="iconbtn" id="tgl" aria-label="Alternar tema">◐</button>
  </div>`;
}
function wireTopbar() {
  const b = $('#tgl'); if (!b) return;
  b.onclick = () => {
    const root = document.documentElement;
    const cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
  };
}

// ---------- navegação ----------
function nav(active) {
  const items = [['#/mapa', 'Mapa'], ['#/perfil', 'Perfil']];
  return `<div class="nav-pills">${items.map(([h, t]) => `<a href="${h}" class="${active === h ? 'on' : ''}">${t}</a>`).join('')}</div>`;
}

// ---------- MAPA ----------
function renderMapa() {
  const groups = {}; const order = [];
  for (const n of S.nodes) { const g = n.modulo || constelDe(n.id); if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(n); }
  const dominados = S.nodes.filter(n => statusOf(n) === 'dominado').length;

  let html = topbar() + `<div class="shell">${nav('#/mapa')}
    <p class="kicker">sua trilha</p>
    <h1 class="h1">Mapa de conhecimento</h1>
    <p class="lede">Cada nó abre quando os pré-requisitos estão dominados. Você domina um nó quando consegue <b>explicá-lo</b> à Cami — não quando clica. <b>${dominados}</b> de ${S.nodes.length} dominados.</p>`;

  for (const g of order) {
    html += `<div class="constel">🌳 ${esc(g)} <span class="bar"></span></div><div class="grid">`;
    for (const n of groups[g]) {
      const st = statusOf(n); const ic = icDe(n);
      const stTag = { dominado: '<span class="state dom">✓ Dominado</span>', em_progresso: `<span class="state prog">● Em progresso</span>`, disponivel: '<span class="state disp">▸ Disponível</span>', bloqueado: '<span class="state blq">🔒 Bloqueado</span>' }[st];
      const ring = st === 'dominado'
        ? `<div class="ring gold" style="--p:100%"><span class="v">✓</span></div>`
        : `<div class="ring" style="--p:${ic}%"><span class="v">${ic || ''}</span></div>`;
      const clickable = st !== 'bloqueado';
      html += `<button class="node ${st === 'bloqueado' ? 'bloqueado' : ''}" ${clickable ? `data-go="#/no/${n.id}"` : 'disabled'}>
        <div class="row"><span class="lvl ${lvlClass(n.faixa)}">${esc(n.faixa)}</span><span class="tit">${esc(n.titulo)}</span>${ring}</div>
        <div class="ess">${esc(n.essencia_1_frase)}</div>
        <div class="foot">${stTag}${st === 'bloqueado' ? `<span class="xs muted">falta: ${esc(faltando(n))}</span>` : ''}</div>
      </button>`;
    }
    html += `</div>`;
  }
  html += `</div>${footer()}`;
  app().innerHTML = html; wireTopbar(); wireGo();
}
function faltando(n) {
  const f = (n.pre_requisitos || []).filter(r => !(S.progress[r] && S.progress[r].dominado)).map(r => (S.byId[r] ? S.byId[r].titulo : r));
  return f.slice(0, 2).join(', ');
}

// ---------- DETALHE DO NÓ ----------
function renderDetalhe(id) {
  const n = S.byId[id]; if (!n) return renderMapa();
  const crit = n.criterios_maestria.map(c => `<li>${esc(c.desc)}${c.nucleo ? ' <b>(essencial)</b>' : ''}</li>`).join('');
  const prq = (n.pre_requisitos || []).length
    ? `<div class="prq">${n.pre_requisitos.map(r => { const ok = S.progress[r] && S.progress[r].dominado; return `<span class="c ${ok ? 'ok' : 'no'}">${ok ? '✓' : '○'} ${esc(S.byId[r] ? S.byId[r].titulo : r)}</span>`; }).join('')}</div>`
    : `<span class="tiny muted">Nenhum — é um ponto de partida.</span>`;
  const misc = n.misconceptions && n.misconceptions[0];

  app().innerHTML = topbar() + `<div class="shell"><a href="#/mapa" class="tiny" style="color:var(--primary);text-decoration:none">‹ voltar ao mapa</a>
    <div style="max-width:640px;margin:14px auto 0">
      <span class="lvl ${lvlClass(n.faixa)}">${esc(n.faixa)}</span>
      <h1 class="h1" style="margin-top:10px">${esc(n.titulo)}</h1>
      <p class="serif" style="font-style:italic;color:var(--ink-soft);font-size:16px">"${esc(n.essencia_1_frase)}"</p>
      <div class="card board"><div class="xs muted" style="text-transform:uppercase;letter-spacing:.08em;font-weight:800">Pré-requisitos</div><div style="margin-top:8px">${prq}</div></div>
      <div class="card" style="margin-top:14px"><div class="xs muted" style="text-transform:uppercase;letter-spacing:.08em;font-weight:800">Você vai saber quando conseguir explicar…</div><ul class="crit-list">${crit}</ul></div>
      ${misc ? `<div class="card" style="margin-top:14px;border-color:color-mix(in srgb,var(--gold) 40%,var(--line))"><div class="tiny"><b>⚠ Erro comum:</b> ${esc(misc.sintoma)} — a Cami vai te testar nisso.</div></div>` : ''}
      <div style="display:flex;gap:10px;margin-top:18px">
        <button class="btn block" data-go="#/licao/${n.id}">Estudar</button>
        <button class="btn ghost block" data-go="#/ensinar/${n.id}">Só quero ensinar ▸</button>
      </div>
    </div></div>${footer()}`;
  wireTopbar(); wireGo();
}

// ---------- LIÇÃO (loop Feynman) ----------
let L = null;
const STEPS = ['gancho', 'exposicao', 'exemplos', 'pratica', 'estudio', 'fim'];

function startLicao(id, direct) {
  const n = S.byId[id]; if (!n) return renderMapa();
  L = { node: n, i: direct ? STEPS.indexOf('estudio') : 0, hints: 0, expl: '', eval: null, exIdx: 0, prIdx: 0 };
  renderLicao();
}
function stepProgress() {
  return `<div class="progress-steps">${STEPS.slice(0, 5).map((s, k) => `<span class="${k < L.i ? 'on' : ''} ${s === 'estudio' && k === L.i ? 'gold' : ''}"></span>`).join('')}</div>`;
}
function shellLicao(inner) {
  app().innerHTML = topbar() + `<div class="shell"><div class="licao">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <button class="iconbtn" data-go="#/no/${L.node.id}">✕ sair</button>
      <span class="tiny muted">${esc(L.node.titulo)}</span>
    </div>${stepProgress()}${inner}</div></div>`;
  wireTopbar(); wireGo();
}
function advance() { L.i++; renderLicao(); }

function renderLicao() {
  const n = L.node, step = STEPS[L.i];
  if (step === 'gancho') return renderGancho(n);
  if (step === 'exposicao') return renderExposicao(n);
  if (step === 'exemplos') return renderExemplos(n);
  if (step === 'pratica') return renderPratica(n);
  if (step === 'estudio') return renderEstudio(n);
  return renderMapa();
}

function renderGancho(n) {
  const g = n.gancho;
  shellLicao(`<div class="step-k">o gancho</div><h2 class="step-h">${esc(g.pergunta)}</h2>
    <div id="opts">${g.opcoes.map((o, k) => `<button class="opt" data-opt="${k}">${esc(o.t)}</button>`).join('')}</div>
    <div id="rev"></div>
    <button class="btn block" id="next" style="display:none;margin-top:8px">Bora entender ▸</button>`);
  const opts = $('#opts');
  opts.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => {
    const o = g.opcoes[+b.dataset.opt];
    opts.querySelectorAll('.opt').forEach(x => x.classList.add('off'));
    b.classList.add(o.correta ? 'right' : 'wrong');
    $('#rev').innerHTML = `<div class="fb">${esc(o.feedback)}</div>` + (o.correta ? '' : `<div class="cami">${cami('curiosa', 40)}<div class="bub">${esc(g.revelacao)}</div></div>`);
    $('#next').style.display = 'flex';
  });
  $('#next').onclick = advance;
}

function renderExposicao(n) {
  shellLicao(`<div class="step-k">a ideia</div><h2 class="step-h">Vamos entender o porquê</h2>
    ${n.exposicao.map(t => `<p class="expo">${esc(t)}</p>`).join('')}
    <button class="btn block" id="next">Entendi, quero praticar ▸</button>`);
  $('#next').onclick = advance;
}

function renderExemplos(n) {
  const ex = n.exemplos || []; const e = ex[L.exIdx] || ex[0];
  const labels = { full: 'Exemplo resolvido', fade: 'Complete a lacuna', solo: 'Tente sozinho' };
  shellLicao(`<div class="step-k">${esc(labels[e.estagio] || 'Exemplo')}</div><h2 class="step-h">Exemplos com desvanecimento</h2>
    <div class="mathblk">${esc(e.enunciado)}</div>
    <div id="sol" style="margin-top:12px"></div>
    <div style="display:flex;gap:10px;margin-top:14px">
      <button class="btn ghost block" id="rev">Ver o porquê</button>
      <button class="btn block" id="next">${L.exIdx < ex.length - 1 ? 'Próximo exemplo ▸' : 'Praticar ▸'}</button>
    </div>`);
  $('#rev').onclick = () => { $('#sol').innerHTML = `<div class="fb">${esc(e.resolucao)}</div>`; };
  $('#next').onclick = () => { if (L.exIdx < ex.length - 1) { L.exIdx++; renderLicao(); } else advance(); };
}

function renderPratica(n) {
  const pr = n.pratica || []; const p = pr[L.prIdx] || pr[0];
  if (!p) return advance();
  let body;
  if (p.tipo === 'mc') {
    body = `<div class="mathblk">${esc(p.enunciado)}</div><div id="opts" style="margin-top:12px">${p.alternativas.map((a, k) => `<button class="opt" data-k="${k}">${esc(a.t)}</button>`).join('')}</div><div id="fb"></div>`;
  } else {
    body = `<div class="mathblk">${esc(p.enunciado)}</div><div id="fb" style="margin-top:12px"></div><button class="btn ghost block" id="show" style="margin-top:10px">Mostrar resposta</button>`;
  }
  shellLicao(`<div class="step-k">prática ativa</div><h2 class="step-h">Sua vez</h2>${body}
    <button class="btn block" id="next" style="display:none;margin-top:10px">${L.prIdx < pr.length - 1 ? 'Próximo ▸' : 'Ensinar à Cami ▸'}</button>`);
  const done = () => { $('#next').style.display = 'flex'; };
  if (p.tipo === 'mc') {
    $('#opts').querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const a = p.alternativas[+b.dataset.k];
      if (a.ok) { b.classList.add('right'); $('#opts').querySelectorAll('.opt').forEach(x => x.disabled = true); $('#fb').innerHTML = `<div class="fb">Isso! ✓</div>`; done(); }
      else { b.classList.add('wrong'); b.disabled = true; $('#fb').innerHTML = `<div class="fb" style="border-left-color:var(--lvl-s)">Hmm, não é essa — volta na ideia e tenta de novo.</div>`; }
    });
  } else {
    $('#show').onclick = () => { $('#fb').innerHTML = `<div class="fb"><b>Resposta:</b> ${esc(p.resposta)}</div>`; done(); };
  }
  $('#next').onclick = () => { if (L.prIdx < pr.length - 1) { L.prIdx++; renderLicao(); } else advance(); };
}

// ---------- ESTÚDIO FEYNMAN ----------
function renderEstudio(n) {
  const checklist = n.estudio.andaimes.map((a, k) => {
    const c = n.criterios_maestria[k];
    let cls = '', mk = '○';
    if (L.eval && c) { const sc = L.eval.criterios[c.id] || 0; if (sc >= 0.6) { cls = 'done'; mk = '✓'; } else if (L.eval.lacuna_principal === c.id) { cls = 'gap'; } }
    return `<div class="cl ${cls}"><span class="mk">${mk}</span> ${esc(a)}</div>`;
  }).join('');

  shellLicao(`<div class="step-k">⭐ estúdio feynman</div><h2 class="step-h">Ensine a Cami</h2>
    <div class="cami">${cami('confusa', 46)}<div class="bub">${esc(n.cami.provocacao)}</div></div>
    <div class="card board"><div class="tiny" style="margin-bottom:8px">${esc(n.estudio.prompt)}</div><div class="checklist">${checklist}</div></div>
    <div class="modes"><div class="mode on">🎤 Falar</div><div class="mode off" title="No MVP: só texto">⌨️ Escrever</div><div class="mode off" title="Depois">✏️ Desenhar</div></div>
    <textarea class="canvas" id="expl" placeholder="Explique com suas palavras, como se a Cami tivesse 12 anos. Pode errar — a gente conserta juntos.">${esc(L.expl)}</textarea>
    <div id="resultado"></div>
    <button class="btn block" id="send" style="margin-top:12px">Enviar pra Cami ▸</button>`);

  $('#send').onclick = enviarExplicacao;
}

async function enviarExplicacao() {
  const ta = $('#expl'); const expl = ta.value.trim();
  if (expl.length < 3) { ta.focus(); return; }
  L.expl = expl;
  const btn = $('#send'); btn.disabled = true; btn.innerHTML = `<span class="spin"></span> Cami está pensando…`;
  let ev;
  try {
    const r = await fetch('/api/evaluate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nodeId: L.node.id, explanation: expl, hintsGiven: L.hints }) });
    ev = await r.json();
  } catch (e) { ev = { erro: e.message }; }
  btn.disabled = false; btn.innerHTML = 'Enviar pra Cami ▸';
  if (ev.erro) { $('#resultado').innerHTML = `<div class="fb" style="border-left-color:var(--lvl-s)">Falha ao avaliar: ${esc(ev.erro)}</div>`; return; }
  L.eval = ev;
  if (ev.dominado) marcarMaestria(ev); else registrarParcial(ev);
  renderResultado(ev);
}

function renderResultado(ev) {
  const n = L.node;
  // atualizar checklist
  renderEstudio(n); // re-render mantém L.eval → acende critérios
  const rub = n.criterios_maestria.map(c => {
    const sc = Math.round((ev.criterios[c.id] || 0) * 100);
    const gap = ev.lacuna_principal === c.id;
    return `<div class="rr ${gap ? 'gap' : ''}"><span class="lab">${esc(c.desc)}</span><span class="bar"><i style="width:${sc}%"></i></span><span class="pct">${sc >= 60 ? '✓' : '○'}</span></div>`;
  }).join('');
  const modo = ev.modo === 'demo' ? `<div class="xs muted" style="text-align:center;margin-top:6px">avaliação em modo demonstração (sem IA) — defina ANTHROPIC_API_KEY para o juiz real</div>` : '';

  let bloco;
  if (ev.dominado) {
    const unlocks = S.nodes.filter(x => (x.pre_requisitos || []).includes(n.id) && statusOf(x) === 'disponivel');
    bloco = `<div class="selo">
      ${cami('iluminada', 96)}
      <div class="big">🏅 Maestria: ${esc(n.titulo.toLowerCase())}</div>
      <div class="hand" style="color:var(--primary);font-size:16px">Você não decorou — você explicou.</div>
      <div class="chips"><span class="chip">+25 XP</span><span class="chip">IC ${ev.ic}</span></div>
      ${unlocks.length ? `<div class="card board" style="text-align:left"><div class="xs muted">Desbloqueou</div>${unlocks.map(u => `<div style="margin-top:4px"><span class="lvl ${lvlClass(u.faixa)}">${esc(u.faixa)}</span> <b>${esc(u.titulo)}</b></div>`).join('')}</div>` : ''}
      <button class="btn gold block" style="margin-top:14px" data-go="#/mapa">Voltar ao mapa ▸</button>
    </div>`;
  } else {
    L.hints = Math.min(L.hints + 1, 3);
    const remed = L.hints >= 3 ? `<div class="fb" style="border-left-color:var(--gold-deep);margin-top:8px"><b>Vamos por partes:</b> ${esc((n.contraexemplos && n.contraexemplos[0]) || 'pense num exemplo concreto e conte as partes.')}</div>` : '';
    bloco = `<div class="icmeter"><div class="track"><div class="fill" style="width:${ev.ic}%"></div><div class="thr" style="left:${S.limiar}%"></div></div><b>${ev.ic}</b></div>
      <div class="xs muted">Falta chegar a <b>${S.limiar}</b> (linha dourada) para fechar o nó.</div>
      <div class="cami" style="margin-top:12px">${cami('confusa', 46)}<div class="bub">${esc(ev.cami_fala)}${ev.dica ? '<br><br>🪜 ' + esc(ev.dica) : ''}</div></div>
      ${remed}
      <div class="xs muted" style="text-align:center">dica socrática · ${L.hints} de 3 — nunca a resposta</div>`;
  }

  $('#resultado').innerHTML = `<div class="card" style="margin-top:14px">
    <div class="xs muted" style="text-transform:uppercase;letter-spacing:.08em;font-weight:800">O que a Cami entendeu</div>
    <div class="rub">${rub}</div>${modo}${bloco}</div>`;
  if (!ev.dominado) { const b = $('#send'); if (b) b.textContent = 'Explicar de novo ✍️'; }
  wireGo();
  $('#resultado').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function marcarMaestria(ev) {
  const cur = S.progress[L.node.id] || {};
  S.progress[L.node.id] = { ic: Math.max(ev.ic, cur.ic || 0), dominado: true, tentativas: (cur.tentativas || 0) + 1 };
  saveProgress();
}
// registra progresso parcial mesmo sem maestria
function registrarParcial(ev) {
  const cur = S.progress[L.node.id] || {};
  if (cur.dominado) return;
  S.progress[L.node.id] = { ic: Math.max(ev.ic, cur.ic || 0), dominado: false, tentativas: (cur.tentativas || 0) + 1 };
  saveProgress();
}

// ---------- PERFIL ----------
function renderPerfil() {
  const dom = S.nodes.filter(n => statusOf(n) === 'dominado');
  const ics = S.nodes.map(icDe).filter(x => x > 0);
  const icMedio = ics.length ? Math.round(ics.reduce((a, b) => a + b, 0) / ics.length) : 0;
  const heat = S.nodes.map(n => {
    const st = statusOf(n);
    const c = { dominado: 'var(--good)', em_progresso: 'var(--primary)', disponivel: 'color-mix(in srgb,var(--teal-2) 45%,transparent)', bloqueado: 'var(--line)' }[st];
    return `<span style="background:${c}" title="${esc(n.titulo)} — ${st}"></span>`;
  }).join('');
  const titulo = dom.length >= 5 ? 'Explicador(a) de Frações' : dom.length >= 1 ? 'Aprendiz' : 'Começando';

  app().innerHTML = topbar() + `<div class="shell">${nav('#/perfil')}
    <p class="kicker">seu progresso</p>
    <h1 class="h1">${titulo}</h1>
    <p class="lede">Maestria retida, não tempo de tela. Aqui só conta o que você conseguiu <b>explicar</b>.</p>
    <div class="stats">
      <div class="card stat"><div class="n">${dom.length}</div><div class="tiny muted">nós dominados</div></div>
      <div class="card stat"><div class="n gold">${icMedio}</div><div class="tiny muted">IC médio</div></div>
      <div class="card stat"><div class="n">${S.nodes.length}</div><div class="tiny muted">nós no app</div></div>
    </div>
    <div class="card"><div class="xs muted" style="text-transform:uppercase;letter-spacing:.08em;font-weight:800;margin-bottom:10px">Mapa de maestria</div><div class="heat">${heat}</div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:12px" class="xs muted">
        <span>🟩 dominado</span><span>🟦 em progresso</span><span>◽ disponível</span><span>▫ bloqueado</span></div></div>
    <div style="margin-top:16px"><button class="btn" data-go="#/mapa">Ir ao mapa ▸</button>
      <button class="iconbtn" id="reset" style="margin-left:10px">Zerar progresso</button></div>
  </div>${footer()}`;
  wireTopbar(); wireGo();
  $('#reset').onclick = () => { if (confirm('Zerar todo o progresso local?')) { S.progress = {}; saveProgress(); renderPerfil(); } };
}

function footer() {
  return `<footer class="foot">Camumila · Matemática — protótipo do MVP (frações → equações do 1º grau).<br>
    Avaliação Feynman por ${S.ia ? 'IA (Claude)' : 'heurística (modo demo)'}. O nó só fecha quando você <b>explica</b>.</footer>`;
}

// ---------- router ----------
function wireGo() { document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { location.hash = b.dataset.go; }); }

function route() {
  const h = location.hash || '#/mapa';
  const m = h.match(/^#\/(\w+)(?:\/(.+))?$/);
  const view = m ? m[1] : 'mapa', arg = m ? m[2] : null;
  window.scrollTo(0, 0);
  if (view === 'no') return renderDetalhe(arg);
  if (view === 'licao') return startLicao(arg, false);
  if (view === 'ensinar') return startLicao(arg, true);
  if (view === 'perfil') return renderPerfil();
  return renderMapa();
}

// ---------- boot ----------
async function boot() {
  loadProgress();
  try {
    const r = await fetch('/api/nodes'); const d = await r.json();
    S.nodes = d.nodes || []; S.ia = !!d.ia; S.limiar = d.limiar || 75;
    S.byId = {}; for (const n of S.nodes) S.byId[n.id] = n;
  } catch (e) {
    app().innerHTML = `<div class="shell"><h1 class="h1">Não consegui carregar o conteúdo.</h1><p class="lede">Rode o servidor com <code>node server.js</code> e abra <b>http://localhost:3000</b>.</p></div>`;
    return;
  }
  window.addEventListener('hashchange', route);
  route();
}
boot();
