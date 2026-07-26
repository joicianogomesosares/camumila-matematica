# MVP — Especificação Técnica · Camumila Matemática

> O menor produto que **prova a tese Feynman** (o aluno ensina de volta; a IA avalia a explicação livre)
> na fatia mais fácil da matemática, ao menor custo e risco. Deriva do `PLANO_APP_MATEMATICA_FEYNMAN.md`
> (Parte B — crítica), reduzindo a visão ao núcleo testável.

## 0. A pergunta que o MVP existe para responder

**O teach-back avaliado por LLM é confiável e eficaz — na matemática fácil, a um custo tolerável — a ponto de justificar construir o resto?**

Se a resposta for "não" *aqui* (onde o juiz é mais forte e o conteúdo mais barato), o produto está morto ou precisa pivotar — e é melhor descobrir com 40 nós em git do que com a plataforma inteira.

### Escopo (uma fatia vertical, quase linear)
**Frações → Equações do 1º grau** (EF, ~6º–8º ano). **~35 nós atômicos.** Densa em misconceptions catalogáveis, rica em "porquês" que a múltipla escolha não pega, e o melhor caso do juiz-LLM.

### MANTER (o teste irredutível)
- Teach-back **só em texto**.
- **Uma** chamada de avaliação LLM por tentativa (rubrica-guiada, saída JSON), **sem auto-consistência 3×**.
- **Uma** reação da Cami + escada de **3 dicas socráticas**.
- **Portão de maestria duro:** o nó só fecha com explicação aprovada.
- **Colocação por quiz fixo curto** (não adaptativo).
- **Humano no loop desde o dia 1** (amostra avaliada por professor).

### CORTAR (tudo distrai do que importa agora)
Voz/STT · quadro branco/OCR · FSRS/repetição espaçada (revisão ingênua "amanhã") · ligas/XP/streak elaborados · diagnóstico adaptativo KST/BKT/Elo · **todo conteúdo Médio/Superior/Avançado** · sistema de arte do mascote e dark-mode polido (nice-to-have) · social/clubes.

---

## 1. O grafo do MVP (~35 nós, com pré-requisitos)

Cada nó é uma **habilidade atômica testável** (não "Frações" inteiro). O grafo é um DAG; o aluno segue uma ordenação topológica. `⭐` = o nó-âncora onde o "porquê" mais importa.

**Bloco A — Frações (fundação)**
```
1  fracoes.significado          (parte-todo; nenhum pré-req)
2  fracoes.na_reta              ← 1
3  fracoes.equivalentes         ← 1
4  fracoes.simplificacao        ← 3
5  fracoes.comparacao           ← 3, 2
6  fracoes.mmc_denominadores    ← 3            (usa MDC/MMC básico)
7  fracoes.soma_sub_igual       ← 1
8  fracoes.soma_sub_diferente   ← 6, 7         (misconception estrela: 1/2+1/3=2/5)
9  fracoes.multiplicacao        ← 1
10 fracoes.significado_divisao  ← 1            ("quantas cabem?")
11 ⭐ fracoes.divisao_por_inverso ← 9, 10, 3   (o porquê de "inverte e multiplica")
12 fracoes.mistas               ← 7, 9
13 fracoes.decimais_ligacao     ← 4
14 fracoes.porcentagem_ligacao  ← 13, 3
```
**Bloco B — Inteiros e pré-álgebra (ponte para equações)**
```
15 inteiros.significado         (reta, contexto; nenhum pré-req)
16 inteiros.soma_sub            ← 15           (regra de sinais + o porquê)
17 inteiros.mult_div            ← 16
18 ordem.operacoes              ← 9, 16
```
**Bloco C — Álgebra inicial**
```
19 algebra.variavel             ← 15
20 algebra.expressao            ← 19
21 algebra.valor_numerico       ← 20, 18
22 algebra.termos_semelhantes   ← 20
23 algebra.distributiva         ← 22, 9        (misconception: (a+b)²… e distributiva mal aplicada)
```
**Bloco D — Equações do 1º grau (o alvo)**
```
24 eq1g.igualdade_significado   ← 20           (a "balança")
25 eq1g.principio_equivalencia  ← 24, 16       (fazer o mesmo dos dois lados)
26 eq1g.x_mais_a                ← 25
27 eq1g.ax                      ← 25, 17
28 eq1g.ax_mais_b               ← 26, 27
29 eq1g.variavel_dois_lados     ← 28, 22
30 eq1g.com_parenteses          ← 29, 23
31 eq1g.com_fracoes             ← 30, 11, 8    (fecha o ciclo: precisa de frações de verdade)
32 eq1g.verificacao             ← 26           (substituir e conferir)
33 eq1g.problemas               ← 29, 32
34 eq1g.casos_especiais         ← 29           (0=0 infinitas; 0=5 sem solução)
```
> **Verificações de cobertura no CI de conteúdo** (herdadas do plano): (a) sem órfãos, (b) DAG sem ciclos, (c) fecho de pré-requisitos completo. O nó 31 (`eq1g.com_fracoes`) é o teste de que o grafo *realmente* liga frações a equações — sem lacuna.

