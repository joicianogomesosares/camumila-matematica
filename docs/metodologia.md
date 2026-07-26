# Metodologia da Camumila — Ciência da Computação

> **Documento de METODOLOGIA (processo), não de arquitetura.** Onde aparece uma escolha
> de stack, ela aparece apenas para enquadrar uma decisão. Este documento consolida 8
> perspectivas especialistas (ontologia, modelo do NUC, ingestão, validação/governança,
> grafo, pedagogia, diagnóstico, descoberta) + uma síntese integradora + uma **crítica
> adversarial de viabilidade**. A crítica é parte essencial: ela reancora a ambição no
> cenário real de **uma pessoa alimentando diariamente + agentes**.

---

## 0. Como ler este documento — a tensão central

Existem duas verdades que precisam conviver:

- **A visão (estado-final):** um "Sistema Operacional Universal de Aprendizagem" que mapeia
  todo o conhecimento de CC em um grafo de NUCs, com agentes autônomos varrendo a internet.
- **A realidade (ponto de partida):** você é uma pessoa. A união das 8 metodologias é o plano
  de uma *organização*, não de um indivíduo. Feita literalmente, ela consome meses de
  infraestrutura **antes de você escrever um único nó de conhecimento**.

**A metodologia abaixo é sequenciada para que a visão seja _conquistada_, não _assumida_.**
Profundidade e rastreabilidade primeiro; amplitude e autonomia depois — o oposto exato de
"varrer a internet". A Parte 7 ("Reality check") é onde a visão é deliberadamente podada
para o v1. Leia-a antes de decidir qualquer coisa.

---

## 1. Princípios metodológicos (a "constituição")

Toda fase, portão e métrica abaixo é consequência destes dez princípios.

1. **Conhecimento primeiro; avaliação como instrumento.** O produto é o NUC validado e o
   grafo de relações. Exercícios, provas e diagnósticos existem só para reduzir incerteza
   sobre o estado do aluno ou induzir aprendizagem (efeito de teste) — nunca como fim. O
   objeto visível é o **mapa de conhecimento**, não uma nota cumulativa.

2. **Profundidade e rastreabilidade antes de amplitude e autonomia.** Provar a máquina
   (proveniência → corroboração → verificação → auditoria) numa fatia estreita antes de
   escalar agentes. A ingestão é **destilação orientada por lacunas e por fontes canônicas
   hierarquizadas**, não coleta cega.

3. **O grafo é a fonte da verdade; árvores são apenas visões.** Classificação **facetada e
   poli-hierárquica**. Um conceito pode pertencer a várias áreas (hashing ∈ estruturas de
   dados ∧ criptografia). Nenhuma disciplina é dona única de um nó.

4. **O TIPO de conhecimento — não a disciplina — é o preditor do método de ensino.**
   Quicksort (procedural), NP-completude (conceitual/teórico) e "escrever um parser"
   (habilidade de produção) recebem receitas instrucionais distintas por design.

5. **Humano como semente, prioridade e curador; agentes propõem, humano ratifica.** O fluxo
   humano diário (A) define intenção e vira nó-âncora de alta confiança; o fluxo agêntico (B)
   escala cobertura dentro de escopo fechado. Fronteira e nós de alta centralidade **sempre**
   exigem assinatura humana.

6. **Sintetizar, nunca inventar nem copiar.** Agentes destilam afirmações atômicas com
   proveniência obrigatória e escrevem o NUC em linguagem própria. Sem fonte, não entra.
   Anti-plágio por construção (armazenar fato + procedência, não prosa alheia).

7. **CC é executável — explore isso.** O portão de qualidade mais forte e mais barato do
   domínio: código compila/roda/passa em testes; complexidades são checadas empiricamente;
   contraexemplos são executados; teoremas formalizáveis podem ir a assistentes de prova.
   Nenhuma outra área de conhecimento tem esse portão de graça.

8. **Membership em camadas, não fronteira binária.** Cada NUC é CORE / FOUNDATION (importado
   de matemática/estatística) / FRONTEIRA (interdisciplinar, com marcador e profundidade-
   limite) / FORA (stub de referência). Defesa auditável contra *scope creep*.

9. **Completo-quando-responde, com maturidade _derivada_, não atribuída.** Um NUC só é
   "completo" quando responde às ~13–18 perguntas-critério. O nível de maturidade (N0–N4) é
   **calculado** do checklist, nunca dado por gosto. (Ressalva crítica: "respondida" ≠
   "respondida corretamente" — ver Parte 7.5.)

