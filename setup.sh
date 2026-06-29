#!/usr/bin/env bash
# PACK EASY SKILLS - instalador Mac/Linux
# Copia este pack para a pasta global de skills do Claude Code.
set -euo pipefail

src="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dest="$HOME/.claude/skills/pack-easy-skills"

echo ""
echo "=== PACK EASY SKILLS - instalacao ==="
echo "Origem : $src"
echo "Destino: $dest"
echo ""

if [ "$src" = "$dest" ]; then
  echo "O pack ja esta instalado no destino global. Nada a fazer."
  exit 0
fi

mkdir -p "$(dirname "$dest")"

if [ -d "$dest" ]; then
  echo "Ja existe uma versao instalada. Substituindo..."
  rm -rf "$dest"
fi

cp -Rf "$src" "$dest"

# registra a statusline Easy Market no rodapé (idempotente, com backup)
if command -v node >/dev/null 2>&1; then
  node "$dest/install-statusline.mjs" || echo "Aviso: nao foi possivel registrar a statusline agora."
else
  echo "Aviso: Node nao encontrado — statusline nao registrada. Instale o Node e rode:"
  echo "  node \"$dest/install-statusline.mjs\""
fi

echo ""
echo "Instalado com sucesso."
echo "Reinicie o Claude Code e digite: /pack-easy-skills"
echo ""