---

## 2. Modelo de dados do nó (o contrato que alimenta TODAS as telas)

Enxuto para o MVP (cortados: FSRS, geradores adaptativos). Exemplo **totalmente preenchido** do nó-âncora:

```json
{
  "id": "fracoes.divisao_por_inverso",
  "titulo": "Por que dividir frações é multiplicar pelo inverso",
  "faixa": "EF7",
  "pre_requisitos": ["fracoes.multiplicacao", "fracoes.significado_divisao", "fracoes.equivalentes"],
  "habilita": ["fracoes.mistas", "eq1g.com_fracoes"],
  "essencia_1_frase": "Dividir por uma fração é perguntar 'quantas cabem?'; como cada inteiro cabe 'denominador' vezes, dividir vira multiplicar pelo inverso.",
  "modelo_mental_alvo": "divisão = 'quantos cabem'; ÷1/2 dobra porque cada inteiro tem 2 metades",

  "criterios_maestria": [
    {"id":"C1","desc":"Reformula a divisão como 'quantos X cabem em Y'","peso":0.30},
    {"id":"C2","desc":"Explica POR QUE ÷1/2 dobra (cada inteiro tem 2 metades)","peso":0.35,"nucleo":true},
    {"id":"C3","desc":"Liga isso a 'multiplicar pelo inverso'","peso":0.25},
    {"id":"C4","desc":"Reconhece que o resultado pode ser MAIOR que o dividendo","peso":0.10}
  ],
  "limiar_IC": 75,

  "misconceptions": [
    {"cod":"M-DIV-01","sintoma":"inverte o dividendo em vez do divisor","distrator_ativa":"(3/4→4/3)","remediacao":"contraste lado a lado: qual das duas responde 'de que tamanho é cada pedaço?'"},
    {"cod":"M-DIV-02","sintoma":"divide 'reto' (num÷num, den÷den)","distrator_ativa":"7/2","remediacao":"volte à pergunta 'quantas cabem'; mostre que 'reto' não responde isso"},
    {"cod":"M-DIV-03","sintoma":"decora 'inverte e multiplica' sem porquê","distrator_ativa":null,"remediacao":"peça 'quantas metades cabem em 1?' antes de qualquer regra"},
    {"cod":"M-DIV-04","sintoma":"acha que dividir sempre diminui","distrator_ativa":"resultado<dividendo","remediacao":"contraexemplo 3/4 ÷ 1/2 = 3/2 (MAIOR)"}
  ],

  "analogias_semente": ["copos de medida (quantas doses de ½ copo cabem?)", "régua de meios", "barra de chocolate em pedaços"],
  "contraexemplos": ["3/4 ÷ 1/2 = 3/2 — MAIOR que 3/4", "3/4 ÷ 2 = 3/8 — dividir por INTEIRO diminui (não supergeneralize)"],

  "itens": [
    {"tipo":"mc","enunciado":"3/4 ÷ 1/2 =","alternativas":[{"t":"3/2","ok":true},{"t":"3/8","mc":"M-DIV-04"},{"t":"7/2","mc":"M-DIV-02"},{"t":"4/3","mc":"M-DIV-01"}]},
    {"tipo":"estimativa","enunciado":"5/6 ÷ 1/3 é MAIOR ou MENOR que 5/6?","resposta":"MAIOR","forca":"modelo_mental"}
  ],
  "exemplos_desvanecidos": [
    {"estagio":"full","conteudo":"2/3 ÷ 1/4 resolvido, cada linha com o 'porquê'"},
    {"estagio":"fade","conteudo":"3/5 ÷ 1/2 = × ___ (preencher o inverso)"},
    {"estagio":"solo","conteudo":"5/6 ÷ 1/3 do zero"}
  ],

  "cami": {
    "provocacao":"Meu irmão disse 'é só inverter e multiplicar' mas... por que inverte? E por que deu MAIS?",
    "transferencia":"e se fosse 3/4 ÷ 2/3? o inverso ainda funciona?"
  }
}
```

