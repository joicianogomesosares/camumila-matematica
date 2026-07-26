# Plano do App de Matemática (Método Feynman) — Camumila

> Plano de produto completo para um app web que ensina matemática **do básico ao avançado** com o **método Feynman** no centro, no nível "Duolingo, só que melhor, ultra profissional".
> Reúne a **síntese de produto** (Parte A — a visão, a pedagogia, as páginas, o fluxo da lição Feynman, o design visual, a gamificação e o roadmap) e a **crítica adversarial de viabilidade** (Parte B — o corretivo de realidade: economia por LLM, tamanho real do currículo, fragilidade do juiz-LLM, gaming e o MVP mínimo).
> Currículo completo (7 áreas · 128 subáreas · 528 temas · 2.801 conceitos) em `CURRICULO_MATEMATICA.md`. Mockup visual das telas: ver o Artifact publicado.

---

# PARTE A — Plano de Produto
# PLANO DE PRODUTO — Camumila · Matemática (v1)

**Documento único e faseado do Diretor de Produto.** Integra a pesquisa (método Feynman, ciência da aprendizagem, análise competitiva), o design de produto (IA/telas, fluxo da lição, sistema visual, gamificação) e o esqueleto de currículo num plano coerente, concreto o suficiente para orientar mockups de alta fidelidade e o backlog de engenharia.

> **A tese em uma frase:** *O motor de maestria do Math Academy (grafo de pré-requisitos, sem lacunas), a casca de hábito do Duolingo (trilha, streak, XP, ligas) e um coração que ninguém tem — o aluno ENSINA de volta e uma IA avalia a explicação livre.* Frase de guerra para o time: **"Duolingo te faz aparecer todo dia; Camumila te faz entender de verdade — porque só sobe de nível quem consegue ensinar."**

---

## 1. Visão e proposta de valor — o diferencial Feynman

### 1.1 O problema
Os apps líderes escolheram um dos dois lados de um trade-off falso:
- **Engajamento sem profundidade** (Duolingo): máquina de hábito genial, mas otimiza *tempo no app*; evita material difícil de propósito porque erro derruba métrica. Aprende-se "a ser bom no Duolingo", não no idioma.
- **Profundidade sem calor** (Math Academy, Khan): grafo de maestria rigoroso, cobertura sem lacunas — mas UX densa, intimidadora, vídeo passivo, nenhum gancho de hábito.

Nenhum dos dois **avalia a explicação livre do aluno**. Todos param em múltipla escolha / entrada numérica — que verifica *reconhecimento*, não *compreensão gerativa*.

### 1.2 A proposta de valor (o fosso competitivo)
Camumila-Matemática é a **primeira vertical que gamifica o *entendimento*, não o *clique***. O diferencial defensável, apoiado na ciência (framework **ICAP** — Interativo > Construtivo > Ativo > Passivo, Chi & Wylie 2014; **efeito protégé** — Chase et al. 2009; **auto-explicação** — Chi et al. 1994):

> **Nenhum nó é dado como "aprendido" enquanto o aluno não consegue explicá-lo com as próprias palavras, de forma correta e sem lacunas.** Múltipla escolha é aquecimento; a explicação livre avaliada é a prova.

Três pilares que só existem juntos aqui:
1. **Cobertura sem lacunas** — grafo de pré-requisitos do 6º ano à matemática de pesquisa; um nó só abre quando seus pais estão dominados (garantia estrutural anti-lacuna).
2. **Coração Feynman** — o aluno ensina de volta a **Cami** (agente-pupilo de ~12 anos); um avaliador LLM com rubrica pontua a explicação, detecta a lacuna e devolve **feedback socrático** (nunca a resposta).
3. **Hábito honesto** — streak/XP/ligas do Duolingo, mas **atrelados a maestria retida**, não a presença.

### 1.3 Marca e promessa emocional
O nome evoca **camomila** — o chá que acalma. Promessa: **matemática sem pânico, com rigor de verdade.** O antídoto para a ansiedade matemática não é gritar mais alto (a coruja passivo-agressiva) — é **acender a luz do entendimento com calma** e deixar o aluno provar a si mesmo que entendeu, ensinando.
- **Tagline:** *"Entenda de verdade. Com calma."* (alt: *"A matemática que você explica é a matemática que você sabe."*)
- **Público:** falantes de PT-BR, todas as idades, do fundamental ao superior/pesquisa.

### 1.4 A métrica-norte (decisão de Diretor)
Se medirmos DAU e tempo-de-tela, reconstruímos o Duolingo. **North star = número de nós mantidos em `IC ≥ 75` aos 30 dias por usuário ativo** (aprendizado que *ficou*). Guarda-corpo: se o tempo-de-sessão sobe sem o IC subir junto, alertamos o *time* (mecânica viciante emergindo), não o usuário.

---

## 2. Modelo pedagógico (Feynman + maestria + repetição espaçada + diagnóstico)

Cinco motores acoplados sobre uma única unidade — o **nó de conhecimento**.

```
        ┌──────────────────────────────────────────────┐
        │      GRAFO DE PRÉ-REQUISITOS (KST/DAG)        │
        └───────────────┬──────────────────────────────┘
                        │ fronteira ("pronto p/ aprender")
   ┌──────────┐  estado │              ┌──────────────────────┐
   │DIAGNÓSTICO│─────────┼─── ensina ──▶│  LOOP DO NÓ (8 fases) │
   │ KST+CAT   │         │              └──────────┬───────────┘
   └────┬─────┘          │                         │ evidência
        │ atualiza (BKT/Elo)                       ▼
   ┌────┴──────┐   ┌──────────────┐      ┌────────────────────────┐
   │ FSRS      │◀──│CAT.MISCONCEPÇÃO│◀────│  PORTÃO FEYNMAN ⭐      │
   │(revisão)  │   │(erro→diagnóstico)│    │ explicação livre → LLM │
   └───────────┘   └──────────────┘      │ rubrica + escada dicas │
                                          └────────────────────────┘
```

### 2.1 O Índice de Compreensão (IC) — a moeda central
Um score **0–100 por nó**, derivado da rubrica Feynman (§5.4). É a única moeda que governa progresso real; **não é comprável, não se farma por clique** — só sobe produzindo uma explicação difícil de falsificar. Decai suavemente (esquecimento) e é restaurado por revisão.

Faixas visíveis ao aluno (framing informacional, não punitivo): 🌱 **Semente** (0–39) · 🌿 **Broto** (40–74) · 🌳 **Árvore** (75–89, maestria) · 🌲 **Floresta** (90–100, transfere e ensina acima do nível).

### 2.2 Critério de maestria (decisão de Diretor — reconciliação das fontes)
Um nó só fecha e desbloqueia dependentes quando **os quatro** são verdadeiros:
```
dominado(nó) :=  IC ≥ 75
             E   IC_ideia-núcleo ≥ 0,70        (não compensa "não entender o porquê" com analogia bonita)
             E   P_procedimental(BKT/Elo) ≥ 0,85   (acerto estável, não sorte)
             E   nenhuma misconception do nó em estado 'ativada'
```
Isto é a **aprendizagem de maestria de Bloom** (problema dos 2 sigma) codificada como *invariante do sistema*: um aluno rico em XP mas com pré-requisito fraco **não avança** — e isso é feature.

### 2.3 Os oito pilares de evidência → decisões de produto
| Pilar (evidência) | Vira, no app |
|---|---|
| **Mastery learning** (Bloom, 2σ) | IC como gatekeeper do grafo; avançar exige dominar pré-requisitos |
| **Auto-explicação / efeito protégé** (Chi 1994 g≈0,55; Chase 2009; g≈0,48 "expectativa de ensinar") | **Portão Feynman** obrigatório: ensinar a Cami fecha o nó |
| **Prática de recuperação / testing effect** (Roediger & Karpicke) | Sessão começa recuperando, não relendo; revisão é *reexplicação*, não releitura |
| **Repetição espaçada** (FSRS, 20–30% menos revisões que SM-2) | Estado FSRS por *habilidade*; o "card" é um problema parametrizado + prompt de reexplicação |
| **Intercalação** (Rohrer & Taylor, dobra o teste D+1) | Pool de intercalação na consolidação; bloco puro só na 1ª aquisição |
| **Worked examples + desvanecimento** (Renkl/Atkinson) | Fase 2 do loop: exemplo completo → lacuna → solo |
| **Luta produtiva / dificuldades desejáveis** (Bjork) | Gancho antes da instrução; alvo de acerto 70–85%; **erro = XP**, nunca punição |
| **ICAP** (Chi & Wylie 2014) | Toda tela empurra o aluno para Construtivo/Interativo; múltipla escolha nunca fecha nó |

