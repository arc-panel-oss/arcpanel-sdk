#!/bin/bash
# Create isolated E35 accounts and credentials on arcpanel-test only.
set -euo pipefail
[[ ${WSL_DISTRO_NAME:-} == arcpanel-test && $(id -u) == 0 ]] || { echo 'Run as root in arcpanel-test.' >&2; exit 1; }
umask 077
cd "$(dirname "${BASH_SOURCE[0]}")"
[[ ! -f .state.json ]] || { echo 'An E35 run already exists; run teardown first.' >&2; exit 1; }
panel=/usr/local/arcpanel
bin=$panel/bin
prefix="arcsdk$RANDOM"
admin="${prefix}adm"; reseller_a="${prefix}ra"; reseller_b="${prefix}rb"
customer_a="${prefix}ca"; customer_b="${prefix}cb"
reseller_package="${prefix}-reseller"; basic_package="${prefix}-basic"
# Preserve the exact settings from the config without reading credentials.
old_api=$(sed -n "s/^API_SYSTEM='\(.*\)'$/\1/p" "$panel/conf/arcpanel.conf")
old_ips=$(sed -n "s/^API_ALLOWED_IP='\(.*\)'$/\1/p" "$panel/conf/arcpanel.conf")
jq -n --arg prefix "$prefix" --arg api "$old_api" --arg ips "$old_ips" \
  '{prefix:$prefix, api:$api, ips:$ips}' > .state.json
trap 'bash ./teardown.sh >/dev/null 2>&1' ERR
printf '127.0.0.1 panel.arcpanel.test # sdk-e35-%s\n' "$prefix" >> /etc/hosts
"$bin/v-change-sys-config-value" API_SYSTEM 2 >/dev/null
"$bin/v-change-sys-config-value" API_ALLOWED_IP allow-all >/dev/null
runuser -u arcpanelweb -- "$panel/php/bin/php" "$panel/web-app/artisan" cache:clear >/dev/null
package_file=$(mktemp)
cp "$panel/data/packages/default.pkg" "$package_file"
"$bin/v-add-user-package" "$package_file" "$reseller_package" >/dev/null
"$bin/v-add-user-package" "$package_file" "$basic_package" >/dev/null
rm -f "$package_file"
"$bin/v-change-package-tenancy" "$reseller_package" USERS 10 >/dev/null
"$bin/v-change-package-tenancy" "$reseller_package" RESELLER_PACKAGES '*' >/dev/null
"$bin/v-change-package-tenancy" "$basic_package" RESELLER_VISIBLE yes >/dev/null
password="$(openssl rand -hex 16)Aa1"
for user in "$admin" "$reseller_a" "$reseller_b" "$customer_a" "$customer_b"; do
  package="$basic_package"
  [[ $user != "$reseller_a" && $user != "$reseller_b" ]] || package="$reseller_package"
  "$bin/v-add-user" "$user" "$password" "$user@example.invalid" "$package" 'SDK E2E' >/dev/null
done
"$bin/v-change-user-role" "$admin" admin >/dev/null
"$bin/v-change-user-role" "$reseller_a" reseller >/dev/null
"$bin/v-change-user-role" "$reseller_b" reseller >/dev/null
"$bin/v-change-user-owner" "$customer_a" "$reseller_a" >/dev/null
"$bin/v-change-user-owner" "$customer_b" "$reseller_b" >/dev/null
# The installed test certificate's SAN is panel.arcpanel.test, not localhost.
printf 'ARCPANEL_E2E_ENDPOINT=https://panel.arcpanel.test:8083\nARCPANEL_E2E_PREFIX=%s\n' "$prefix" > .env.e2e
for pair in "ADMIN:$admin" "RESELLER_A:$reseller_a" "RESELLER_B:$reseller_b"; do
  label=${pair%%:*}; user=${pair#*:}
  key=$("$bin/v-add-access-key" "$user" v2-write sdk-e35 json)
  printf 'ARCPANEL_E2E_%s_ACCESS_KEY_ID=%s\n' "$label" "$(jq -r .ACCESS_KEY_ID <<< "$key")" >> .env.e2e
  printf 'ARCPANEL_E2E_%s_SECRET_KEY=%s\n' "$label" "$(jq -r .SECRET_ACCESS_KEY <<< "$key")" >> .env.e2e
done
cp "$panel/ssl/certificate.crt" panel-ca.pem
trap - ERR
echo 'E35 throw-away accounts ready; credentials saved privately.'
