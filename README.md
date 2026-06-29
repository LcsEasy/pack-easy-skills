# PACK EASY SKILLS

> O kit oficial de trabalho world-class da Easy Market — para todas as gestões.
> Quatro cadeias guiadas que transformam o jeito Easy Market de trabalhar em
> passos claros com pontos de checagem. **honest culture.**

---

## O que é

Um pacote **autossuficiente** de skill para o Claude Code. Você descreve o que
precisa e o pack roteia para a cadeia certa, conduzindo etapa por etapa com
**gates de qualidade** entre elas. Não depende de nada externo — tudo (inclusive
a marca) está dentro desta pasta.

Serve para qualquer gestão: produto, marca, engenharia, operações, liderança.

---

## As 4 Cadeias

| Cadeia | Para quê | Quando usar |
|--------|----------|-------------|
| **1 · DECIDIR** | Vale a pena fazer agora? | Nova ideia, priorização, "deveria fazer isso?" |
| **2 · CONSTRUIR** | Da ideia ao deploy | Feature, produto, módulo novo |
| **3 · COMUNICAR** | Qualquer peça de marca | Post, anúncio, copy, apresentação, UI |
| **4 · AUDITAR** | O que já existe | Revisão, code review, consertar, auditar |

As cadeias se encadeiam: a **1 alimenta a 2**. A **3** e a **4** rodam sozinhas.
Cada gate trava se houver algo `◆ CRÍTICO` em aberto.

---

## Como usar

No Claude Code, simplesmente descreva a tarefa. Exemplos:

- *"Quero lançar um programa de indicação de licenciados"* → entra na **Cadeia 1**.
- *"Vamos construir a tela de checkout do app"* → **Cadeia 2**.
- *"Preciso de um anúncio para Instagram da nova unidade"* → **Cadeia 3**.
- *"Revisa esse fluxo de cadastro antes do deploy"* → **Cadeia 4**.

Ou chame direto: `/pack-easy-skills` (também responde a "easy", "pack easy").

---

## Statusline (rodapé)

O pack instala um **rodapé Easy Market** no Claude Code que mostra o contexto do
trabalho o tempo todo:

```
● EASY · CONSTRUIR · checkout-app · Opus · honest culture
```

- **● EASY** — marca (verde teal `#00A582`).
- **CADEIA** — a cadeia ativa (DECIDIR / CONSTRUIR / COMUNICAR / AUDITAR), gravada
  automaticamente quando você entra numa cadeia.
- **pasta** · **modelo** — diretório atual e modelo em uso.
- **honest culture** — assinatura da marca (laranja `#EF6528`).

É **autossuficiente** (`statusline.mjs`, sem dependências externas) e se registra
sozinho na instalação — de forma **idempotente e com backup** do seu
`~/.claude/settings.json`. Para registrar manualmente:

```bash
node "<caminho>/pack-easy-skills/install-statusline.mjs"
```

Requer apenas o **Node.js** instalado. A statusline anterior (se houver) fica
salva no backup `settings.json.bak-<data>`.

---

## Instalação (para outras gestões)

A pasta é autossuficiente. Basta copiá-la para a pasta de skills do Claude Code.

### Windows (PowerShell)
```powershell
# de dentro da pasta pack-easy-skills:
./setup.ps1
```

### Mac / Linux
```bash
# de dentro da pasta pack-easy-skills:
chmod +x setup.sh && ./setup.sh
```

### Manual (qualquer sistema)
Copie a pasta inteira `pack-easy-skills` para:
- **Global (todas as sessões):** `~/.claude/skills/pack-easy-skills`
  - Windows: `C:\Users\<voce>\.claude\skills\pack-easy-skills`
- **Por projeto:** `<projeto>/.claude/skills/pack-easy-skills`

Reinicie o Claude Code. Pronto — digite `/pack-easy-skills` ou descreva a tarefa.

### Claude.ai (web)
Cole o conteúdo de `SKILL.md` como uma skill do projeto e os arquivos de
`references/` como contexto. As cadeias em `chains/` viram anexos de referência.

---

## Estrutura

```
pack-easy-skills/
├── SKILL.md                       ← Entry point / roteador das cadeias
├── README.md                      ← Este arquivo
├── statusline.mjs                 ← Rodapé Easy Market (autossuficiente)
├── install-statusline.mjs         ← Registra o rodapé no settings.json (idempotente)
├── setup.ps1                      ← Instalador Windows
├── setup.sh                       ← Instalador Mac/Linux
├── chains/
│   ├── cadeia-1-decidir.md        ← Vale a pena? (5 testes + veredito)
│   ├── cadeia-2-construir.md      ← Ideia → deploy (TDD, engenharia, QA, design)
│   ├── cadeia-3-comunicar.md      ← Peça de marca (voz + visual + gate de marca)
│   └── cadeia-4-auditar.md        ← Auditoria (recon, engenharia, debug, QA)
└── references/
    ├── marca-easymarket.md        ← Marca: cores, tipografia, logo, voz, checklist
    ├── valores-easymarket.md      ← Missão, visão, 10 valores, público-alvo
    └── severidade.md              ← Símbolos de severidade + regra dos gates
```

---

## Filosofia

Pensar antes de fazer. Fazer com precisão. Validar sem piedade. Sempre na marca.
O código (ou a peça, ou a decisão) é o subproduto — o padrão é a mente que decide.

*honesty is the new hype.*

---

Identidade Easy Market © Easy Market — todos os direitos reservados.
