#!/usr/bin/env bash
# ONLY the standard disposable hosted CI VM. Never run on personal/prod machines.
set -euo pipefail
test "${GITHUB_ACTIONS:-}" = true
test "${RUNNER_ENVIRONMENT:-}" = github-hosted
test "${GITHUB_REPOSITORY:-}" = inverstock1-sketch/thebuoyboat
test "${GITHUB_REF:-}" = refs/heads/tbb/florida-development
test -n "${RUNNER_TEMP:-}"
test "$(git rev-parse HEAD)" = "$GITHUB_SHA"
test -z "$(git status --porcelain=v1 --untracked-files=all --ignored=matching)"
root="$(pwd -P)"
nodebin="$1"
test -x "$nodebin"
# Pin official release by SHA256; install only inside a newly created scratch dir.
lab="$(mktemp -d "$RUNNER_TEMP/tbb13-supabase-XXXXXX")"
project="tbb13-${GITHUB_RUN_ID}-${GITHUB_RUN_ATTEMPT}"
export TBB13_DISPOSABLE=yes
unset SUPABASE_ACCESS_TOKEN SUPABASE_DB_PASSWORD SUPABASE_PROJECT_ID SUPABASE_URL SUPABASE_SERVICE_ROLE_KEY SUPABASE_ANON_KEY SUPABASE_SECRET_KEYS SUPABASE_PUBLISHABLE_KEYS RESEND_API_KEY EMAIL_FROM DATABASE_URL
cli="$lab/supabase"
archive="$lab/supabase.tar.gz"
started=0
cleanup() {
  rc=$?
  trap - EXIT
  echo "TBB13: integration process exit=$rc"
  if test "$started" = 1; then
    if (cd "$lab/project"; "$cli" stop --no-backup >"$lab/stop.log" 2>&1) && ! docker ps -a --format '{{.Names}}' | grep -F "$project" >/dev/null; then
      echo 'TBB13 CLEANUP PASS: isolated stack stopped'
    else
      echo 'TBB13 CLEANUP FAIL: hosted VM will be discarded; inspect stop status'; rc=1
    fi
  fi
  # Fail closed on any unexpected checkout mutation, but emit path-only
  # diagnostics so a runner housekeeping file is not mistaken for a failed API.
  if ! status="$(git -C "$root" status --porcelain=v1 --untracked-files=all --ignored=matching)"; then
    echo 'TBB13 CHECKOUT FAIL: unable to read final status'; rc=1
  elif test -n "$status"; then
    echo 'TBB13 CHECKOUT FAIL: checkout contains changes (paths only)'
    printf '%s\n' "$status"
    rc=1
  else
    echo 'TBB13 CHECKOUT PASS: clean checkout'
  fi
  rm -rf -- "$lab"
  exit "$rc"
}
trap cleanup EXIT
echo 'TBB13: obtain the pinned local-only Supabase CLI'
curl --fail --silent --show-error --location --retry 2 --max-time 120 --output "$archive" https://github.com/supabase/cli/releases/download/v2.75.0/supabase_linux_amd64.tar.gz
printf '%s  %s\n' 'e5597462f865d5ac72af0453358e37ecb0d85962ad6914a114a53de847303bde' "$archive" | sha256sum --check
tar -xzf "$archive" -C "$lab" supabase
(cd "$lab"; "$cli" --version)
test -z "$(docker ps -a --format '{{.Names}}' | grep -F "$project" || true)"
# No linked project and no user configuration. New project ID and synthetic data.
mkdir "$lab/project"
cd "$lab/project"
"$cli" init >/dev/null
python3 - "$project" <<'PY'
from pathlib import Path
import re,sys,tomllib
p=Path('supabase/config.toml')
s=p.read_text()
s,n=re.subn(r'^project_id\s*=\s*"[^"]*"',f'project_id = "{sys.argv[1]}"',s,count=1,flags=re.M)
assert n==1
cfg=tomllib.loads(s)
assert cfg['api']['port']==54321 and cfg['db']['port']==54322
assert not cfg['auth']['email']['enable_confirmations'], 'Local email confirmation must be disabled'
assert cfg['auth']['enable_signup']
# Disable gateway verification for this function, which independently checks
# every request's signed-in user just like the staged production candidate.
s+='\n[functions.notify]\nverify_jwt = false\n'
tomllib.loads(s)
p.write_text(s)
PY
mkdir -p supabase/migrations supabase/functions/notify
# Only exact tested SQL, in order; no SQL is ever sent to a remote endpoint.
i=0
for src in supabase/setup.sql supabase/messages.sql supabase/notifications.sql supabase/staged/tbb02_catalog.sql supabase/staged/tbb02_notify.sql supabase/staged/tbb02_activate.sql supabase/staged/tbb12_message_rate.sql supabase/staged/tbb13_photo_owner.sql; do
  i=$((i+1))
  printf -v name '2026010100%04d_lab.sql' "$i"
  cp "$root/$src" "supabase/migrations/$name"
