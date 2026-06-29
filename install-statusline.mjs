#!/usr/bin/env node
// PACK EASY SKILLS — registra a statusline do pack no Claude Code.
// Idempotente: aponta o statusLine do ~/.claude/settings.json para o
// statusline.mjs deste pack. Faz backup do settings.json antes de mexer.
//
// Uso:  node install-statusline.mjs
// Saída: imprime o que fez (instalado / já configurado / backup criado).

import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';

const here = dirname(fileURLToPath(import.meta.url));
// caminho do renderer, normalizado para barras "/" (válido no Node em qualquer SO)
const statuslinePath = join(here, 'statusline.mjs').replace(/\\/g, '/');
const command = `node "${statuslinePath}"`;

const claudeDir = join(homedir(), '.claude');
const settingsPath = join(claudeDir, 'settings.json');

const desired = { type: 'command', command, padding: 1 };

function readSettings() {
  if (!existsSync(settingsPath)) return {};
  try {
    return JSON.parse(readFileSync(settingsPath, 'utf8')) || {};
  } catch (e) {
    console.error(`settings.json ilegível (${e.message}). Abortando para não sobrescrever.`);
    process.exit(1);
  }
}

function timestamp() {
  // YYYYMMDD-HHmmss
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return (
    `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}` +
    `-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`
  );
}

const settings = readSettings();
const current = settings.statusLine;

if (current && current.type === 'command' && current.command === command) {
  console.log('Statusline Easy já configurada. Nada a fazer.');
  process.exit(0);
}

if (!existsSync(claudeDir)) mkdirSync(claudeDir, { recursive: true });

// backup do settings.json atual (se existir) antes de alterar
if (existsSync(settingsPath)) {
  const bak = `${settingsPath}.bak-${timestamp()}`;
  copyFileSync(settingsPath, bak);
  console.log(`Backup criado: ${bak}`);
  if (current) {
    console.log(`statusLine anterior preservada no backup: ${JSON.stringify(current)}`);
  }
}

settings.statusLine = desired;
writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + '\n');
console.log(`Statusline Easy instalada → ${command}`);
console.log('Reinicie o Claude Code para o rodapé recarregar.');
