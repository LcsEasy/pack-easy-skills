#!/usr/bin/env node
// PACK EASY SKILLS — statusline autossuficiente (Easy Market)
// Lê o JSON de status do Claude Code via stdin e imprime UMA linha de contexto
// no rodapé. Sem dependências externas. Nunca quebra: qualquer erro vira fallback.
//
// honest culture — mostra contexto para desenvolver o time, não para vigiar.

import { homedir } from 'node:os';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// ── cores da marca (ANSI truecolor; degradam para texto puro se o term não suportar)
const paint = (r, g, b, s) => `\x1b[38;2;${r};${g};${b}m${s}\x1b[0m`;
const teal = (s) => paint(0, 165, 130, s); // --color-secondary  #00A582
const orange = (s) => paint(239, 101, 40, s); // --color-contrast   #EF6528
const green = (s) => paint(86, 105, 81, s); // --color-primary    #566951
const dim = (s) => `\x1b[2m${s}\x1b[0m`;

const SEP = dim(' · ');

// ── lê o estado da cadeia ativa (gravado pela skill ao entrar numa cadeia)
function activeChain() {
  try {
    const p = join(homedir(), '.claude', 'pack-easy-state.json');
    const st = JSON.parse(readFileSync(p, 'utf8'));
    return typeof st?.chain === 'string' ? st.chain : '';
  } catch {
    return '';
  }
}

function basename(p) {
  if (!p) return '';
  return p.replace(/[\\/]+$/, '').split(/[\\/]/).pop() || p;
}

function render(data) {
  const dir = basename(data?.workspace?.current_dir || data?.cwd || '');
  const model = data?.model?.display_name || '';
  const chain = activeChain();

  const parts = [
    teal('● EASY'),
    chain && green(chain.toUpperCase()),
    dir && dir,
    model && dim(model),
    orange('honest culture'),
  ].filter(Boolean);

  return parts.join(SEP);
}

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let data = {};
  try {
    data = JSON.parse(raw || '{}');
  } catch {
    data = {};
  }
  try {
    process.stdout.write(render(data));
  } catch {
    process.stdout.write(teal('● EASY') + SEP + orange('honest culture'));
  }
});
