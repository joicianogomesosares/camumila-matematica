# 🌼 Camumila · Matemática — protótipo do app (método Feynman)

App web que ensina matemática fazendo o aluno **ensinar o conceito de volta** para a **Cami** (um
vaga-lume-pupilo). Uma IA avalia a explicação livre por uma rubrica, detecta a lacuna e devolve
**dica socrática** — nunca a resposta. O nó só fecha quando a explicação passa (o **anel de
maestria** vira dourado). Este é o **MVP**: fatia _frações → equações do 1º grau_.

É a `MVP_MATEMATICA_ESPEC.md` executável.

## Rodar (não precisa de `npm install`)

Requisito: **Node.js 18+**.

```bash
cd camumila-app
node server.js
```
Abra **http://localhost:3000**.

Por padrão roda em **modo demonstração** — um avaliador heurístico (palavras-chave) que funciona
sem internet, para você testar o fluxo. Para a **avaliação com IA real (Claude)**, defina sua chave
antes de iniciar:

```bash
# Windows (PowerShell)
$env:ANTHROPIC_API_KEY="sk-ant-..."; node server.js

# macOS / Linux
ANTHROPIC_API_KEY="sk-ant-..." node server.js
```
Modelo padrão: `claude-haiku-4-5-20251001` (troque com `CAMUMILA_MODEL`). A chave fica **só no
servidor** — nunca vai ao navegador.

## Como está organizado

```
camumila-app/
├─ server.js            # Node puro: serve o front + POST /api/evaluate (Claude ou heurística)
├─ content/nodes.json   # o conteúdo: cada NÓ (rubrica, misconceptions, exemplos, Cami…)
└─ public/
   ├─ index.html
   ├─ styles.css        # design system "Calma + Rigor" (claro=papel, escuro=lousa)
   └─ app.js            # engine: mapa, detalhe do nó, o loop Feynman, estúdio, perfil
```

## O loop de uma lição

`Gancho (conflito) → Exposição → Exemplos (resolvido→lacuna→solo) → Prática (distratores =
misconceptions) → ⭐ Estúdio Feynman (você explica) → Avaliação (rubrica + IC) → maestria ou
escada de dicas socráticas → selo + desbloqueia dependentes`.

O **portão de maestria** é calculado no servidor (não confia cegamente no modelo):
`IC ≥ 75` **E** critérios-núcleo ≥ 0,6 **E** sem misconception **E** confiança ≥ 0,65.

## O contrato do avaliador (`POST /api/evaluate`)

Entrada: `{ nodeId, explanation, hintsGiven }` · Saída (JSON):
```json
{ "criterios": {"C1":0.9,"C2":0.2}, "score_global":0.63, "ic":63,
  "veredito":"lacuna", "lacuna_principal":"C2", "misconception_detectada":null,
  "trecho_ancora":"...", "confianca":0.82, "dominado":false,
  "cami_fala":"...", "dica":"pergunta socrática", "modo":"ia|demo" }
```

## Adicionar / editar conteúdo

Edite `content/nodes.json` (reinicie o servidor). Cada nó segue o esquema em
`MVP_MATEMATICA_ESPEC.md §2`. O `pre_requisitos` liga o grafo (um nó só abre quando os pais estão
dominados). O grafo-semente cobre 5 nós de frações; o conteúdo completo (34 nós) está sendo
autorado e será mesclado aqui.

## O que é (e o que NÃO é) — honestidade do MVP

- **É:** o loop Feynman inteiro, funcional, com avaliação por IA real quando há chave; extensível.
- **NÃO é:** "toda a matemática" nem "sem lacunas" além destes nós; sem voz/quadro-branco, sem
  repetição espaçada (FSRS), sem ligas — tudo cortado de propósito (ver a crítica de viabilidade).
- **A pergunta que ele existe para responder:** o juiz-LLM é confiável e a economia fecha, na
  matemática fácil? Meça antes de escalar. Progresso fica em `localStorage` (é protótipo).
