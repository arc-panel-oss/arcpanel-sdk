#!/bin/bash
# Sync this SDK checkout to its isolated WSL test directory with Linux modes/LF.
set -euo pipefail
[[ ${WSL_DISTRO_NAME:-} == arcpanel-test && $(id -u) == 0 ]] || { echo 'Run as root in arcpanel-test.' >&2; exit 1; }
src=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
dest=/root/arcpanel-sdk-e35
[[ $(realpath -m "$dest") == /root/arcpanel-sdk-e35 ]] || exit 1
mkdir -p "$dest"
rsync -rlt --no-owner --no-group --chmod=D700,F600 \
  --exclude '.git/' --exclude 'node_modules/' --exclude 'dist/' --exclude 'temp/' \
  --exclude '.env*' --exclude '.state*' --exclude 'panel-ca.pem' --exclude 'temp-*.txt' \
  "$src/" "$dest/"
find "$dest" -path "$dest/node_modules" -prune -o -type f -print0 | while IFS= read -r -d '' file; do
  if grep -qI $'\r' "$file"; then sed -i 's/\r$//' "$file"; fi
done
chmod 700 "$dest"/test/dev-sync.sh "$dest"/test/e2e/*.sh
echo 'SDK synced to /root/arcpanel-sdk-e35 with Linux modes and LF.'
