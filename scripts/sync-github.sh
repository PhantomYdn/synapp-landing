#!/bin/sh
# Publish exactly the validated commit; never force-push GitHub history.
set -eu
: "${GITHUB_PUSH_TOKEN:?Set protected, masked GITHUB_PUSH_TOKEN in GitLab CI/CD variables}"
: "${CI_COMMIT_SHA:?Missing validated commit SHA}"

github_url=https://github.com/PhantomYdn/synapp-landing.git
askpass_dir=$(mktemp -d)
trap 'rm -rf "$askpass_dir"' EXIT HUP INT TERM
cat > "$askpass_dir/askpass" <<'ASKPASS'
#!/bin/sh
case "$1" in
  *Username*) printf '%s\n' x-access-token ;;
  *Password*) printf '%s\n' "$GITHUB_PUSH_TOKEN" ;;
  *) exit 1 ;;
esac
ASKPASS
chmod 700 "$askpass_dir/askpass"
export GIT_ASKPASS="$askpass_dir/askpass" GIT_TERMINAL_PROMPT=0
# Disable inherited credential helpers; the token is never embedded in a remote URL.
git -c credential.helper= fetch --no-tags "$github_url" main
github_head=$(git rev-parse FETCH_HEAD)
if ! git merge-base --is-ancestor "$github_head" "$CI_COMMIT_SHA"; then
  echo 'GitHub main contains commits missing from this pipeline. Import/reconcile them in GitLab before publishing.' >&2
  exit 1
fi
if [ "$github_head" = "$CI_COMMIT_SHA" ]; then
  echo 'GitHub main already matches the validated commit.'
  exit 0
fi
git -c credential.helper= push "$github_url" "$CI_COMMIT_SHA:refs/heads/main"