**Custo de autoria por nó (MVP):** essência + modelo mental + 4 critérios ponderados + ~4 misconceptions + 3 analogias + 2 contraexemplos + itens + 3 exemplos com desvanecimento + falas da Cami. **Estimativa: 3–6 h de professor por nó** → 35 nós ≈ **2–4 semanas-especialista**. É caro, mas é a fatia mínima; a crítica alerta que *escalar isso para milhares* é o programa de década.

---

## 3. O contrato do avaliador LLM (o coração do MVP)

### 3.1 Entrada (montada por nó)
```
SYSTEM (com cache de prompt — o bloco do nó é estável e ~90% cacheável):
  • Papel: "Você avalia a explicação de um aluno segundo uma rubrica. NUNCA revele a resposta.
            Se a evidência for insuficiente, ABSTENHA (não invente lacuna nem aprovação)."
  • essencia_1_frase, modelo_mental_alvo
  • criterios_maestria (id, desc, peso, nucleo) + limiar_IC
  • biblioteca de misconceptions (cod, sintoma)
  • 2–3 CALIBRADORES few-shot (explicação exemplar / parcial / errada, rotulados por humano)
  • Formato de saída obrigatório (JSON estrito, abaixo)

USER:
  • explicacao_aluno (texto livre, PT-BR coloquial)
  • historico_dicas (quais degraus já foram dados nesta sessão)
```

### 3.2 Saída (JSON estrito — validado na borda; erro de schema → retry)
```json
{
  "criterios": { "C1": 0.9, "C2": 0.2, "C3": 0.8, "C4": 1.0 },
  "score_global": 0.63,
  "veredito": "lacuna",                       // "maestria" | "lacuna" | "incompreensivel"
  "lacuna_principal": "C2",
  "misconception_detectada": "M-DIV-03",      // ou null
  "trecho_ancora": "aí é só inverter e multiplicar",   // EVIDÊNCIA obrigatória, citada da fala
  "usou_analogia": true,
  "linguagem_simples": true,
  "confianca": 0.82,
  "proxima_acao": "dica_socratica_1"          // "aprovar" | "dica_socratica_{1..3}" | "remediacao" | "escalar_humano"
}
```
`score_global` = Σ(critério × peso). **`IC = round(score_global × 100)`**.

### 3.3 O portão de maestria (a invariante central)
```
dominado(nó) :=  IC ≥ limiar_IC (75)
             E   nenhum critério com nucleo=true abaixo de 0.60   (não passa "decoreba sem porquê")
             E   nenhum critério de peso≥0.25 abaixo de 0.50
             E   misconception_detectada == null
             E   confianca ≥ 0.65                                  (senão → fila humana, não aprova)
```
> Esta função é **a decisão de produto mais importante do MVP** — ver §7 (é onde peço sua calibração).

### 3.4 Escada de dicas socráticas (nunca entrega a resposta)
Parametrizada pelo `lacuna_principal`. Sobe **1 degrau por tentativa**, máx. 3, depois remedia.
| Degrau | Forma | Exemplo (lacuna = C2) |
|---|---|---|
| D1 | pergunta ampla | "por que aparece o 2 quando dividimos por ½?" |
| D2 | pista concreta | "quantas metades cabem em 1 inteiro? e em 2?" |
| D3 | semi-andaime | "complete: 'dividir por ½ é ___, porque cada inteiro tem ___ metades'" |
| D4 | → sai da escada | abre micro-remediação (clipe 40s + 1 checagem) |
Regras: a resposta final **nunca** é dada enquanto houver degrau; se a explicação já está correta, **não inventa lacuna** — aprova e celebra.

