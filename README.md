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

GitHub main through `d600ed44157f5f94ba905bf02a00f344ea765c36` was imported while retaining GitLab's
CI and Compose files. GitLab validates MRs and keeps its manual production-image build and dependent deployment.
The GitHub copy still has a Pages workflow on `main`; no automatic GitLab-to-GitHub mirror is configured by this change.
A GitLab MR does not itself update GitHub Pages. Confirm the intended delivery path before publishing.

Publish documentation only after the matching application version is released. For #357, merge the GitHub-sync MR
first, then this documentation MR, then the companion SynApp documentation-removal MR after the new guides are available.