10. **Versionar esquema separado de conteúdo.** A ontologia/taxonomia evolui independente das
    revisões de cada NUC, para que uma mudança de esquema não quebre silenciosamente milhares
    de classificações. (Ressalva: para o v1, isto é simplesmente **git** — ver Parte 7.)

---

## 2. Ciclo de vida de um NUC (candidato-bruto → publicado)

Os dois fluxos **convergem no mesmo pipeline** após a origem — é o que garante que um NUC
seja comparável venha de humano ou de agente.

```
ORIGEM ──▶ CAPTURA ──▶ FRONTEIRA ──▶ DEDUP ──▶ CLASSIFICAÇÃO ──▶ GRANULARIDADE
 (A/B)                                          (facetada)
                                   │
                                   ▼
   CLAIMS + PROVENIÊNCIA ──▶ SÍNTESE ──▶ VERIFICAÇÃO ──▶ PORTÕES ──▶ CURADORIA
                            (construir)   (automática)    (gates)    (por risco)
                                   │
                                   ▼
   PUBLICAÇÃO versionada ──▶ CAMADA PEDAGÓGICA ──▶ INTEGRAÇÃO AO GRAFO
                                   │
                                   ▼
   MONITORAMENTO/FRESCOR ──▶ EM REVISÃO ──▶ CORREÇÃO/RETRATAÇÃO (em cascata)
```

**Origem — onde entram os dois fluxos:**
- **Fluxo A (diário-humano):** você alimenta o tópico do dia. Isso (i) entra no **topo da
  fila de lacunas** (define prioridade/intenção); (ii) o NUC criado por humano vira
  **nó-âncora de alta confiança**; (iii) você atua como **curador** da fila agêntica.
- **Fluxo B (agêntico-autônomo):** disparado por lacunas do próprio grafo (vaga vazia, campo
  faltante, pré-requisito ausente, conflito). Todo candidato agêntico nasce em
  **"quarentena-agente"** — nunca escreve direto no núcleo confirmado.

**Passos:** captura/normalização → checagem de fronteira (camada) → deduplicação/resolução de
entidade → classificação facetada → decisão de granularidade (split/merge) → extração de
claims com proveniência → síntese do NUC (construir, não copiar) → verificação automática →
portões → curadoria condicionada a risco → publicação versionada → camada pedagógica derivada
→ integração ao grafo → monitoramento/frescor → correção/retratação em cascata.

**Estados:** rascunho / quarentena-agente → validado → publicado → em revisão → descontinuado.
**Maturidade derivada:** N0 Semente → N1 Publicável → N2 Ensinável → N3 Completo → N4
Canônico/Ouro (pode ser **rebaixado** se a telemetria desmentir a eficácia).

---

## 3. Portões de qualidade (consolidados)

Aplicados em sequência; a maioria bloqueia a promoção. Aplicação **baseada em risco**
(verificação pesada só onde o impacto justifica).

| # | Portão | Regra (resumo) |
|---|--------|----------------|
| G1 | Completude estrutural | Campos obrigatórios presentes; definição formal **e** simplificada distintas; ≥1 exemplo |
| G2 | Fronteira | Camada CORE/FOUNDATION/FRONTEIRA/FORA atribuída; FRONTEIRA com justificativa e profundidade-limite |
| G3 | Granularidade | Passa no checklist de "unidade atômica ensinável"; decisão split/merge documentada |
| G4 | Deduplicação | Nenhum NUC acima do limiar de similaridade sem decisão de merge; sinônimos PT/EN no nó canônico |
| G5 | Proveniência | Toda afirmação fato-verificável tem ≥1 citação resolvível; zero claims órfãs |
| G6 | Corroboração | ≥1 fonte normativa forte OU ≥2 fontes independentes (independência checada, anti-citogênese) |
| G7 | Anti-alucinação | Entailment sentença-a-sentença por verificador **independente**; nenhuma referência fabricada; abstenção obrigatória |
| G8 | Anti-plágio | Zero trecho acima do limiar de near-duplicate; citações verbatim curtas e atribuídas |
| **G9** | **Executável (CC)** | **Todo código compila/roda/passa em teste; complexidade sanity-checked; contraexemplos executados** ← o portão forte |
| G10 | Integridade do grafo | Subgrafo de pré-requisitos é DAG sem ciclos; sem órfãos; arestas resolvem; redução transitiva |
| G11 | Pedagógico | Tipo classificado, objetivos mensuráveis, ≥2 analogias, ≥1 contraexemplo, ≥1 erro frequente, ≥1 transferência, "quando NÃO usar" |
| G12 | Completude do NUC (N3) | As ~13–18 perguntas-critério respondidas e verificadas (estrutural + grafo + semântico) |
| G13 | Sign-off humano condicional | Obrigatório em: fronteira, alta centralidade, baixa confiança, conflito, novidade, amostra de auditoria |
| G14 | Metadados & auditoria | NUC-card anexado; versão endereçada por conteúdo; evento em trilha append-only |