done
cp "$root/supabase/functions/notify/index.ts" supabase/functions/notify/index.ts
# Local edge function env file empty by design; no external sender or paid services.
touch supabase/functions/.env
echo 'TBB13: start disposable Auth, REST, Storage, Realtime, Edge stack'
started=1
if ! "$cli" start -x studio,postgres-meta,logflare,vector,supavisor,imgproxy >"$lab/start.log" 2>&1; then
  echo 'TBB13 BLOCKED: local stack startup failed'
  grep -Ei 'fail|error|warn|health|migration|container|pull' "$lab/start.log" | grep -Eiv 'key|password|token|secret|authorization' | tail -40 || true
  exit 2
fi
# Do not print local status keys or passwords to public CI logs.
"$cli" status -o env > "$lab/status.env" 2>"$lab/status.log"
chmod 600 "$lab/status.env"
echo 'TBB13: actual service API checks'
set +e
"$nodebin" "$root/tools/tbb13-supabase.mjs" "$lab/status.env" "$lab/evidence.json"
rc=$?
set -e
echo "TBB13: Node integration exit=$rc"
if test -f "$lab/evidence.json"; then cat "$lab/evidence.json"; fi
if test "$rc" != 0; then exit "$rc"; fi
echo 'TBB18: apply retirement candidate to verified disposable stack only'
i=$((i+1))
printf -v name '2026010100%04d_lab.sql' "$i"
cp "$root/supabase/staged/tbb18_photo_retirement.sql" "supabase/migrations/$name"
# Local-only CLI command, no linked project or production connection.
if ! "$cli" migration up --local >"$lab/retirement-migration.log" 2>&1; then
  echo 'TBB18 FAIL: retirement migration in local stack'
  grep -Ei 'error|fail|syntax|denied|policy|migration' "$lab/retirement-migration.log" | grep -Eiv 'key|password|token|secret|authorization' | tail -30 || true
  exit 1
fi
echo 'TBB18: actual Storage retirement checks'
set +e
timeout --kill-after=15s 120s "$nodebin" "$root/tools/tbb18-supabase.mjs" "$lab/status.env" "$lab/retirement-evidence.json"
retire_rc=$?
set -e
if test -f "$lab/retirement-evidence.json"; then cat "$lab/retirement-evidence.json"; fi
echo "TBB18: Storage retirement integration exit=$retire_rc"
echo 'TBB17: real browser interface against this disposable local stack' 
export PATH="$(dirname "$nodebin"):$PATH"
export npm_config_cache="$lab/browser-npm-cache"
mkdir "$lab/browser"
timeout --kill-after=10s 150s npm --prefix "$lab/browser" --registry=https://registry.npmjs.org install --ignore-scripts --no-audit --no-fund --save-exact playwright-core@1.58.2 @supabase/supabase-js@2.121.0
"$nodebin" -e 'if(require(process.argv[1]).version!=="1.58.2"||require(process.argv[2]).version!=="2.121.0")process.exit(1)' "$lab/browser/node_modules/playwright-core/package.json" "$lab/browser/node_modules/@supabase/supabase-js/package.json"
sdk="$lab/browser/node_modules/@supabase/supabase-js/dist/umd/supabase.js"
test -f "$sdk"
chrome="$(command -v google-chrome || command -v google-chrome-stable || true)"
if test ! -x "$chrome"; then echo 'TBB17 BLOCKED: installed Chrome unavailable'; exit 2; fi
set +e
timeout --kill-after=15s 360s "$nodebin" "$root/tools/tbb17-live-browser.mjs" "$lab/status.env" "$lab/live-evidence.json" "$lab/browser/node_modules/playwright-core/index.js" "$sdk" "$chrome"
rc=$?
set -e
if test -f "$lab/live-evidence.json"; then cat "$lab/live-evidence.json"; fi
echo "TBB17: browser integration exit=$rc"
browser_rc=$rc
if test "$retire_rc" != 0; then exit "$retire_rc"; fi
exit "$browser_rc"
