# SynApp website and user documentation

This repository owns the public website and application-user guides at https://synapp.us/docs/.
Changes are reviewed in [GitLab](https://gitlab.com/synapp.us/synapp-landing); tickets stay in
[SynApp](https://gitlab.com/synapp.us/synapp/-/issues).

## Develop and validate

Use Node 22 and the committed lockfile:

```sh
npm ci
npm run dev
npm run docs:dev
npm run build
```

`build` checks TypeScript, builds and prerenders the landing pages, builds VitePress,
generates the sitemap, and validates metadata, assets and documentation links.
Output is `dist/`, with user guides in `dist/docs/`.

## Documentation ownership

- `docs/`: current user workflows, including administration through the console.
- `src/data/` and `src/locales/en.json`: public feature, FAQ and commercial copy.
- `content/archive/presentation/`: historical video drafts, outside the published documentation.
- Developer API contracts, deployment, authentication internals, database migrations, monitoring and CLI tool setup
  remain in [SynApp's developer documentation](https://gitlab.com/synapp.us/synapp/-/tree/master/docs).

The guides were reconciled with SynApp master `efe597643d8a848d795976a24b6ba34db710a8ed` (2.0.0) for
[issue #357](https://gitlab.com/synapp.us/synapp/-/issues/357).
Preserve existing guide URLs and anchors when editing; replace obsolete steps rather than appending contradictory copies.
Update the VitePress sidebar for new workflows. Do not publish planned features as available.
Commercial prices are maintained separately from product capability claims; custom integration/analytics work requires agreed scope.

## Release and publication

GitLab is the source of truth. After a merge to protected `main`, GitLab validates the site and runs
`sync_github_pages`. It pushes the exact validated commit to
[GitHub main](https://github.com/PhantomYdn/synapp-landing), triggering the existing
[Pages workflow](.github/workflows/static.yml). GitHub rebuilds the site and deploys `dist/`, including the docs,
to https://synapp.us/. A successful GitLab sync means the source was pushed; check the GitHub Pages workflow
for deployment completion. Publish documentation only after the matching application version is released.

### One-time setup before merging the delivery change

1. Protect GitLab `main`. Add `GITHUB_PUSH_TOKEN` as a **protected, masked** CI/CD variable, with expansion disabled.
   Use a GitHub fine-grained personal access token restricted to `PhantomYdn/synapp-landing`, with
   **Contents: read and write** and **Workflows: read and write** (the mirrored tree includes workflow files).
   The token owner must have push access to GitHub `main`; any branch rules must allow this integration.
   Keep the token in CI settings only, set an expiry and rotate it there.
2. In GitHub, keep Pages configured to use **GitHub Actions**, with Actions enabled and the custom domain `synapp.us`.
   Use a personal access token rather than an Actions `GITHUB_TOKEN` so the push triggers the Pages workflow.
3. If overriding the contact endpoint, set `VITE_GOOGLE_SCRIPT_URL` as a GitHub Actions repository variable.
   Production builds happen on GitHub; local `.env` files and GitLab variables are not copied to that build.

The sync job runs only on push pipelines for the protected default branch, after validation passes.
MR pipelines validate without publishing. The job serializes publication and never force-pushes, deletes branches,
or mirrors tags. If GitHub has new commits missing from GitLab, it fails with a reconciliation message; import
those commits through a GitLab MR before retrying. A retry after a successful sync is a no-op. If an older pipeline
tries to publish after a newer one, the ancestry check prevents it from rolling GitHub back.

The retired container registry build, SSH deployment, Compose configuration and server-specific configuration
have been removed. Remove obsolete registry/SSH CI variables from project settings when retiring those credentials.

Verify locally with `npm run build` and `sh scripts/test-sync-github.sh`.