### 2.4 Diagnóstico adaptativo (motor anti-lacuna de entrada)
- **KST (Teoria dos Espaços de Conhecimento** — base do ALEKS): estado = subconjunto de habilidades dominadas; a **fronteira** (*fringe*) = itens um passo à frente, de valor diagnóstico máximo.
- **Colocação em ~25–30 itens** (procedimento bayesiano markoviano): poda o grafo por cima (errou nó base → não pergunta dependentes) e por baixo (acertou avançado → assume pré-requisitos). Inclui **1 micro-explicação livre** no meio, para já calibrar a rubrica Feynman com a linguagem do aluno.
- **Rastreamento fino durante o estudo:** BKT (P(domina), interpretável) + Elo (dificuldade em tempo real). Sinal do portão Feynman e das misconceptions entra como evidência forte. *DKT (deep learning) fica como otimização posterior — não é pré-requisito para lançar.*

### 2.5 Catálogo de misconceptions (erro vira diagnóstico)
Cada nó carrega uma **biblioteca de misconceptions** com: código, erro-sintoma, item diagnóstico (distrator que *ativa* a concepção errada) e remediação Feynman (contraexemplo que a quebra por dentro). Distratores de múltipla escolha são **mapeados a misconceptions** — errar em "B" significa "provável M-FRAC-01", não só "errou". Uma misconception ativa **bloqueia a maestria** mesmo com acerto procedimental. Ciclo de vida: `latente → ativada → em remediação → resolvida → reagendada` (FSRS checa recaída). Exemplos já catalogados: `M-FRAC-01` (soma cruzada 1/2+1/3=2/5), `M-SIG-03` (−3²=9), `M-ALG-02` ((a+b)²=a²+b²), `M-LIM-02` ("é só substituir"), etc.

---

## 3. Arquitetura de conteúdo — o currículo como grafo de pré-requisitos

### 3.1 Do esqueleto ao grafo (decisão de Diretor)
O esqueleto de currículo fornecido tem **~520 temas nominais em ~128 blocos**, cobrindo 6 macro-áreas do fundamental à pesquisa. Duas decisões estruturais:

1. **Deduplicação em nós canônicos.** O esqueleto contém sobreposições intencionais entre trilhas — "Matrizes e Determinantes" aparece em *Álgebra* e em *Discreta/Álgebra Linear*; "Sistemas Lineares", "Congruências/Aritmética Modular", "Combinatória", "Álgebra Abstrata" idem. **Cada conceito é UM nó canônico** no grafo, referenciado por múltiplas trilhas macro. Deduplicados, os ~520 temas viram **~450–480 nós canônicos**.
2. **Granularidade fina.** Cada nó canônico expande em **habilidades atômicas testáveis** — não "Frações" inteiro, mas "somar frações com denominadores diferentes", "dividir por inverso", etc. O grafo real tem **milhares de skill-nodes**. Isso é o que torna diagnóstico preciso e FSRS aplicável.

### 3.2 Modelo de dados do nó (contrato que alimenta TODAS as telas)
```json
{
  "id": "fracoes.divisao_por_inverso",
  "titulo": "Por que dividir frações é multiplicar pelo inverso",
  "faixa": ["EF7"],
  "pre_requisitos": ["fracoes.significado","fracoes.multiplicacao","fracoes.equivalentes"],
  "habilita": ["fracoes.expressoes_mistas","razao_proporcao"],
  "essencia_1_frase": "Dividir por uma fração é perguntar 'quantas cabem?'; como cada inteiro cabe 'denominador' vezes, dividir vira multiplicar pelo inverso.",
  "modelo_mental_alvo": "divisão = 'quantos cabem'; ÷1/2 dobra porque cada inteiro tem 2 metades",
  "criterios_maestria": ["reformula como 'quantos X cabem em Y'","explica por que ÷1/2 = ×2","generaliza p/ inverso","reconhece que o resultado pode ser MAIOR"],
  "misconceptions": ["inverte_o_dividendo","divide_reto","truque_sem_porque","resultado_menor"],
  "analogias_semente": ["copos de medida","régua de meios","barra de chocolate"],
  "contraexemplos": ["3/4 ÷ 1/2 = 3/2 (MAIOR que 3/4)"],
  "rubrica_feynman": { "...": "ver §5.4" },
  "itens_geradores": ["template_div_frac_param"],
  "exemplos_desvanecidos": ["ex_full","ex_fade1","ex_solo"]
}
```

### 3.3 As seis macro-trilhas (constelações) sobre o mesmo grafo
1. **Fundamentos, Números e Aritmética** (~55 temas) — números/operações → frações/decimais → inteiros → razão/porcentagem → potências → intro à álgebra.
2. **Álgebra e Funções** (~103) — pensamento algébrico → equações → funções (afim…trig) → matrizes/complexos → **álgebra abstrata → grupos/anéis/Galois**.
3. **Geometria e Trigonometria** (~42) — posição → triângulos/Pitágoras → semelhança → circunferência → espacial → trigonometria → analítica → vetores → **não-euclidiana/topologia**.
4. **Pré-cálculo, Cálculo e Análise** (~48) — limites → derivadas → integrais → séries → multivariável → EDO → **análise real/complexa**.
5. **Discreta, Álgebra Linear e Lógica** (~132) — lógica → conjuntos/relações → combinatória → grafos → teoria dos números → álgebra linear completa (espaços, autovalores, SVD).
6. **Probabilidade e Estatística** (~44) — estatística descritiva → probabilidade → variáveis aleatórias → inferência → **bayesiana/processos estocásticos**.
   *(+ trilha transversal "Matemática Avançada Pura e Aplicada": otimização, numérica, ML, criptografia, teoria dos jogos — reusa nós das constelações acima.)*

### 3.4 Garantia "sem lacunas" (verificações automáticas no CI de conteúdo)
Três checagens rodam a cada mudança no grafo:
- **(a) Sem órfãos** — todo nó (exceto raízes) tem ≥1 pré-requisito; todo nó (exceto folhas) habilita ≥1.
- **(b) DAG** — sem ciclos; ordenação topológica válida existe.
- **(c) Fecho de pré-requisitos completo** — para todo objetivo de nível superior, o fecho transitivo chega até nós fundamentais; nenhum "salto" conceitual não coberto. Um **relatório de cobertura** sinaliza qualquer nó cujo pré-requisito referencia conceito inexistente.

O aluno percorre uma **ordenação topológica adaptativa**; o "trilho" é ramificável pelo diagnóstico. **Múltiplos pontos de entrada:** "eu quero chegar em X" calcula a sub-trilha mínima de pré-requisitos sem lacunas.

---

## 4. Mapa de páginas/telas com navegação

### 4.1 Cinco princípios de IA que governam o mapa
1. **Feynman-first** — a tela mais importante não é o player de vídeo, é o **Estúdio Feynman**. Do "Hoje" ao "ensinar de volta" em **≤2 toques**.
2. **O grafo é a espinha dorsal** — navega-se por nós (desbloqueado/bloqueado/em revisão), nunca por "número de página".
3. **Duas velocidades convivem** — aba **Hoje** (loop diário rápido, hábito) vs. aba **Mapa** (maestria lenta, profundidade). Separadas fisicamente.
4. **Cami é onipresente, não é tela** — FAB "Chamar a Cami" + personagem dentro do player.
5. **Produção > reconhecimento** — o "selo de maestria" só é concedido depois que a explicação passa na rubrica.

### 4.2 Navegação global — bottom-nav de 5 abas (persistente)
| Aba | Papel |
|---|---|
| 🔥 **Hoje** | Dashboard: "o que faço agora?", streak, meta, fila do dia, widget da Cami |
| 🌳 **Mapa** | Grafo/trilha de habilidades; exploração e escolha; busca; cobertura por área |
| 🏋️ **Praticar** | Prática por tópico, Modo Erro, Desafio-relâmpago, Simulado (ENEM/vestibular), "Ensinar aleatório" |
| 🔁 **Revisar** | Fila FSRS (badge com contagem); recall + aplicação + **Feynman-express** |
| 👤 **Perfil** | Maestria/heatmap, conquistas, ligas, amigos, config, assinatura |

**Overlays globais:** header (streak 🔥 · gemas 💎 · energia ❤️ no free · sino 🔔) · FAB Cami 🟣 · Scratchpad ✏️ (de qualquer exercício) · busca universal 🔍.
**Hierarquia máx. 3 níveis:** `Aba (L0) → Nó/Sessão (L1) → Passo do Loop/Estúdio (L2)`.

