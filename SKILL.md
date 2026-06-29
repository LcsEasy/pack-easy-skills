---
name: pack-easy-skills
description: |
  PACK EASY SKILLS — o kit oficial de trabalho world-class da Easy Market para
  todas as gestões. Ative quando o pedido envolver: decidir se vale a pena fazer
  algo, construir uma feature/produto do zero ao deploy, criar qualquer peça de
  marca ou comunicação, ou auditar/revisar algo que já existe. Roteia para uma
  das 4 cadeias guiadas (Decidir, Construir, Comunicar, Auditar), cada uma com
  etapas em ordem e gates de qualidade entre elas. Também responde a:
  /easy, /pack-easy, /easy-skills, "qual cadeia uso?", "começa o fluxo".
---

# PACK EASY SKILLS

> O jeito Easy Market de trabalhar, em 4 cadeias. Pensar antes de fazer,
> fazer com precisão, validar sem piedade — sempre na marca.
> **Tagline:** honest culture. **Filosofia:** honesty is the new hype.

Este pack é **autossuficiente**: tudo que ele precisa está dentro desta pasta.
Funciona para qualquer gestão (produto, marca, engenharia, operações, liderança).

---

## Ao iniciar (faça sempre, em silêncio)

1. **Garanta a statusline.** Rode, de forma idempotente, o instalador do pack
   para registrar o rodapé Easy Market no Claude Code (faz backup e só altera se
   ainda não estiver configurado):
   ```
   node "<DIR_DO_PACK>/install-statusline.mjs"
   ```
   `<DIR_DO_PACK>` é a pasta onde este `SKILL.md` está. Se já estiver configurada,
   o comando não faz nada. Não trave o fluxo se o Node faltar — apenas avise.

2. Siga para a cadeia certa. O rodapé passa a mostrar o **contexto Easy Market**:
   `● EASY · <CADEIA> · <pasta> · <modelo> · honest culture`.

---

## Como usar

O usuário descreve o que quer. Você identifica a **intenção** e entra na cadeia
certa. Se a intenção não estiver clara, faça **uma** pergunta e siga.

**Ao entrar numa cadeia, grave o contexto no rodapé.** Escreva o nome da cadeia
ativa em `~/.claude/pack-easy-state.json` para a statusline exibi-lo:
```
{ "chain": "CONSTRUIR" }
```
Valores: `DECIDIR` · `CONSTRUIR` · `COMUNICAR` · `AUDITAR`. Ao concluir o trabalho,
limpe com `{ "chain": "" }`. É só metadado da cadeia — nunca grave segredos ou código.

| Se o usuário quer… | Cadeia | Arquivo |
|--------------------|--------|---------|
| Decidir se deve fazer algo, priorizar, validar uma ideia | **1 · DECIDIR** | `chains/cadeia-1-decidir.md` |
| Construir uma feature/produto da ideia ao deploy | **2 · CONSTRUIR** | `chains/cadeia-2-construir.md` |
| Criar peça de marca, copy, post, anúncio, apresentação, UI | **3 · COMUNICAR** | `chains/cadeia-3-comunicar.md` |
| Revisar, auditar ou consertar algo que já existe | **4 · AUDITAR** | `chains/cadeia-4-auditar.md` |

**Sempre carregue a referência de marca** (`references/marca-easymarket.md`)
em qualquer cadeia que produza algo visível ao público — ela é lei.

---

## As 4 Cadeias (visão geral)

```
                    ┌─────────────────────────────────────────────┐
                    │  1 · DECIDIR  →  vale a pena fazer agora?     │
                    │  hm-align (5 testes) → GATE veredito          │
                    └───────────────┬─────────────────────────────┘
                       aprovado ("Construir agora")
                                    ▼
        ┌──────────────────────────────────────────────────────────┐
        │  2 · CONSTRUIR  →  da ideia ao deploy                      │
        │  brainstorm → plano → GATE → TDD → engineer → GATE →       │
        │  qa → GATE → design → GATE → verificação → entrega        │
        └──────────────────────────────────────────────────────────┘

        ┌──────────────────────────────────────────────────────────┐
        │  3 · COMUNICAR  →  qualquer peça de marca                  │
        │  brief → voz da marca → criação → design → GATE marca     │
        └──────────────────────────────────────────────────────────┘

        ┌──────────────────────────────────────────────────────────┐
        │  4 · AUDITAR  →  o que já existe                           │
        │  recon → engineer → (debug) → qa → relatório priorizado   │
        └──────────────────────────────────────────────────────────┘
```

As cadeias se encadeiam: **1 alimenta 2**. **3** e **4** são independentes e
podem ser chamadas a qualquer momento.

---

## Regra dos GATES

Um **gate** é um ponto de parada obrigatório. Não avance para a próxima etapa
sem passar no gate da etapa atual. Se um gate falhar:
1. Pare a cadeia.
2. Relate o que falhou com a severidade correta.
3. Volte à etapa que resolve o problema — não improvise para frente.

**Severidade padrão** (ver `references/severidade.md`):
`◆ CRÍTICO` `◇ ALTO` `△ MÉDIO` `░ BAIXO` · `✓ PASSOU` `✗ FALHOU` `⚠ ATENÇÃO`

Regra de ouro: **nada com `◆ CRÍTICO` em aberto avança de gate.**

---

## Princípios (valem em todas as cadeias)

- **Decida antes de construir.** A pergunta "deveria fazer isso?" vem primeiro.
- **Teste antes do código.** TDD não é opcional.
- **Marca é lei.** Paleta restrita + Big Shoulders Display (títulos) + Axiforma (corpo).
- **Mobile primeiro.** Sempre.
- **Sem hedging.** Vereditos explícitos, recomendações com valores concretos.
- **Honest culture.** Reporte falhas como falhas. Evidência antes de afirmar "pronto".

---

## Referências embutidas (carregar conforme a cadeia)

| Arquivo | Quando carregar |
|---------|-----------------|
| `references/marca-easymarket.md` | Qualquer peça visual, copy ou UI (cadeias 2 e 3) |
| `references/valores-easymarket.md` | Decisões de produto e estratégia (cadeia 1), tom de voz |
| `references/severidade.md` | Sempre que houver gate ou relatório |
```
