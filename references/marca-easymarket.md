# Referência: Identidade de Marca — Easy Market

> Fonte da verdade de marca. Carregue SEMPRE em qualquer peça visual, copy, UI
> ou comunicação (Cadeias 2 e 3). Marca é lei — sem exceções sem aprovação.

---

## Essência

- **Tagline:** honest culture
- **Filosofia:** "Easy" não é só um nome — é a filosofia. *Honesty is the new hype.*
- **Espírito:** dinâmico, inquieto, voltado para o futuro.

---

## Paleta de Cores

| Papel | Nome | Hex | RGB |
|-------|------|-----|-----|
| Principal | Verde Principal | `#566951` | 84,106,82 |
| Secundária | Verde Teal | `#00A582` | 0,165,130 |
| Contraste | Laranja | `#EF6528` | 240,100,40 |
| Neutro | Preto | `#0A0203` | 10,2,3 |
| Neutro | Branco | `#FFFFFF` | 255,255,255 |

Tints: cada cor pode ser usada em 80/60/40/20% de opacidade para criar
hierarquia **sem sair da paleta**. Nenhuma cor fora desta lista sem aprovação.

```css
:root {
  --color-primary:    #566951; /* identidade, fundos */
  --color-secondary:  #00A582; /* destaques, CTAs */
  --color-contrast:   #EF6528; /* contraste, alertas */
  --color-black:      #0A0203; /* texto, dark mode */
  --color-white:      #FFFFFF;
  --gradient-brand:   linear-gradient(135deg, #3d5040 0%, #566951 50%, #6b8065 100%);
}
```

```js
// tailwind.config.js
colors: { brand: {
  primary: '#566951', secondary: '#00A582', contrast: '#EF6528',
  black: '#0A0203', white: '#FFFFFF',
}}
```

---

## Tipografia

**Apenas duas famílias. Nenhuma outra.**

- **Big Shoulders Display** → títulos, headings, letreiros, grafismos.
  Google Fonts (grátis). Pesos: 300/400/500/600/800/900.
- **Axiforma** → corpo, parágrafos, labels, botões, institucional.
  Licenciada (arquivo local). Fallback aproximado: `DM Sans` / `Plus Jakarta Sans`.

### Hierarquia
```
H1  Big Shoulders Display, Black/ExtraBold   → 36px+
H2  Big Shoulders Display, SemiBold          → 28px
H3  Big Shoulders Display, Medium            → 20px
Parágrafo destaque  Axiforma SemiBold        → 36px
Parágrafo padrão    Axiforma Book/Medium     → 28px
Parágrafo pequeno   Axiforma Light/Book      → 20px
```

```css
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@300;400;500;600;800;900&display=swap');
@font-face { font-family:'Axiforma'; src:url('/fonts/Axiforma-Book.woff2') format('woff2'); font-weight:400; }
```

---

## Logo e Símbolo

Wordmark "easy market" (lowercase, arredondado) + ícone casa-balão de fala
(acolhimento, praticidade, conforto).

**Versões:** padrão horizontal · vertical · secundária (teal) · monocromática
preta (fundo claro) · monocromática branca (fundo escuro) · negativa (blob) ·
alternativa (só "easy" + ícone, p/ favicon/avatar) · sem slogan (tamanhos pequenos).

**Grid:** horizontal = 11,20X · vertical = 4,75X · **respiro mínimo = X em todos
os lados** (X = altura da letra minúscula) · ícone = 2,5X.

**Regra:** sempre a versão correta para o fundo; nunca comprima o respiro.

---

## Tom de Voz

**Moderna, acolhedora, confiável e eficiente.**

| Característica | Exemplo |
|---------------|---------|
| Clara e objetiva | "Minimercado 24h, sem atendentes, no seu condomínio." |
| Acolhedora | "Liberdade para empreender. Conforto para viver melhor." |
| Confiante | "850+ unidades com monitoramento 24h." |
| Tecnológica | "Gestão em tempo real pelo app." |

**Nunca:** tom técnico/impessoal · frases genéricas e vazias · sugerir
desconfiança ou risco · humor inadequado em contexto institucional · erro ortográfico.

### Letreiros oficiais
`honest culture` · `HONESTY IS THE NEW HYPE` · `BE EASY` · `honesty is the new hype`

---

## Checklist de Validação Visual (GATE da Cadeia 3 / etapa de design da Cadeia 2)

Toda peça deve responder **SIM** a todas:

- [ ] Usa exclusivamente as cores da paleta?
- [ ] Tipografia é Axiforma (corpo) + Big Shoulders Display (títulos)?
- [ ] Logo na versão correta para o fundo?
- [ ] Respiro do logo (X em todos os lados) respeitado?
- [ ] Tom de voz claro, acolhedor e confiável?
- [ ] Transmite premium, não genérico?
- [ ] Hierarquia visual clara (headline → subtítulo → corpo)?
- [ ] Letreiros/grafismos usados de forma consistente?
- [ ] Versão mobile considerada?
- [ ] Zero erro ortográfico?