### 4.3 Sitemap
```
Camumila · Matemática
├─ Aquisição:  Splash/Landing → Login/Cadastro → Onboarding (motivação→faixa→meta→lembrete)
│              → Diagnóstico adaptativo → "Seu Ponto de Partida"
├─ [Hoje]  Dashboard (Continuar · anel de meta · streak · fila do dia · widget Cami · liga)
├─ [Mapa]  Trilha/grafo (constelações → nós)
│   ├─ Detalhe do Nó ("carta do conceito": essência, pré-reqs, critérios de maestria)
│   ├─ Player de Lição  ← LOOP FEYNMAN (§5)
│   │   ├─ Estúdio Feynman (ensinar de volta: voz/texto/quadro) ⭐
│   │   ├─ Cami (agente-pupilo)
│   │   └─ Quadro Branco / Scratchpad
│   └─ Biblioteca de Conceitos → Página do Conceito (inclui "sua melhor explicação")
├─ [Praticar]  Hub → Sessão · Modo Erro · Desafio-relâmpago · Simulado · Ensinar aleatório
├─ [Revisar]  Fila SRS → Sessão de revisão (Feynman-express)
└─ [Perfil]
    ├─ Progresso & Mapa de Maestria (heatmap "sem lacunas")
    ├─ Conquistas · Ligas · Amigos/Clubes/Feed · Desafios/Eventos
    ├─ Configurações (Notificações · Conta/Privacidade LGPD · Acessibilidade · Idioma)
    └─ Planos/Assinatura (Camumila Plus)
```

### 4.4 Telas-chave (objetivo · componentes · estados)
- **Diagnóstico ("Onde você está?")** — CAT adaptativo + 1 explicação livre; barra "estimando seu mapa…"; "não sei" é sinal válido sem punição. → **Resultado "Seu Ponto de Partida"**: grafo pessoal (verde/amarelo/cinza), cobertura por área, CTA "Comece por aqui" (1 lacuna de alto impacto).
- **Hoje** — cartão **Continuar** (topo, ação primária); anel de meta + streak (ativo/em risco/congelado); fila de 2–4 cards (`[Nova lição]`, `[Revisão: N cards]`, `[Refazer erro]`, `[Ensinar pendente]`) rotulados por modo ICAP; widget da Cami com provocação do dia.
- **Mapa** — grafo em camadas (constelação → módulo → nó); estados de nó (Dominado ✓ / Em progresso / Disponível / **Bloqueado** com cadeado que mostra o pré-requisito faltante / Precisa revisar); toggle **grafo ↔ trilha linear** (mobile/acessibilidade); barra de cobertura ("Álgebra: 62%, 0 lacunas críticas"); trilha recomendada sobreposta.
- **Detalhe do Nó** — essência em 1 frase, pré-requisitos com status, critérios de maestria ("você vai saber quando conseguir explicar POR QUE…"), preview de misconception ("erro comum: 1/2+1/3=2/5"), CTA **Estudar** + secundário **"Só quero ensinar"** (pula ao Estúdio — teste de honestidade).

### 4.5 Matriz de navegação (resumo)
- Bottom-nav acessível de qualquer L0. **Player e Estúdio são modais imersivos** (escondem a barra para foco, com "sair e salvar").
- Regra de ouro: Hoje → Estúdio em ≤2 toques (via widget da Cami ou card "Ensinar pendente").
- Anti-lacuna na prática: cadeado de pré-requisito no Mapa + desvio "revisar pré-requisito X" no diagnóstico socrático.

---

## 5. O fluxo da lição Feynman, tela a tela (o coração)

**Máquina de estados idêntica para TODO nó** — do 6º ano à análise real. Só muda o conteúdo do nó, não o mecanismo (é o que torna a cobertura total *escalável*). Exemplo-âncora: `fracoes.divisao_por_inverso` ("por que dividir frações é multiplicar pelo inverso?"). Duração-alvo: 8–12 min na 1ª passada; revisões de 2–4 min.

```mermaid
stateDiagram-v2
  [*] --> S0_Gancho
  S0_Gancho --> S1_Exposicao
  S1_Exposicao --> S2_ExemplosFading
  S2_ExemplosFading --> S3_PraticaAtiva
  S3_PraticaAtiva --> S4_CamiReage : >=1 acerto
  S3_PraticaAtiva --> S5_Andaimado : 2+ erros
  S4_CamiReage --> S5_Estudio
  S5_Andaimado --> S5_Estudio : andaime some
  S5_Estudio --> Avaliador
  Avaliador --> S7_Maestria : IC>=75 e núcleo>=0.7
  Avaliador --> EscadaDicas : lacuna
  Avaliador --> S5_Andaimado : incompreensível
  EscadaDicas --> S5_Estudio : D1..D3 (volta ao canvas)
  EscadaDicas --> S6_Remediacao : D4 esgotou
  S6_Remediacao --> S5_Estudio : remediou
  S6_Remediacao --> PreRequisito : raiz é pré-req
  PreRequisito --> S5_Estudio : retorno automático
  S6_Remediacao --> FimSemPunicao : falhou 2x
  S7_Maestria --> S7_FSRS --> S7_FimSessao --> [*]
```

Cada tela tem três ramos que importam: **ACERTA · ERRA · TRAVA**.

### Fase 0 — GANCHO (conflito cognitivo, não definição) · ICAP P→A
Tela cheia, distração zero. *"Você tem **¾ de copo** de suco. Cada dose usa **½ copo**. Quantas doses você tira?"* → cartões `Menos de 1` · `Exatamente 1` · `Mais de 1` + link "Não faço ideia — me mostra".
- **ACERTA ("Mais de 1"):** o copo se enche 1,5×. *"Você dividiu e o resultado ficou MAIOR. Estranho, né? Bora entender."*
- **ERRA:** nunca diz "errado". *"Quase todo mundo chuta isso. Segura essa dúvida: no fim você vai explicar por que deu **mais** de 1."*
- **Regra:** o Gancho **nunca** exige a resposta certa para avançar — só planta a pergunta que a Fase 5 vai cobrar.

### Fase 1 — EXPOSIÇÃO MÍNIMA (descoberta guiada, ≤90s) · ICAP P
Três blocos animados: reancorar divisão ("quantos cabem?") → aplicar à fração (régua mostra "1 metade e sobra ½ metade = 3/2") → **a ponte**: "cada inteiro tem 2 metades → perguntar 'quantas metades' é dobrar → dobrar é ×2 → 2 é o inverso de ½". Botão "Entendi, quero tentar" + repetir animação + "ver mais devagar". Telemetria captura repetições (sinal precoce de fragilidade).

### Fase 2 — EXEMPLOS COM DESVANECIMENTO (worked → faded → solo) · ICAP P→A
| 2a Modelo completo | `2/3 ÷ 1/4` resolvido, cada linha com o "porquê" | só lê |
| 2b Completar lacuna | `3/5 ÷ 1/2 = ×__` | preenche 1 campo |
| 2c Solo guiado | `5/6 ÷ 1/3` do zero, com "dica" | resolve |
- **ERRA:** feedback **específico por misconception** — inverteu dividendo → *"qual das duas responde 'de que tamanho é cada pedaço'? Essa inverte"*; dividiu reto → *"não é 'de cima com de cima'; volta na pergunta"*.
- **TRAVA (2 dicas):** oferece replay da régua de 30s e reduz itens. Sem perda de streak.

### Fase 3 — PRÁTICA ATIVA (portão de prontidão) · ICAP A
3 itens: múltipla escolha (distratores = misconceptions: `7/32`, `7/2`), passo-a-passo (arrastar/ordenar), **estimativa conceitual** ("MAIOR ou MENOR que 4/5?" — força o modelo mental). O erro **marca** a misconception que a Cami vai cutucar na Fase 4.
- **ERRA 2+ / TRAVA:** **não bloqueia** o Estúdio — entra na variante andaimada (§Fase 5.6). *Ninguém é impedido de ensinar; o andaime é que muda.*

### Fase 4 — CAMI REAGE (dispara o efeito protégé) · ICAP I (setup)
Framing "ajude a Cami" > "faça prova" (buffer ego-protetor). Fala escolhida pela misconception marcada: *"Meu irmão disse 'é só repetir, inverter e multiplicar' mas... **por que** inverte? E por que dividir deixou MAIOR? Me explica do seu jeito."* → botão **"Vou te explicar, Cami"**.

### Fase 5 — ⭐ ESTÚDIO FEYNMAN (o coração) · ICAP C+I
**Esta fase fecha o nó. Múltipla escolha sozinha nunca concede maestria.**

**5.1 Captura multimodal** — canvas único com 3 abas que compartilham o buffer:
| 🎤 **Falar** (default) | STT PT-BR com *hotwords* ("denominador", "inverso"); preserva `hesitacoes` como sinal de lacuna |
| ⌨️ **Escrever** | editor com paleta de símbolos + entrada natural ("um meio") → texto bruto + `latex_norm` |
| ✏️ **Desenhar** | canvas → manuscrita→LaTeX + descrição semântica do esboço |

