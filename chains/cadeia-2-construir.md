# CADEIA 2 · CONSTRUIR — da ideia ao deploy

> O pipeline completo de construção world-class. Cada etapa tem um gate.
> Nada avança com `◆ CRÍTICO` em aberto.

**Pré-requisito:** a ideia passou na **Cadeia 1 · DECIDIR** com veredito
`Construir agora`. Se não passou, volte para a Cadeia 1 primeiro.

**Carregar:** `references/marca-easymarket.md` (se houver UI/copy) +
`references/severidade.md`.

---

## Pipeline

```
brainstorm → plano → 🚦 → TDD → engineer → 🚦 → qa → 🚦 → design → 🚦 → verificação → entrega
```

### 1. Brainstorm — entender antes de construir
Explore intenção e requisitos reais. Saída: problema claro, escopo, restrições,
critérios de sucesso. **Não pule** — construir a coisa errada certo é desperdício.

### 2. Plano — desenhar antes de codar
Quebre em fases pequenas e verificáveis. Para projeto novo, defina stack
(cada escolha justificada), estrutura e tooling (lint, typecheck, CI, env).
Decisões arquiteturais relevantes viram ADR.

### 3. 🚦 GATE — Plano aprovado?
- [ ] Escopo bate com o que foi decidido na Cadeia 1?
- [ ] Fases pequenas e testáveis?
- [ ] Riscos e dependências mapeados?
- [ ] Secrets fora do código desde o dia 1?

Falhou → volte à etapa 2. Passou → siga.

### 4. TDD — teste antes do código
Red → Green → Refactor. Escreva o teste que falha, faça passar com o mínimo,
refatore. **Sem teste antes, sem implementação.** TypeScript strict, sem `any`
sem justificativa.

### 5. Engineer — auditoria de engenharia
Audite: arquitetura (acoplamento, boundaries), segurança (injection, auth
bypass, secrets, validação server-side, rate limiting), performance (N+1,
indexes, re-renders, bundle, cache, race conditions), resiliência (error
handling, failure modes), qualidade (cobertura, naming, deps/CVEs).

### 6. 🚦 GATE — Saúde do código
- [ ] Zero findings `◆ CRÍTICO` em aberto.
- [ ] Auth verificada em cada request protegido?
- [ ] Todo input validado server-side?
- [ ] Sem secret em código?

Falhou → corrija e re-audite. CVE conhecido = `◇ ALTO` por padrão.

### 7. QA — garantia de qualidade
Unitários (lógica isolada), integração (endpoints, fluxos de dados), e2e
(fluxos críticos ponta a ponta), edge cases (vazio, limites, concorrência,
falha de rede), mobile + acessibilidade (viewport, contraste, teclado, focus),
estados de erro (o que o usuário vê quando falha — é útil?).

### 8. 🚦 GATE — Estabilidade
- [ ] Fluxos críticos `✓` (caminho feliz **e** de falha)?
- [ ] Mobile testado (não é opcional)?
- [ ] Nenhum `✗` em fluxo crítico?

### 9. Design — conformidade de marca (só se houver UI)
**Carregue `references/marca-easymarket.md`.** Valide: paleta restrita,
Big Shoulders Display (títulos) + Axiforma (corpo), logo correto pro fundo,
respiro do logo, hierarquia, dark mode (`#0A0203`), estados loading/erro/vazio,
"premium e não genérico". Recomende com valores concretos (hex, px, peso).

### 10. 🚦 GATE — Na marca?
- [ ] Responde SIM ao checklist visual de `marca-easymarket.md`?
- [ ] Só poderia ser da Easy Market (não parece template)?

### 11. Verificação final → entrega
**Rode os comandos de verificação e confirme a saída antes de afirmar "pronto".**
Evidência antes de afirmação. Testes passando, build ok, lint limpo.
Só então: entregar / abrir PR / decidir merge.

---

## Saída esperada

```
FEATURE: <nome>
Plano: ✓  ·  TDD: ✓  ·  Engineer: ✓ (0 críticos)  ·  QA: ✓  ·  Design: ✓
Verificação: testes ✓ · build ✓ · lint ✓
STATUS: pronto para entrega
```

Honest culture: se algo falhou ou foi pulado, **diga** — com a saída real.
