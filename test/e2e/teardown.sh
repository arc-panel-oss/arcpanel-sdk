#!/bin/bash
# Remove only the accounts/packages recorded by this isolated E35 run.
set -euo pipefail
[[ ${WSL_DISTRO_NAME:-} == arcpanel-test && $(id -u) == 0 ]] || exit 1
cd "$(dirname "${BASH_SOURCE[0]}")"
[[ -f .state.json ]] || exit 0
prefix=$(jq -r .prefix .state.json)
[[ $prefix =~ ^arcsdk[0-9]+$ ]] || { echo 'Invalid E35 state.' >&2; exit 1; }
sed -i "/# sdk-e35-$prefix$/d" /etc/hosts
panel=/usr/local/arcpanel
bin=$panel/bin
for suffix in run ca cb ra rb adm; do "$bin/v-delete-user" "$prefix$suffix" >/dev/null 2>&1 || true; done
for suffix in metric basic reseller; do
  "$bin/v-delete-user-package" "$prefix-$suffix" >/dev/null 2>&1 || true
  "$bin/v-delete-package-tenancy" "$prefix-$suffix" >/dev/null 2>&1 || true
done
"$bin/v-change-sys-config-value" API_SYSTEM "$(jq -r .api .state.json)" >/dev/null
"$bin/v-change-sys-config-value" API_ALLOWED_IP "$(jq -r .ips .state.json)" >/dev/null
runuser -u arcpanelweb -- "$panel/php/bin/php" "$panel/web-app/artisan" cache:clear >/dev/null
rm -f .env.e2e panel-ca.pem .state.json
echo 'E35 accounts removed and API settings restored.'