**Prompt andaimado** (importa MUITO — não basta "explique"): *"Explique pra Cami, com suas palavras, por que ¾ ÷ ½ dá **mais** de 1. Encaixe 3 coisas: (1) o que a divisão está perguntando, (2) por que ÷½ dobra, (3) o que isso tem a ver com 'inverso'."* Os 3 andaimes espelham os `criterios_maestria` e aparecem como **checklist fantasma** que acende conforme o avaliador detecta cada critério. Microcopy de conforto: *"Não precisa ser bonito. Fala como se a Cami tivesse 12 anos. Pode errar — a gente conserta juntos."*

**5.2 O avaliador (LLM + rubrica, saída estruturada)** — CoT interno oculto, JSON para o app:
```json
{ "criterios": {"C1":0.9,"C2":0.2,"C3":0.8,"C4":1.0}, "score_global":0.63,
  "veredito":"lacuna", "lacuna_principal":"C2",
  "misconception_detectada":"truque_sem_porque", "trecho_ancora":"aí é só inverter e multiplicar",
  "usou_analogia":true, "linguagem_simples":true, "confianca":0.82,
  "proxima_acao":"dica_socratica_nivel_1" }
```
**Limiar:** `IC (=score×100) ≥ 75` **E** nenhum critério de peso alto (C1/C2/C3) < 0,5 → impede "decorou o truque, não sabe o porquê" de passar.

**5.3 Cami reage ao que o aluno disse** (o interativo de verdade) — fala gerada de `lacuna_principal`: *"então é 'inverte e multiplica'... mas por que inverter? Não entendi de onde vem o 2 🤔"*. Se maestria: pergunta de **transferência** (*"e se fosse ¾ ÷ 2/3?"*).

**5.4 Escada de dicas socráticas** (nunca entrega a resposta) — sobe **1 degrau por vez**, devolve ao canvas:
| D1 | Pergunta ampla: *"por que aparece o 2 quando dividimos por ½?"* |
| D2 | Pista concreta: *"quantas metades cabem em 1 inteiro? e em 2?"* |
| D3 | Semi-andaime: *"complete: 'dividir por ½ é ___, porque cada inteiro tem ___ metades'"* |
| D4 | → sai da escada, abre micro-remediação (Fase 6) |
Regras: **máx. 3 degraus** antes da remediação; cada retorno reacende só o critério faltante; a resposta final nunca é entregue enquanto houver degrau; se a explicação já está correta, **não inventa lacuna** — celebra.

**5.6 Modo andaimado** (para quem travou na Fase 3 / "incompreensível") — **banco de peças** arrastáveis (`[quantas metades cabem]` `[cada inteiro tem 2 metades]` `[= ×2]` + 3 distratores). Constrói 1× → *"agora fala com **suas** palavras"* → canvas livre. Andaime que **desaparece**. Se STT falhar: troca de aba sem perder nada. Se desenho não reconhecido: *"isso é o copo ou a régua? me diz em uma palavra"* e usa a legenda como descrição.

### Fase 6 — MICRO-REMEDIAÇÃO (cirúrgica, só o critério faltante)
Roteia por lacuna: C2 fraco → micro-clip 40s "contar metades = dobrar" + 1 checagem; misconception `inverte_o_dividendo` → exercício de contraste lado a lado. **Se a raiz é um pré-requisito** (o avaliador detecta que não domina `fracoes.significado`): *"Achei a raiz: tá lá atrás, no significado da fração. 3 minutos nisso e isto vira moleza"* → empurra o **micro-nó de pré-requisito via grafo** e **retorna automaticamente** ao Estúdio. *É assim que o grafo conserta a origem, não o sintoma.* Falhou 2×: encerra **sem punição**, marca "em progresso — revisar amanhã", agenda FSRS com dificuldade alta, dá XP de esforço: *"Cérebro cansado não aprende fração. Descansa — amanhã a Cami te espera."*

### Fase 7 — CONSOLIDAÇÃO + SELO + FSRS
1. **Refinar + analogia (obrigatório):** *"Fecha com uma frase de professor que a Cami leve pra prova."* Vira o `resumo_do_aluno` guardado no nó (reaparece nas revisões — é *dele*, memorável).
2. **Contraexemplo-teste:** *"Rapidinho: ¾ ÷ 2 dá mais ou menos que ¾?"* (garante que não supergeneralizou "dividir aumenta").
3. **Selo + XP:** animação da Cami irradiando dourado; **XP de maestria** (muito maior que XP de clique); atualiza `mastery(nó)` e **desbloqueia dependentes** no mini-grafo. *"🏅 Maestria: divisão de frações. Você não decorou — você explicou."*
4. **Agendamento FSRS:** o card **não** é "3/4÷1/2=?" — é uma reconvocação Feynman curta (*"em uma frase: por que dividir por ½ dá mais, não menos?"*). Sinais da lição viram parâmetros: `score_global`→nota inicial; nº de dicas→↑dificuldade; passou por remediação→↓stability (revisão mais cedo); criou analogia→↑stability. Interleaving entre nós diferentes.
5. **Fim de sessão (camada Duolingo, subordinada à maestria):** streak +1, XP, liga — **mas a barra do dia só enche com maestrias, não com cliques.**

---

## 6. Sistema de design visual

### 6.1 Marca e personalidade
5 traços: **Calorosa** (não infantil) · **Rigorosa** (não árida) · **Curiosa** (não sabe-tudo) · **Honesta** (aponta a lacuna sem humilhar) · **Confiante** (não ansiosa/chantagista). Voz: tutor particular paciente e brilhante; 2ª pessoa, frases curtas, uma analogia por conceito, celebra *entendimento*.
- **Logo:** flor de camomila vista de cima, **miolo dourado = ponto de luz**, pétalas como raios/arestas de grafo. Wordmark em **Fraunces** (serifa humanista), pingo do "i" = miolo-luz. App icon = flor sozinha (miolo dourado sobre teal profundo).

### 6.2 Mascote: **Cami**, o vaga-lume que você ensina
Vaga-lume redondo (culturalmente caloroso no Brasil, distinto do owl). **A lanterna/barriga é uma luz cor de camomila que acende conforme o entendimento cresce** — metáfora Feynman + medidor de maestria embutido. Papel duplo, uma personagem: **pupilo** (você ensina) + **voz do feedback socrático** (a avaliação é encenada como a confusão da Cami, nunca "professor corrigindo"). **Nunca chantageia** — se você falha, ela fica *curiosa*, não decepcionada. 6 estados emocionais (folha de personagem): curiosa · confusa · pensando junto · iluminada ("aha!") · comemorando · descansando.