### 3.5 Modelo, latência e custo (MVP)
- **Padrão: Claude Haiku 4.5**, rubrica-guiada, **1 chamada por tentativa**. Cache do bloco do nó (input efetivo cai ~90%).
- **Escalar para Sonnet** só na **decisão final de maestria** ou quando `confianca < 0.65`.
- **Sem** auto-consistência 3× no MVP (adiada até os dados justificarem).
- **Estimativa de custo:** ~US$0,004–0,007 por avaliação (Haiku+cache); um nó dominado = 2–4 avaliações + 1 escalada Sonnet ocasional → **~US$0,01–0,03/nó**. **Meta:** manter **< US$0,10 por nó dominado** e **medir US$/aluno-ativo-dia** (métrica 4).
- **Latência-alvo:** veredito em **< 3 s** (chamada única, sem 3×). Enquanto avalia: a Cami mostra "pensando…" (o único lugar onde a latência é honestamente encenada).

### 3.6 Guardrails (não-negociáveis)
1. **Nunca vazar a resposta** — testado por um *benchmark de comportamento pedagógico* (N prompts adversariais tentando extrair a solução; meta: 0 vazamentos).
2. **Evidência obrigatória** — `trecho_ancora` precisa ser citação real da fala; se o modelo não consegue citar, rebaixa para `escalar_humano`.
3. **Abstenção** — `confianca < 0.65` nunca aprova nem reprova sozinho; entra na fila humana.
4. **Nunca punir por transcrição/typo** (relevante quando entrar voz; no MVP só texto).

---

## 4. O loop enxuto do MVP (tela a tela)

Mesma máquina de estados do plano, **sem** FSRS e **sem** voz:
```
Gancho (conflito) → Exposição mínima (≤90s) → Exemplos full→fade→solo
   → Prática (2 MC com distratores = misconceptions + 1 estimativa conceitual)
   → ⭐ ESTÚDIO FEYNMAN (texto) → Avaliador (1 chamada)
        ├─ maestria  → Refinar+analogia → Selo + desbloqueia dependentes → "revisar amanhã"
        ├─ lacuna    → Cami reage + escada D1..D3 → (volta ao canvas)
        └─ incompreensível/2 erros → modo andaimado (banco de peças) → volta ao canvas
   → após 3 dicas sem sucesso → micro-remediação → se raiz é pré-req, empurra o pré-req e retorna
   → 2 falhas → encerra SEM punição ("revisar amanhã", dificuldade alta)
```
**Revisão do MVP:** ingênua — nós "para revisar amanhã" numa fila simples por data; o card é a **reconvocação Feynman** ("em 1 frase: por que ÷½ dá mais?"), não "3/4÷1/2=?". (FSRS entra depois.)

## 5. Colocação inicial (quiz fixo, não adaptativo)
~**12 itens fixos** cobrindo os marcos do bloco (significado de fração, soma de denominadores diferentes, sinais, variável, equação simples) + **1 micro-explicação livre** (calibra a rubrica com a linguagem do aluno). Resultado: ponto de entrada no grafo (não um mapa adaptativo — isso é v2).

## 6. Humano no loop (desde o dia 1)
- **Amostra ~15–20% das avaliações** vai para um professor que reaplica a rubrica (interface simples de rotulagem).
- Constrói o **conjunto de calibração** por nó (resolve o cold-start) e **mede o juiz** (métrica 1).
- Toda avaliação com `escalar_humano` também entra nessa fila.

---

## 7. As 5 métricas de de-risco (alvos + como medir + gatilho de matar/pivotar)

