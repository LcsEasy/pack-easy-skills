# Referência: Severidade e Gates — padrão do PACK EASY SKILLS

> Linguagem comum de severidade para todas as cadeias e gestões.
> Quem lê um relatório Easy Market entende a urgência em um segundo.

---

## Indicadores de severidade (findings)

| Símbolo | Nível | Significado | Ação |
|---------|-------|-------------|------|
| `◆` | **CRÍTICO** | Bloqueante. Risco de segurança, perda de dados, ou quebra de fluxo crítico. | Corrigir **antes** de avançar. Trava o gate. |
| `◇` | **ALTO** | Sério. Vai doer em produção ou logo. CVE conhecido entra aqui. | Corrigir antes de entregar. |
| `△` | **MÉDIO** | Importante, mas não bloqueia. | Agendar correção. |
| `░` | **BAIXO** | Melhoria/polimento. | Backlog. |

## Indicadores de status (validação)

| Símbolo | Significado |
|---------|-------------|
| `✓` | PASSOU |
| `✗` | FALHOU |
| `⚠` | ATENÇÃO — passou com ressalva |

---

## A regra de ouro dos gates

> **Nada com `◆ CRÍTICO` em aberto avança de gate.**

Um gate é um ponto de parada obrigatório entre duas etapas de uma cadeia.
Quando um gate falha:

1. **Pare** a cadeia ali.
2. **Relate** o que falhou, com símbolo de severidade e fix concreto.
3. **Volte** à etapa que resolve — não improvise para frente.

Não existe "depois eu arrumo" para `◆`. Honest culture: o gate existe
justamente para a pressa não atropelar a qualidade.

---

## Como escrever um finding

Sempre com fix concreto. Nunca "considerar melhorar".

```
◆ CRÍTICO — Input do formulário de cadastro não é validado no servidor
  Onde: api/leads/route.ts:42
  Risco: injeção e dados corrompidos no banco de licenciados.
  Fix: validar com schema (zod) server-side antes de persistir; rejeitar 400.
```