> **Aviso da crítica:** G9 (executável) é o único portão que não é "LLM confiando em LLM".
> Todos os outros vazam o erro mais comum em CC — **citação real + afirmação levemente
> distorcida** (ex.: atribuição histórica errada). Priorize G9; trate G5–G7 como redutores de
> risco, não como garantia.

---

## 4. As fases (crawl · walk · run)

Cada fase tem **marcos concretos** e um **critério de saída** que trava o avanço.

### Fase 0 — Fundação (antes de qualquer NUC) · ~2–3 semanas
*"Congelar as réguas antes de medir."*
- Congelar a **taxonomia de nível superior**: as 17 Áreas de Conhecimento do CS2023 como
  espinha pedagógica + crosswalk inicial com os top-nodes do ACM CCS 2012.
- Escrever a **Constituição de Escopo** (Teste da Essência Computacional + camadas
  CORE/FOUNDATION/FRONTEIRA/FORA) e a **Régua de Granularidade** ("um NUC = unidade atômica
  ensinável, avaliável isoladamente").
- Fixar o **esquema do NUC em 8 camadas** com selo **P / C / O** por campo (Publicável /
  Completo / Opcional). Definir o **mínimo publicável (P)** deliberadamente leve.
- Definir **vocabulários controlados** (tipos epistêmicos; ontologia de arestas; escada de
  níveis) e **IDs + versionamento**.
- **Critério de saída:** esquema, vocabulários, boundary charter e régua existem como
  artefatos versionados; um NUC de teste passa pelo validador estrutural.

### Fase 1 — CRAWL: núcleo-ouro 100% humano, uma subárea · ~4–6 semanas
*"Provar o schema, a proveniência e o grafo à mão, sem agentes."*
- **Escopo:** Algoritmos e Estruturas de Dados fundamentais (timeless, denso em
  pré-requisitos, altamente corroborado, **executável**, poucas fontes canônicas).
- Construir **50–100 NUCs-âncora** até N3, 100% humanos, usando apenas fontes de máxima
  autoridade. Construir o **DAG de pré-requisitos** revisado = *gold standard*.
- Implementar primeiro a **"CI do grafo"** (ciclo, órfãos, dedup, forma) e os portões
  **estrutural + integridade**. Adiar a camada semântica.
- **Critério de saída:** invariantes 100% no núcleo; ~50–100 NUCs em N3 com proveniência;
  gold standard de pré-requisitos existe; esforço real por NUC medido.

### Fase 2 — WALK: agentes propõem, humano ratifica · ~6–10 semanas
*"Ligar a autonomia DENTRO da área fechada, medindo tudo contra o ouro."*
- Ligar o **fluxo agêntico gap-driven** em modo "propõe, humano ratifica". O coletor **não
  navega a internet**: recebe uma **fila de lacunas** e busca dentro de uma allowlist tierada.
- Estado **"quarentena-agente"** + pipeline completo (dedup, classificação, claims, síntese).
- Adicionar **verificação semântica** (verificador adversarial independente, entailment,
  citação resolvível, abstenção obrigatória) + **portão executável** em sandbox.
- Calibrar limiar de confiança contra o *gold set*; começar 3 receitas pedagógicas
  (procedural / conceitual / produção) + repetição espaçada (FSRS).
- **Critério de saída:** taxa de aprovação dos candidatos agênticos estável e medida; portões
  estáveis em duas subáreas; taxa de erro amostral **abaixo de um limite acordado**.

### Fase 3 — RUN: autonomia graduada, descoberta e escala · contínuo
*"Só depois que os números provam que é seguro."*
- Graduar de revisão 100% humana para **amostragem baseada em risco**. Auto-ratificação
  seletiva só para candidatos de alta confiança e fonte de topo; fronteira, depreciação,
  definição formal e nós centrais permanecem sob portão humano.
- Ligar o **Motor de Descoberta** (auditoria de cobertura + integridade + varredura de
  horizonte: arXiv cs.*, RFCs Updates/Obsoletes, PEP/TC39/JEP, CVE/NVD).
- **Política de frescor por tier de volatilidade** (fundamentos ~24–36m; frameworks ~3–6m;
  segurança ~1–3m, CVE quase tempo real).
- Expandir **área a área** (nunca as 17 de uma vez).

---

## 5. KPIs / métricas de saúde (pareadas, anti-Goodhart)

Sempre em pares (quantidade + qualidade) para evitar gaming.

**Saúde da base:** cobertura relativa por Knowledge Unit (observado vs. esperado); distribuição
de maturidade N0–N4; integridade estrutural (componentes conexos → 1 no núcleo; ciclos = 0;
órfãos); qualidade ontológica (duplicação; deriva de escopo por camada); confiabilidade (taxa
de erro por **amostragem de auditoria**); frescor (SLA por tier); mix de proveniência
(humano/agente/inferido).

**Saúde da aprendizagem:** diagnóstico multidimensional por NUC (p(domínio), fluência,
retenção D+7/D+30, transferência, calibração) — nunca escore único; eficácia pedagógica por
tipo de NUC (ganho pré/pós normalizado, retenção D+30, transferência); detecção de
auto-ilusão ("acha que sabe" = alta confiança + baixa acurácia).

> **Aviso da crítica:** quase toda métrica automatizável hoje é um **proxy gamável** — mede
> cerimônia (campos preenchidos, cobertura, DAG acíclico), não verdade. Um DAG lindamente
> acíclico de pré-requisitos *errados* continua errado. As únicas métricas honestas (retenção
> D+30, transferência) **exigem alunos reais durante meses**. Trate os proxies como sinais de
> higiene, não como prova de qualidade.

---

## 6. Laço de evolução contínua (o "sistema vivo")

Roda em cadência fixa (não a cada sinal, para evitar thrashing), com limite de trabalho em
progresso:

1. **Três lentes de detecção:** cobertura (heatmap top-down vs. CS2023/CCS) · integridade
   (órfãos, dangling, NUCs abaixo de completude — o mais barato) · horizonte (arXiv,
   proceedings, RFCs, CVE).
2. **Classificação:** novo / redundante / obsolescente (+ filtro de maturidade).
3. **Backlog priorizado único:** centralidade pedagógica (destrava quantos NUCs) + déficit de
   cobertura + **demanda real dos aprendizes** + urgência de segurança/obsolescência + custo.
4. **Ação:** construir / expandir / refrescar / depreciar / nova aresta → entra no pipeline da
   Parte 2 (mesmos portões).
5. **Realimentação (o que torna vivo):** lacunas reveladas pelo diagnóstico viram peso de
   "demanda"; NUCs que confundem no ensino disparam refresh pedagógico; contradição entre nova
   evidência e conteúdo armazenado dispara revisão **obrigatória** (nunca sobrescrita
   silenciosa).

**Migração de pesos ao amadurecer:** começar **centralidade-pesado** (construir o tronco antes
das folhas) e migrar para **demanda-pesado** quando houver uso real.

---

## 7. Reality check — o que a visão precisa PODAR para caber em 1 pessoa

Esta é a parte que muda a decisão. A síntese acima descreve o que a Camumila deveria virar
**depois** de ter equipe, financiamento e usuários — não o que uma pessoa constrói primeiro.

### 7.1 A contradição fundadora que precisa ser admitida
"Agentes varrem a internet continuamente" colide com três muros ao mesmo tempo:
- **Legal:** as fontes canônicas de CC (CLRS, Sipser, TAOCP, Dragon Book, AIMA) são copyright
  ativo de editoras litigiosas. Fazer scraping do livro para alimentar o pipeline **já é cópia
  não autorizada**, independentemente do que sai. Proveniência resolve *atribuição*, não
  *permissão*. Um único cease-and-desist mata a estratégia de corpus.
- **Alucinação:** no v1 o backstop real é humano — e o humano é você, o gargalo. "LLM checa
  LLM e você dá uma olhada por cima" acumula conteúdo **plausível e sutilmente errado** que
  nenhum portão pega. Num produto de *aprendizagem*, o aluno é justamente quem não consegue
  detectar o erro. É o pior lugar possível para essa falha.
- **Escala/custo:** um NUC completo (N3/N4) é um mini-artigo (horas à mão). Na granularidade
  defendida ("quicksort é um NUC"), CC tem milhares a dezenas de milhares de nós. A 2h/NUC,
  5.000 NUCs ≈ **5 pessoa-anos** só para a semente — e a manutenção é **superlinear** (o "raio
  de impacto" faz cada correção de nó-base cascatear nos dependentes).

**Conclusão dura:** completude é economicamente incompatível com amplitude. Você terá **ou
algumas dezenas de NUCs profundos, ou milhares de stubs rasos — nunca milhares de completos.**
Escolha essa verdade de propósito agora, em vez de descobri-la sem querer no ano 3.

### 7.2 O MVP mínimo realista
- **Menor recorte de CC:** um único cluster estável, executável e **que você já domina** —
  ordenação + estruturas básicas (array, lista ligada, tabela hash, BST) + Big-O. **~20–30
  NUCs.** Timeless (sem esteira de refresh), executável (o portão forte funciona), denso em
  pré-requisitos (testa o grafo de verdade), e escrito **do seu entendimento** (sem scraping,
  sem risco legal, sem alucinação).
- **Menor conjunto de campos do NUC** (corte as 8 dimensões para ~6 que o aluno usa):
  1. Nome + definição (formal **e** intuitiva)
  2. 1 exemplo trabalhado + 1 "quando NÃO usar"/contraexemplo
  3. Pré-requisitos (arestas)
  4. 2–3 erros frequentes
  5. 1 forma de verificar domínio (um exercício)
  6. Código que **compila, roda e passa em teste** (o portão real)
- **Definition of Done honesta:** troque "completo (18 perguntas)" por **"útil": eu, ou um
  amigo, consigo aprender este conceito corretamente por este nó e passar numa checagem?**

### 7.3 O que CORTAR do v1
- **"Varrer a internet" / agentes autônomos.** Você é o motor de ingestão; agentes te
  *assistem* (rascunham um card, sugerem um pré-requisito) com você aprovando cada linha.
- **O rótulo "Sistema Operacional Universal de Aprendizagem"** — é manifesto, não produto.
  Lance uma ferramenta de estudo de EDA/algoritmos que ensina bem.
- **A catedral de versionamento** (SemVer duplo + bitemporal + crosswalks) → use **git**.
- **PROV-O / nanopublications / SHACL / SKOS** → um JSON Schema simples + campo `fontes:[urls]`.
- **A pilha de learner model** (BKT/DKT/IRT/Elo/KST) → você tem zero alunos; no máximo
  repetição espaçada simples.
- **Motor de Descoberta, Technology Radar, link prediction** → não há o que descobrir num grafo
  de 30 nós feito à mão.
- **Governança (RACI, comitês, kappa, acceptance sampling)** → "governança" de 1 pessoa é você
  revendo seu próprio trabalho.
- **Coq/Lean** → fique só com "rode o código + teste".

### 7.4 O que MANTER (as pepitas)
- **DAG de pré-requisitos + "um conceito = um nó ensinável"** — a régua de granularidade é
  genuinamente boa.
- **O portão executável para código (G9)** — a única muralha de qualidade defensável.
- **Tipo-de-conhecimento → método-de-ensino** — mas aplicado *à mão*, como heurística de
  autoria, **não como motor**.
- **Proveniência como campo simples de citações.**
- **"Comece estreito, humano primeiro"** — os 8 especialistas convergiram nisto, e está certo.

### 7.5 A ilusão de completude a evitar
O sistema inteiro pode reportar "100% de cobertura, todos os portões verdes, maturidade
saudável" **enquanto contém conteúdo sutilmente errado**. As métricas foram desenhadas para
fazer o *construtor* se sentir pronto, não para fazer o *aprendiz* aprender. O único teste que
importa é: **um humano aprende isto corretamente?**

---

## 8. Decisões que só você pode tomar

Estas escolhas mudam concretamente o próximo passo (a arquitetura):

1. **Ambição do v1:** manter a visão "OS universal / agentes autônomos" como norte de longo
   prazo, mas construir o **MVP de 20–30 NUCs em git** primeiro? (Recomendação: sim.)
2. **Fonte de conhecimento do v1:** aceitar a postura legal segura (você escreve do seu
   entendimento + fontes de licença permissiva: RFCs, docs oficiais, OpenStax, Wikipedia
   CC-BY-SA) e **adiar o crawler agêntico**?
3. **Recorte inicial:** confirmar "Ordenação + Estruturas Básicas + Big-O" como a primeira
   subárea — ou você prefere outra que já domine a fundo?
4. **Formato do NUC:** começar com o esquema enxuto de 6 campos (Parte 7.2) e crescer sob
   demanda — ou insistir nas 8 camadas completas desde já?
5. **Papel dos agentes no v1:** "assistente que rascunha, você ratifica cada linha" — está de
   acordo?

---

### Frase-resumo

Construa a menor coisa que ensine **um** cluster de CC corretamente, **com as suas mãos, em
git, neste mês**. Se isso gerar valor, você terá *ganho o direito* de automatizar — e
automatizará a partir de evidência real, não de um diagrama de arquitetura. Se não gerar,
nenhuma catedral acima salva.