| # | Métrica | Como medir | Alvo | Se falhar |
|---|---|---|---|---|
| **1** | **Validade do juiz** | κ/QWK entre LLM e professor na amostra (§6); taxa de *falso-maestria* e *falso-lacuna* | κ ≥ 0,6 usável; **0 feedback matematicamente errado com alta confiança** | **Mate ou pivote.** Se o juiz não é confiável na matemática fácil, o produto não existe. |
| **2** | **Comportamento do aprendiz** | taxa de conclusão do passo teach-back; taxa de retorno D+1 | ≥ maioria conclui a explicação em vez de abandonar | fricção alta demais → simplificar prompt/andaime ou reposicionar público |
| **3** | **Eficácia (a razão de existir)** | A/B desde o dia 1: teach-back **vs** controle só-múltipla-escolha, em retenção/transferência D+7 (n pequeno) | teach-back **bate** o controle com significância | se não bate, o diferencial é ilusório → repensar a tese |
| **4** | **Economia unitária** | US$ de inferência **por aluno-ativo-dia**; extrapolar preço-piso | custo/aluno compatível com um preço plausível | se aluno motivado custa US$15–30/mês → confirma **nicho premium**, não "Duolingo" |
| **5** | **Gaming** | quão fácil/frequente o teach-back é derrotado por LLM externo (teste dirigido + telemetria de padrões) | a alegação "maestria comprovada" sobrevive ao contato com a realidade | se trivialmente burlável → suavizar a alegação ou mudar a superfície de avaliação |

**Regra de ouro:** só depois de **1–4 verdes** você ganha o direito de gastar em escala de grafo, gamificação, voz e conteúdo avançado.

---

## 8. Stack mínima sugerida (só o necessário — "boring on purpose")
- **Conteúdo:** nós como JSON/YAML **em git** + CI com as 3 checagens de grafo (sem órfãos, DAG, fecho completo). Sem CMS.
- **Frontend:** web (Next.js/React ou até estático); matemática via **KaTeX** (síncrono, barato — a parte fácil).
- **Backend:** API fina; **Postgres** (nós, tentativas, avaliações, estado de maestria, usuários); provedor LLM (**Haiku 4.5** padrão + **Sonnet** na decisão de maestria) com **cache de prompt** do bloco do nó.
- **Avaliação/observabilidade:** log de toda avaliação (input, JSON, confiança, custo, latência) — é o dado que alimenta as métricas 1 e 4.
- **Fora do MVP:** app mobile nativo, STT, OCR, fila FSRS, motor adaptativo, ligas.

## 9. Cronograma enxuto
| Semanas | Entrega | Sucesso |
|---|---|---|
| 1–3 | Grafo dos 35 nós + modelo de dados + CI de cobertura verde | 35 nós autorados com rubrica + ≥4 misconceptions cada |
| 3–7 | Loop de 8 fases (texto) + avaliador LLM + JSON + escada de dicas + guardrails | ativação = **1 explicação aprovada**; 0 vazamentos no benchmark |
| 6–9 | Humano no loop + dashboard das 5 métricas + A/B teach-back vs MC | κ medido; A/B rodando com n pequeno |
| 9–12 | Iterar rubricas dos nós com κ baixo; decidir **matar/pivotar/escalar** | veredito honesto sobre 1–4 |

## 10. Riscos do MVP e mitigação
| Risco | Mitigação |
|---|---|
| Juiz superavalia ("passa" explicação errada) | evidência citada obrigatória; HITL; núcleo gateia; Sonnet na decisão final |
| Juiz reprova explicação correta | escada não inventa lacuna quando o score já passou; confiança baixa → humano |
| Aluno abre ChatGPT na outra aba | **medir** (métrica 5) antes de alegar "maestria comprovada"; aceitar que é limite conhecido no MVP |
| Cold-start de calibração | HITL desde o dia 1 gera o conjunto rotulado por nó |
| Custo estoura | Haiku+cache, 1 chamada, sem 3×; teto de tentativas por nó/dia |

---

### O que este MVP deliberadamente NÃO promete
Não é "toda a matemática", não é "sem lacunas" além destes 35 nós, não é "melhor que o Duolingo".
É **uma coisa**: a prova, barata e honesta, de que ensinar de volta com um juiz-LLM **funciona e paga a conta** — ou de que não funciona, antes de você gastar anos descobrindo.