### 6.3 Cores — "Calma + Rigor"
Âncora **teal** (estrutura, CTAs) + acento **dourado-camomila** (calor, XP, a "luz"). Dark mode = **quadro-negro** (clima de giz), não mera inversão.
- **Marca:** teal `#0F766E`/`#0D9488`/`#14B8A6`/`#2DD4BF` · gold `#F5B301`/`#D99A00`/`#FFC93C`.
- **Claro (papel de camomila):** `--bg #F6F4EE` (creme, menos glare) · `--surface #FFFFFF` · `--surface-board #FBFAF6` (quadro Feynman) · `--ink #1B2A2E` · `--primary #0F766E` (branco ≈5,5:1 AA) · dourado usa **texto ink** (dourado+branco reprova contraste).
- **Escuro (lousa/giz):** `--bg #0E1717` · `--surface-board #12201D` · `--ink #ECEAE0` (off-white quente, nunca #FFF puro) · `--primary #2DD4BF` (≈10:1).
- **Níveis curriculares (Okabe-Ito, daltônico-seguro, sempre com rótulo/ícone):** Fundamental `#009E73` · Médio `#0072B2` · Superior `#D55E00` · Avançado `#CC79A7`. Gráficos *dentro* do conteúdo matemático também usam Okabe-Ito.

### 6.4 Tipografia
- **Lexend** (UI/corpo/maioria dos títulos) — engenheirada para leitura, **dyslexia-friendly de fábrica**.
- **Fraunces** (display/wordmark/celebração) — "ultra profissional + caloroso" sem infantilizar.
- **IBM Plex Mono** (código/pseudocódigo — matemática computacional).
- **Caveat/Kalam** (giz/manuscrito) — **só decoração** (fala da Cami, "explique com suas palavras"), nunca blocos de leitura, sempre com `aria-label`.
- **Escala base 16px** (piso de acessibilidade), modular ~1,2; `line-height` 1,5–1,6; linha ≤66–70 caracteres; alinhamento à esquerda; nunca #000 sobre #FFF.

### 6.5 Renderização de matemática
- **KaTeX** (padrão, ~95% do currículo) — síncrono, sem reflow, bundle menor, ideal para mobile.
- **MathJax 3** (fallback nos nós avançados: Análise, Galois, Topologia — precisa de `\label`/`\eqref`).
- Math herda `--ink`, tamanho ≥ corpo, espaçamento generoso. **Acessibilidade:** saída **MathML + aria + leitura falada** ("um meio mais um terço").

### 6.6 Componentes
Raios: card 16 · botão/chip 12 · pílula 999. Grid 8pt. Sombras quentes.
- **Botões slab pressionáveis** (borda inferior 4px que comprime no `:active`), altura ≥48px. Dourado de recompensa usa **texto ink**.
- **Card de Conceito** (o nó): chip de nível + título + essência em itálico + **anel de maestria** + chips de pré-requisito (cadeado se bloqueado) + estado + CTA contextual.
- **Anel de Maestria** (0–100): circular, **segmentado nas fases do Loop**; teal preenchendo, **vira dourado com glow ao cruzar o limiar da rubrica**; decai suavemente com o esquecimento, revisão reacende. **Múltipla escolha nunca fecha o anel** — só o "ensinar de volta" aprovado.
- **Componentes-assinatura:** superfície "Ensinar de volta" (quadro com grade + 3 modos), balão da Cami (`aria-live="polite"`), escada de dicas (accordion de degraus dourados), leitura de rubrica ("o que faltou", ✓/○).
- **Selos:** medalha em **flor de camomila** (Bronze/Prata/Ouro = robustez da explicação). Ligas florescem (broto → flor → campo florido), não metais frios.

### 6.7 Motion, ilustração, layout
- **Motion com propósito** (120–320ms, easing suave): slab comprime, anel preenche com spring, XP conta incremental. **Celebração de maestria (herói):** luz da Cami explode em dourado, pétalas de camomila flutuam, light-sweep no selo, "Você entendeu de verdade" em Fraunces. `prefers-reduced-motion` → fade estático, mecânica idêntica.
- **Ilustração "Giz + Papel", duotone teal+dourado** — objetos matemáticos rascunhados (pizzas fatiadas, régua, secantes→tangente), nunca renders 3D frios.
- **Layout:** mobile-first, "Modo Lição" (some a navegação, uma tarefa por tela, CTA na zona do polegar); coluna de leitura ≤640–720px; bottom-nav (mobile) → rail lateral (desktop) com Cami em painel à direita.

### 6.8 Acessibilidade (não-negociável)
WCAG 2.2 AA piso / AAA meta; **nunca cor sozinha** (cor+ícone+rótulo); voz como cidadã de 1ª classe; alvos ≥48px; teclado 100% navegável; "Modo Leitura Calma"; entrada por voz serve criança, idoso e dislexia — e é o jeito **natural** de "ensinar" no Feynman.

---

## 7. Gamificação para domínio profundo

**Base científica:** Teoria da Autodeterminação (autonomia, competência, pertencimento) + evitar o efeito de sobrejustificação (recompensa controladora corrói motivação intrínseca — Deci, Koestner & Ryan 1999).
**Regra de ouro:** *nenhuma recompensa por consumir conteúdo. Toda recompensa por PRODUZIR entendimento demonstrável.*

### 7.1 Máquina de estados do nó (progresso por maestria, não "lições feitas")
`nao_iniciado → exposto → praticado → explicado ⭐(IC≥75) → consolidado (manteve em D+7) → ancorado (D+21 + transferiu)`. Só `explicado→ancorado` liberam recompensa cheia. **Desbloqueio exige IC≥75 dos pré-requisitos, não X de XP** (Bloom na topologia).

### 7.2 XP — ledger de esforço generativo, desacoplado do IC
XP é "quanto você produziu"; IC é "quanto você entende". Nunca se confundem.
| Ação | XP |
|---|---|
| Assistir exposição | **0** |
| Acertar múltipla escolha | **2** |
| Resolver passo-a-passo | **5** |
| **Explicar de volta e passar a rubrica** | **25** |
| Corrigir o erro da Cami | **10** · Criar analogia original | **10** |
| Refinar e subir IC ≥ +20 | **15** (recompensa o *processo* Feynman) |
| Revisão espaçada bem-sucedida | **12** · Ensinar acima do nível | **1,5×** |
**Anti-farming:** teto de XP por nó por ciclo; XP **não desbloqueia conteúdo** nem define ligas cru; itens de transferência rotativos; pergunta-curva muda a cada tentativa; reexplicação espaçada. **Nível de Domínio** = função de maestria *retida* (nós ancorados, profundidade no grafo, IC médio em 30d), não `floor(XP/1000)`. Títulos honestos: *Aprendiz → Praticante → Explicador → Mestre-Tutor* de cada área.

### 7.3 Streaks saudáveis — "Chama de Estudo"
Conta **≥1 ato generativo de qualidade** (explicação aprovada ou revisão bem-sucedida), não "abrir o app". **Perdão desenhado:** freeze (pausa, não zera), passe de fim de semana, Modo Férias, **reparo por aprender** (chama restaurada de graça ao fazer 1 revisão real — nunca monetiza culpa), meta semanal ("4 de 7"). **Proibido:** mascote triste, loss aversion agressiva, streak como pré-requisito de conteúdo.

### 7.4 Ligas — opt-in, cooperativas, por maestria
Default desligado. Ranqueia por **ganho de faixa de IC + consistência**, não XP bruto (iniciante e avançado competem em pé de igualdade — ambos podem *melhorar*). Coortes pequenas (~15–30), sem rebaixamento humilhante. **Modo cooperativo preferido:** "Círculos de Estudo" de 3–6 com meta coletiva; "ensino entre pares" (revisar explicação de colega) pontua — efeito protégé social.

### 7.5 Conquistas ligadas a entendimento
🧠 "Sem Jargão" · 🔍 "Caça-Erros" (corrigiu a misconception da Cami em 10 nós) · 🌉 "Construtor de Pontes" (10 analogias com limite explicitado) · ♻️ "Refinador" (levou IC 40→90) · 🧭 "Sem Lacunas" (fechou 100% de uma constelação) · 🔁 "Memória de Longo Prazo" (IC≥75 em 20 nós até D+21). Cada uma exibe o *porquê pedagógico*.

### 7.6 Metas adaptativas + notificações éticas
Meta escolhida pelo aluno (tempo declarado), expressa em **atos de compreensão** ("consolidar 3 + explicar 2"), atingível ~80% dos dias; ao bater, o app **sugere parar** (anti-"só mais uma"). Notificações: **valor-primeiro** (decaimento FSRS: *"'frações' está no ponto ideal de revisão: 4 min fixam por semanas"*), máx. 1/dia, silenciáveis, tom da Cami; **reduz frequência se ignorada**. KPI da notificação = a revisão foi feita e o IC subiu, não "o app abriu".

### 7.7 Economia motivacional (SDT)
XP/faixas como **feedback informacional** ("você domina isto"), não controlador; **andaimes que desaparecem** (reforço extrínseco denso no início, some conforme a maestria cresce — o app *quer* se tornar dispensável no tópico); **moeda cosmética 100% desacoplada** (nunca compra progresso/perdão); **sem vidas que punem erro** (erro = escada de dicas). Toda celebração termina em *significado* ("agora você explica *por quê*").

---

## 8. Como é "Duolingo, só que melhor"

**Princípio-mestre:** o Duolingo otimiza *tempo no app*; a Camumila otimiza **maestria comprovada por explicação**. Todo o lúdico serve a isso.

| Anti-padrão Duolingo | Por que é nocivo | Contra-design Camumila |
|---|---|---|
| XP por clique/lição tocada | descola métrica de aprendizado (Goodhart) | **IC** por explicação livre; XP só por atos generativos |
| Múltipla escolha fecha a lição | reconhecimento raso | nó só fecha com **Ensinar de Volta** (IC≥75) |
| Streak com culpa/mascote-esqueleto | ansiedade, loss aversion | chama = ato generativo; freeze, férias, reparo por aprender; zero culpa |
| Notificações passivo-agressivas | manipulação | 1/dia, valor-primeiro, reduz se ignorada, tom da Cami |
| Ranking cru por XP | favorece quem tem tempo, não quem aprende | ligas opt-in, por ganho de maestria; coortes pequenas; cooperativo |
| Vidas/hearts punem o erro | ensinam evitar risco | erro = diagnóstico → dica socrática; sem recurso que bloqueia |
| Progresso por grind | tempo-de-tela ≠ domínio | desbloqueio por IC dos pré-requisitos (sem lacunas) |
| Evitar material difícil | erro derruba engajamento | **"erro é XP"**: quem erra e corrige ganha mais que quem acertou de primeira |
| Maximizar sessão ("só mais uma") | vício raso | app **sugere parar** ao bater a meta |

**O que roubamos de cada concorrente:** loop de hábito e feedback instantâneo (Duolingo) · interatividade obrigatória / "descobrir antes de explicar" (Brilliant/Mathigon) · modelo de maestria em níveis + mixed-review dos Mastery Challenges (Khan) · grafo + diagnóstico de fronteira + repetition compression + FSRS (Math Academy). **O que só nós temos:** o aluno ensina de volta e a IA avalia a explicação livre.

---

## 9. Roadmap MVP → completo (o que construir primeiro)

Ordem por *valor de aprendizado entregue*, não por facilidade. Cada fase tem meta de sucesso mensurável.

### Fase 0 — Fundação de conteúdo e grafo (semanas 1–6)
Construir **uma trilha vertical completa e sem lacunas**: `frações → equações do 1º grau` (~30–40 skill-nodes atômicos), com o modelo de dados do nó (§3.2), biblioteca de misconceptions para frações/sinais/álgebra (já parcialmente catalogada) e as **3 verificações de cobertura no CI** (sem órfãos, DAG, fecho completo). Rubrica Feynman autorada por nó.
**Sucesso:** relatório de cobertura verde; 40 nós com rubrica + ≥4 misconceptions cada.

### Fase 1 — MVP do coração Feynman (semanas 5–12) — *o diferencial, priorizar cedo*
- **Loop de 8 fases** funcional para os nós da Fase 0, com Estúdio Feynman **texto + voz** (STT PT-BR com hotwords; desenho fica para depois).
- **Avaliador LLM rubrica-guiado** com saída JSON estruturada + **índice de confiança** + escada de dicas socráticas + guardrails de não-vazamento. Auto-consistência 3× na fronteira; HITL em baixa confiança.
- **Cami** com estados emocionais e perguntas de misconception.
- **Modo andaimado** (banco de peças) para quem trava.
**Sucesso:** meta de ativação = **1 explicação aprovada** (não "1 vídeo visto"); concordância juiz-humano (κ/QWK) medida em amostra ≥ limiar aceitável; 0 vazamentos de resposta no benchmark de comportamento pedagógico.

### Fase 2 — Motor de maestria e memória (semanas 10–18)
- **Diagnóstico KST** (colocação ~25–30 itens) + fronteira para sequenciar.
- **BKT + Elo** por skill; **FSRS por habilidade** (revisão generativa: reexplicação, não flashcard).
- **Mapa/trilha** navegável (grafo ↔ trilha linear) com cadeados de pré-requisito e desvio automático "corrigir a raiz".
**Sucesso:** desbloqueio governado por `dominado(nó)` (§2.2); revisões geram card Feynman-express; retenção em D+21 medida.

### Fase 3 — Casca de hábito honesta (semanas 16–24)
Aba **Hoje** (fila do dia, anel de meta), **IC como moeda**, XP generativo, **streak-por-maestria** com perdão, **conquistas de entendimento**, notificações éticas (gatilho FSRS). Ligas ainda desligadas.
**Sucesso:** streak não sobe sem ato generativo; correlação **XP×IC** monitorada (vazamento de farm = corrigir).

### Fase 4 — Sistema visual completo + acessibilidade (paralelo, semanas 8–24)
Design system (§6) implementado: tokens claro/escuro, KaTeX+MathJax, componentes-assinatura, Cami ilustrada (6 estados), WCAG 2.2 AA verificado no build, voz como 1ª classe. Onboarding + telas de aquisição.

### Fase 5 — Escala de conteúdo + social + Plus (semanas 24–40)
- Expandir o grafo por constelação (prioridade: **Fundamentos → Álgebra → Funções → Geometria → Pré-cálculo**; superior/avançado em ondas).
- **Estúdio: modo Desenho** (manuscrita→LaTeX + reconhecimento de esboço).
- **Ligas opt-in cooperativas**, Amigos/Clubes/Círculos de Estudo, Desafios/Eventos.
- **Camumila Plus** (simulados ENEM/vestibular, revisão ilimitada, relatórios de maestria, offline, voz sem limite) — compra sempre com confirmação explícita de preço.
**Sucesso:** cobertura fundamental+médio "sem lacunas"; north star (nós IC≥75 em 30d/usuário) em crescimento.

### Fase 6 — Cobertura total + otimização (contínuo)
Grafo até pesquisa (análise, Galois, topologia, ML, criptografia). Otimizações: **DKT**, personalização de rubrica por aluno, banco de analogias, calibração contínua do juiz por painel de professores (nós com κ baixo entram em fila de melhoria de rubrica), **A/B fundamentados** (bloco vs. intercalado; alvo FSRS 0,90 vs 0,85; dosagem do portão Feynman por faixa etária).

### Riscos transversais e mitigações
| Risco | Mitigação |
|---|---|
| LLM entrega resposta cedo | guardrails duros + escada + testes de não-vazamento |
| LLM superavalia | rubrica com evidência citada obrigatória; κ/QWK; HITL na fronteira; auto-consistência 3× |
| STT/OCR erra termos | hotword biasing PT-BR; confirmação em baixa confiança; nunca punir por transcrição |
| Aluno frustra e desiste | tom encorajador, buffer da Cami, revelar só após N tentativas + sinais reais, fim-sem-punição |
| Auto-explicação sem andaime não ajuda | prompts andaimados por nó, checklist fantasma, Cami com perguntas específicas |
| Analogia cria nova misconception | sempre ensinar onde a analogia quebra + contraexemplo de fronteira |
| Custo/latência do LLM | modelo pequeno rubrica-guiado na maioria; modelo maior só na decisão de maestria/baixa confiança; cache de misconceptions comuns |

---

### Fontes-âncora (reais, da pesquisa consolidada)
ICAP — Chi & Wylie (2014), *Educational Psychologist* 49(4) · Efeito protégé — Chase, Chin, Oppezzo & Schwartz (2009), Stanford AAA Lab · Auto-explicação — Chi, De Leeuw, Chiu & Lavancher (1994), *Cognitive Science* 18(3) · Mastery/2σ — Bloom (1984), [Nintil](https://nintil.com/bloom-sigma/) · Testing effect — Roediger & Karpicke (2006) · FSRS — [open-spaced-repetition](https://github.com/open-spaced-repetition/fsrs4anki) · SRS treinável — Settles & Meeder (2016), Duolingo · Intercalação — Taylor & Rohrer (2010) · Worked-example fading — Renkl & Atkinson · KST/ALEKS — [aleks.com](https://www.aleks.com/about_aleks/knowledge_space_theory) · Tutoria socrática LLM — MathDial, SocraticMath (CIKM 2024) · Grading por rubrica com LLM — Rubric-Conditioned Grading (arXiv), LLMarking (ACM L@S) · SDT — Ryan & Deci; Deci, Koestner & Ryan (1999) · Duolingo (Birdbrain/gamificação/dark patterns) — IEEE Spectrum, Trophy, StriveCloud · Math Academy — [mathacademy.com/how-our-ai-works](https://www.mathacademy.com/how-our-ai-works) · Tipografia/acessibilidade — Lexend (AudioEye/accessiBe); KaTeX×MathJax; Okabe-Ito (SciDraw).

**Este documento é o entregável de integração.** Os artefatos que a engenharia deriva daqui: (a) modelo de dados do nó (§3.2), (b) contrato de saída do avaliador (§5.2), (c) escada de dicas parametrizável por critério (§5.4), (d) máquina de estados de maestria (§7.1), (e) definição de `dominado(nó)` (§2.2), (f) mapeamento sinais-da-lição → parâmetros FSRS (§5, Fase 7), e (g) o roadmap faseado com metas de sucesso (§9).


---

# PARTE B — Crítica de Viabilidade & MVP Realista

*Leia esta parte com atenção: ela reancora a ambição da Parte A no cenário real de custos, confiabilidade e escopo. As duas juntas é que formam um plano honesto.*
# Crítica Adversarial de Viabilidade — Camumila Matemática

Li o dossiê inteiro. É um design pedagogicamente sofisticado e internamente coerente. Também é, na forma proposta, um produto que confunde **um belo documento de tese** com **um plano de produto viável**. Abaixo, onde ele quebra — com números.

---

## TL;DR (o que vai te matar, em ordem)

1. **A economia unitária está invertida.** O diferencial (avaliar explicação livre por LLM) transforma cada interação de aprendizado num custo de inferência. Estimo **US$ 0,05–0,30 por nó dominado** e **US$ 5–30/mês por aluno ativo engajado** só em LLM+STT. A Duolingo fatura **~US$ 6,7/mês por assinante pagante** e seu usuário grátis custa ~zero. Você quer ser "tipo Duolingo" com uma estrutura de custo que pune exatamente o comportamento que a Duolingo incentiva de graça.
2. **"Toda a matemática, sem lacunas" é um programa de conteúdo de ~15-20 pessoa-anos, não uma feature.** Seu esqueleto já implica ~500 "temas" e, na granularidade fina que seu próprio design exige, **3.000–6.000 nós atômicos** — cada um muito mais caro de autorar que um nó da Math Academy, que levou uma equipe mais de uma década e cobre *menos* do que você promete.
3. **O juiz-LLM é o produto inteiro e ele é confiável exatamente onde a matemática é fácil — e não-confiável onde ela é difícil.** Isso inverte sua promessa de escopo.
4. **O moat ("nós avaliamos a explicação livre") é a superfície de input mais trivialmente gameável que existe:** o aluno abre o ChatGPT na outra aba.
5. **"Melhor que o Duolingo" com 1/1000 dos dados e do orçamento** é posicionamento de fantasia. O produto honesto é um **nicho premium para minoria motivada**, não um Duolingo-killer de massa.

---

## 1. A ilusão do "sem lacunas / toda a matemática"

**O tamanho real do currículo, pelos seus próprios números.** Contei os "temas" do seu esqueleto: **~528 temas de topo** (55 Aritmética + 103 Álgebra + 42 Geometria + 48 Cálculo + 136 Discreta/Linear + 44 Probabilidade + 100 Avançada). Mas seu próprio design (ciencia-aprendizagem-mat §5.1) manda granularidade **fina** — "uma habilidade testável por nó" ("não 'frações', mas 'somar frações com denominadores diferentes'"). Cada tema explode em 5–15 nós atômicos.

Benchmark real: a **Math Academy tem ~2.500 tópicos, cada um com 3–4 "knowledge points" (~8.000–10.000 KPs), construído à mão e refinado por anos** ([Math Academy — how AI works](https://www.mathacademy.com/how-our-ai-works); [Skycak — how the graph is built](https://www.justinmath.com/how-math-academy-creates-its-knowledge-graph/)). E o escopo deles é **4º ano até álgebra linear / cálculo multivariável / análise real** — ou seja, **menos** do que o seu, que ainda adiciona Teoria de Galois, topologia algébrica, análise funcional, teoria das categorias, teoria da medida. Sua promessa é *maior que a coisa mais completa que existe no mercado*, que já é a mais cara de produzir.

**O custo de produção por nó no SEU design é maior que o da Math Academy.** Um nó Math Academy = exposição + exemplos + itens. Um nó Camumila (ver fluxo-licao-feynman §0 e §5.2) exige, além disso: `essencia`, `modelo_mental_alvo`, **biblioteca de misconceptions com assinatura detectável**, `analogias_semente`, `contraexemplos`, **rubrica ponderada por critério**, **exemplos calibradores rotulados por humano** (exemplar/parcial/errado), **escada de dicas socráticas por critério**, **falas da Cami por misconception**, exemplos com fading em 3-4 estágios, e geradores de item parametrizados. Isso é **2-5× o trabalho de autoria** por nó — e parte dele (os exemplos calibradores) **exige explicações reais de alunos que você ainda não tem** (problema de cold-start, ver §2).

Conta grosseira: mesmo a um ritmo heroico de **1 nó totalmente autorado+revisado+calibrado por dia-especialista**, 4.000 nós = **4.000 dias-especialista ≈ 16-20 pessoa-anos** de professor de matemática qualificado. Isso é um *content ops* de escala década, não um MVP.

**"Sem lacunas" é ainda um erro de categoria.** Suas três checagens de grafo (sem órfãos, DAG, fecho de pré-requisitos) só garantem que **o grafo que você desenhou não tem arestas soltas**. Não garantem que ele corresponda a como humanos constroem entendimento, nem que o *conteúdo* de um nó esteja completo. "Sem lacunas" é propriedade do seu artefato autoral, não da matemática nem do aluno. Vender isso como garantia é overclaiming.

---

## 2. O desafio central: avaliar explicação livre com LLM

Esta é a única coisa que te diferencia — e é a mais frágil.

**Custo por interação (o número que ninguém quer fazer).** Preço atual (jul/2026): Claude Haiku 4.5 **US$1/US$5** por milhão de tokens (in/out), Sonnet **US$3/US$15**, Opus **US$5/US$25** ([Anthropic pricing 2026](https://www.metacto.com/blogs/anthropic-api-pricing-a-full-breakdown-of-costs-and-integration)). STT: Whisper **US$0,006/min**, GPT-4o-mini-transcribe **US$0,003/min** ([Whisper pricing 2026](https://tokenmix.ai/blog/whisper-api-pricing)).

Uma avaliação rubrica-guiada carrega contexto do nó (essência + critérios + biblioteca de misconceptions + few-shot calibrador) ≈ 2.500–4.000 tokens in, explicação do aluno ≈ 200–400, CoT+JSON ≈ 500–1.200 out. **Uma chamada Sonnet ≈ US$0,015–0,025** (menos com cache de prompt, que corta input até 90%). Mas seu design (ciencia-aprendizagem-mat §3.3) **exige auto-consistência 3×** na fronteira, **mais** a reação da Cami (multi-turno), **mais** o gerador de dicas socráticas, **mais** uma segunda passada pós-refino. Um loop de maestria realista = **5-12 chamadas → US$0,05–0,30 por nó**, e mais se você precisar de Opus para não alucinar (ver abaixo). Voz soma STT por tentativa.

**Isso destrói o modelo freemium.** Um aluno engajado (o que você *quer*, estilo Duolingo diário) faz 3-6 teach-backs+revisões/dia = **US$0,15–1,00/dia = US$5–30/mês em inferência**. A Duolingo tem **52,7M DAU, 133M MAU, 12,2M pagantes (~9%)** e ~US$1B em bookings ([Duolingo Q4 2025, businessofapps](https://www.businessofapps.com/data/duolingo-statistics/)) → **~US$6,7/mês por pagante**. Seu **custo por usuário ativo engajado pode exceder a receita por pagante da Duolingo** — e o usuário grátis da Duolingo custa ~zero (conteúdo estático), enquanto o seu **sangra caixa a cada explicação**. O modelo de negócio que fez a Duolingo funcionar é estruturalmente hostil ao seu produto.

**Latência mata o "snappy".** Loop multi-chamada com CoT + auto-consistência 3× num modelo grande = **veredito de maestria em 5-15 segundos**. O feedback da Duolingo é <100ms. "Casca Duolingo" e "juiz Feynman por LLM" estão em tensão física direta.

**Erros de avaliação — a pesquisa não é o que seu dossiê sugere.** Melhor caso, LLM concorda ~94% com humanos em **soluções de álgebra estruturadas, e só com auto-consistência** ([EDM 2025 — Can LLMs grade algebra](https://educationaldatamining.org/EDM2025/proceedings/2025.EDM.poster-demo-papers.290/index.html)). Mas em ensino superior o **acordo exato cai para 30%** (70% dentro de 10%), com **viés de tendência central** (o modelo evita notas extremas) e **queda forte em respostas curtas / menos estruturadas** ([MDPI — reliable LLM grading](https://www.mdpi.com/2504-4990/8/3/74); [arXiv 2607.01247](https://arxiv.org/pdf/2607.01247)). Explicação livre coloquial em PT-BR de uma criança é *exatamente* o caso menos estruturado — o pior caso do juiz.

Dois modos de falha, ambos catastróficos em matemática:
- **Falso "maestria"** numa explicação errada → o app **certifica o mal-entendido** e desbloqueia dependentes sobre base podre. Sua própria promessa de "sem lacunas" cria a lacuna.
- **Falso "lacuna"** numa explicação correta → o app diz a um aluno certo que ele está errado e dispara uma "dica socrática" que é ruído. **Feedback confiantemente errado em matemática é pior que nenhum feedback.**

**Cold-start de calibração (chicken-and-egg).** Você precisa de explicações de alunos rotuladas por professor **por nó** para calibrar o juiz — mas só as coleta com o produto no ar. Os primeiros usuários recebem avaliação não-calibrada → feedback ruim → churn → menos dados. O volante não gira sozinho.

**Gaming — o buraco existencial que o dossiê subestima.** Suas defesas (exigir exemplo próprio, paráfrase, itens de transferência rotativos) são **derrotadas em 10 segundos**: o aluno abre ChatGPT/Gemini na outra aba, cola seu prompt, e lê de volta uma explicação impecável (por voz inclusive). O **único diferencial do produto é a superfície de input mais trivialmente LLM-gameável concebível.** Não há defesa robusta num app de consumo. Some a isso o *reward hacking* de rubrica: alunos aprendem as palavras mágicas ("mesmo tamanho de fatia", "limite de secantes") que acendem o checklist sem entender — e LLMs são conhecidos por superponderar features de superfície.

---

## 3. Por que "melhor que o Duolingo" é difícil

- **Dados e A/B:** Duolingo tem **12+ anos, 52,7M DAU gerando >500M respostas/dia** para o Birdbrain, HLR treinado em 13M+ traços, e milhares de experimentos. Você começa com **zero dados, zero infra de A/B e custo marginal negativo**. A gamificação "honesta" (streak por maestria, sem corações, ligas por profundidade) é, no seu próprio doc (gamificacao §9), **hipótese que precisa de A/B** — e você não tem o tráfego para rodar A/B com poder estatístico tão cedo.
- **A contra-hipótese incômoda:** os "loops tóxicos" (loss-aversion do streak, corações, dopamina sem fricção) podem ser *parte de por que* a Duolingo retém. Removê-los **e** aumentar a carga cognitiva (produzir uma explicação toda sessão) plausivelmente dá **retenção pior, não melhor**. Aprendizado generativo de alto esforço **auto-seleciona uma minoria motivada** — ótimo para nicho pago, o oposto de "tipo Duolingo, alcance de massa".
- **Posicionamento:** "melhor que o Duolingo, ultra profissional" com ~1/1000 do orçamento é fantasia para v1. O enquadramento honesto: **ferramenta premium de maestria para aprendizes motivados** (mais perto de um Math Academy com casca acolhedora) — não um matador de Duolingo.

---

## 4. Matemática avançada não cabe em lições bite-sized — onde o modelo QUEBRA

Aqui está a contradição mais profunda do produto. Seu escopo inclui análise real, topologia geral/algébrica, análise funcional, teoria da medida, Galois, teoria das categorias. Nesses domínios:

- **O conteúdo É o rigor e a prova.** "Explique de forma simples para a Cami de 12 anos" não é só insuficiente — é o **critério de avaliação errado**. Uma prova ε-δ correta não fica "mais simples" quando você tira o rigor; simplificar a **destrói**. Suas dimensões de rubrica "linguagem simples" e "analogia" são adequadas para intuição de fundamental e **ativamente enganosas** para prova de pós-graduação.
- **O juiz-LLM é o mais fraco justamente aqui.** O acordo despenca em respostas longas, não-estruturadas e difíceis (os 30% de acordo exato do ensino superior). Nenhum modelo atual distingue de forma confiável uma prova de análise real *correta* de uma *sutilmente furada*. Então **exatamente no topo da escada "toda a matemática" — a parte que justifica o escopo grandioso — o mecanismo central é o menos confiável, o mais caro (precisa de Opus) e o de menor público.** A cauda avançada é onde você mais gasta e mais erra para servir menos gente. Ninguém aprende teoria da medida no celular em lição gamificada de 5 min; essa população já é servida por livros e cursos. **É escopo de vaidade — corte inteiro.**

---

## 5. Custos (recapitulação e uma inversão de prioridade que seu dossiê comete)

- **Inferência LLM:** o custo dominante (§2). US$5–30/mês por ativo engajado.
- **STT (voz):** US$0,003–0,006/min × várias tentativas. Barato por minuto, mas some.
- **OCR de manuscrito/esboço:** genuinamente **difícil e propenso a erro**. MyScript é comercial/licenciado; pix2tex é não-confiável em input bagunçado. Erro aqui **envenena a entrada do juiz**, e seu próprio guardrail ("não penalizar por OCR ruim, pedir confirmação") adiciona turnos de fricção sem recuperar o sentido.
- **Renderização de matemática:** **é a parte FÁCIL e barata** (KaTeX, síncrono, sem reflow). Seu dossiê (design-visual §4.2) enquadra isso como um "desafio" — está mal-priorizado. **O custo/risco real está na CAPTURA de input (voz + manuscrito), não na renderização de output.** Você está preocupado com a parte trivial.

---

## 6. O MVP mínimo realista — e o que CORTAR

**Escopo:** UMA fatia vertical estreita, rica em misconceptions, onde o Feynman claramente agrega e o juiz é mais confiável: **frações → equações do 1º grau (EF, ~6º–8º ano)**. **30-50 nós atômicos**, um caminho quase linear. Isso é literalmente onde seus próprios exemplos trabalhados já estão (divisão de frações, equação linear). Encoste nisso.

**MANTER (o teste irredutível da tese):**
- **Teach-back só em TEXTO.** Uma chamada LLM rubrica-guiada por tentativa, **saída estruturada, SEM auto-consistência 3×** até que os dados justifiquem.
- **Uma reação da Cami + escada de 3 dicas socráticas.**
- **Portão de maestria duro** que exige uma explicação aprovada (é *isto* que está sendo testado).
- **Colocação por quiz fixo curto** (não KST/adaptativo).
- **Humano no loop desde o dia 1**, avaliando uma amostra para (a) construir dados de calibração e (b) medir o juiz.

**CORTAR (tudo isto é distração do que importa agora):**
- "Toda a matemática / sem lacunas" → vire "domine frações e álgebra inicial de verdade".
- **Voz (STT) e quadro branco/OCR.** Multiplicadores de custo e erro; provam nada da tese.
- **FSRS / repetição espaçada** (revisão ingênua ou nenhuma no v1).
- **Ligas, XP, streaks, social/clubes, conquistas** — toda a camada de gamificação. Ela não responde à pergunta que decide o produto.
- **Diagnóstico adaptativo KST, BKT/Elo, adaptatividade estilo Birdbrain.**
- **Todo conteúdo Médio/Superior/Avançado; todas as provas; categorias/topologia/medida.**
- **Sistema de arte do mascote, dark-mode "lousa", polimento visual** — nice-to-have, não crítico à tese.

**O que o MVP PRECISA PROVAR (de-riscar, em ordem de prioridade — são as apostas reais):**
1. **Validade da avaliação:** o juiz concorda com professores humanos nesses ~40 nós a um κ usável, e **evita feedback matematicamente errado com confiança**? Meça. Se o juiz não é confiável *aqui* (o conteúdo mais fácil), o produto está morto — mate ou pivote antes de gastar mais.
2. **Comportamento do aprendiz:** aprendizes reais em PT-BR **de fato produzem explicações**, ou desistem na fricção? Taxa de conclusão e retorno no passo teach-back.
3. **Eficácia (a razão inteira de existir):** o teach-back bate um **controle só-múltipla-escolha** em retenção/transferência? Rode esse A/B desde o dia 1, n pequeno.
4. **Economia unitária:** **US$ de inferência medido por aluno-ativo-dia**, e se algum preço plausível cobre isso. Se um aprendiz motivado custa US$15-30/mês para servir, o piso de preço é alto → confirma "nicho premium", não "Duolingo".
5. **Gaming:** meça com que facilidade/frequência o teach-back é derrotado por LLM externo; decida se a alegação "maestria comprovada" sobrevive ao contato com a realidade.

**Só depois de 1-4 ficarem verdes** você ganha o direito de gastar em escala de grafo, gamificação, voz e conteúdo avançado. Hoje, o dossiê propõe construir a catedral inteira antes de testar se a fundação (o juiz é confiável e a economia fecha) aguenta peso.

---

## Fontes
- [Anthropic API pricing 2026 (MetaCTO)](https://www.metacto.com/blogs/anthropic-api-pricing-a-full-breakdown-of-costs-and-integration) · [Claude pricing 2026 (CloudZero)](https://www.cloudzero.com/blog/claude-api-pricing/)
- [Whisper/STT API pricing 2026 (TokenMix)](https://tokenmix.ai/blog/whisper-api-pricing)
- [Duolingo statistics 2025/2026 (Business of Apps)](https://www.businessofapps.com/data/duolingo-statistics/) · [Duolingo Q4 FY2025 8-K (SEC)](https://www.sec.gov/Archives/edgar/data/1562088/000162828026012246/q4fy25duolingo12-31x25shar.htm)
- [Math Academy — how our AI works (curriculum size)](https://www.mathacademy.com/how-our-ai-works) · [Skycak — how the knowledge graph is built](https://www.justinmath.com/how-math-academy-creates-its-knowledge-graph/)
- [EDM 2025 — Can LLMs grade algebra worked solutions](https://educationaldatamining.org/EDM2025/proceedings/2025.EDM.poster-demo-papers.290/index.html) · [Reliable LLM grading via self-consistency + human review (MDPI)](https://www.mdpi.com/2504-4990/8/3/74) · [LLMs as TAs for math grading (arXiv 2607.01247)](https://arxiv.org/pdf/2607.01247)
