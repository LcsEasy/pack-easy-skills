# CADEIA 4 · AUDITAR — o que já existe

> Revisar, auditar ou consertar algo pronto: código, sistema, fluxo, processo.
> Diagnóstico honesto, severidade clara, plano de correção priorizado.

**Quando entrar:** code review, antes de merge, "isso está saudável?",
investigar bug, auditar segurança/performance, herdar projeto desconhecido.

**Carregar:** `references/severidade.md`.

---

## Pipeline

```
recon → engineer → (debug se houver bug) → qa → relatório priorizado
```

### 1. Recon — mapear antes de tocar
Entenda o que existe antes de julgar: estrutura, dependências, boundaries,
fluxos principais. Nunca modifique um codebase que você ainda não mapeou.

### 2. Engineer — auditoria completa
Passe por todas as camadas, cada finding com severidade:
- **Arquitetura:** responsabilidades separadas? acoplamento desnecessário?
- **Segurança:** OWASP Top 10 — injection, auth bypass, secrets, input não
  validado, trust boundaries, rate limiting.
- **Performance:** N+1, indexes ausentes, re-renders, bundle, cache, race conditions.
- **Resiliência:** error handling, failure modes, integridade de dados.
- **Qualidade:** cobertura de testes, naming, saúde/CVEs das dependências.

### 3. Debug — só se houver bug/falha
Para cada bug: investigação sistemática, **root cause primeiro** (não trate
sintoma). Reproduza → isole → hipótese → teste → corrige → teste de regressão.

### 4. QA — cobertura e gaps
Mapeie o que existe de teste e o que falta. Aponte os gaps críticos: fluxos
sem cobertura, edge cases não testados, mobile, estados de erro.

### 5. Relatório priorizado
Liste findings por severidade, cada um com **fix concreto** (nunca "considerar
melhorar"). Ordem de ação: críticos primeiro.

---

## Regras

- Todo finding tem severidade e fix concreto.
- **Nunca aprove** com `◆ CRÍTICO` em aberto.
- Segurança auditada em todas as camadas — nunca "parece ok".
- CVE conhecido em dependência = `◇ ALTO` por padrão.
- "Funciona no meu computador" não é auditoria.

---

## Saída esperada

```
ALVO: <o que foi auditado>
Findings: ◆ 1 crítico · ◇ 2 altos · △ 3 médios · ░ 1 baixo

◆ CRÍTICO — <título>
  Onde: arquivo:linha (ou etapa do processo)
  Risco: <impacto>
  Fix: <ação concreta>

[... demais findings por severidade ...]

VEREDITO: bloqueado (resolver críticos) | aprovado com ressalvas | aprovado
PLANO: 1) <crítico>  2) <alto>  3) ...
```
