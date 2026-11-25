#!/bin/sh
# Exercise the real publisher against a temporary local Git remote, without GitHub access.
set -eu
script=$(pwd)/scripts/sync-github.sh
test_dir=$(mktemp -d)
trap 'rm -rf "$test_dir"' EXIT HUP INT TERM
export GIT_CONFIG_GLOBAL="$test_dir/gitconfig" GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME=Test GIT_AUTHOR_EMAIL=test@example.invalid
export GIT_COMMITTER_NAME=Test GIT_COMMITTER_EMAIL=test@example.invalid
export GITHUB_PUSH_TOKEN=local-test-token
url=https://github.com/PhantomYdn/synapp-landing.git
git config --global "url.$test_dir/remote.git.insteadOf" "$url"
git init -q --bare "$test_dir/remote.git"
git init -q "$test_dir/source"
cd "$test_dir/source"
git checkout -qb main
git commit -q --allow-empty -m initial
git push -q "$test_dir/remote.git" HEAD:main
initial=$(git rev-parse HEAD)
git commit -q --allow-empty -m update
export CI_COMMIT_SHA=$(git rev-parse HEAD)
sh "$script"
[ "$(git --git-dir="$test_dir/remote.git" rev-parse main)" = "$CI_COMMIT_SHA" ]
sh "$script"
# Missing credentials must fail before any publication.
if (unset GITHUB_PUSH_TOKEN; sh "$script") >"$test_dir/missing.log" 2>&1; then
  echo 'Expected missing-token failure' >&2; exit 1
fi
# An old pipeline cannot roll back a newer remote.
if CI_COMMIT_SHA="$initial" sh "$script" >"$test_dir/old.log" 2>&1; then
  echo 'Expected stale-pipeline failure' >&2; exit 1
fi
# An independent GitHub commit must be reconciled, never overwritten.
git checkout -qb github-change "$initial"
git commit -q --allow-empty -m independent
git push -q "$test_dir/remote.git" HEAD:main --force
remote_head=$(git rev-parse HEAD)
if sh "$script" >"$test_dir/diverged.log" 2>&1; then
  echo 'Expected divergence failure' >&2; exit 1
fi
[ "$(git --git-dir="$test_dir/remote.git" rev-parse main)" = "$remote_head" ]
echo 'Sync tests passed: fast-forward, no-op, missing token, stale pipeline and divergence.'
