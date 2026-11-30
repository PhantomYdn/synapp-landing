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

### Section spacing

Marketing pages share responsive section padding from `src/assets/styles/tokens.css`:
`--section-space` (2–4rem per edge), `--section-space-sm` (1.5–3rem for page-hero
transitions and feature groups), and `--section-space-lg` (2.5–4.5rem for final
calls to action and contact-page bottom spacing). Adjacent sections contribute both
edges to the visible gap. Keep header clearance and spacing inside cards independent
of these tokens.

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

GitLab CI validates merge requests and the default branch with `npm ci` and `npm run build`.
It does not push updates to GitHub. Transfer reviewed updates to
[GitHub main](https://github.com/PhantomYdn/synapp-landing) explicitly when ready to publish.
The existing [Pages workflow](.github/workflows/static.yml) builds and deploys `dist/`, including the docs,
on GitHub main pushes or manual workflow dispatch. Check GitHub Actions for deployment completion.
Publish documentation only after the matching application version is released.

Keep GitHub Pages configured to use GitHub Actions and the custom domain `synapp.us`.
If overriding the contact endpoint, set `VITE_GOOGLE_SCRIPT_URL` as a GitHub Actions repository variable.
Production builds do not inherit GitLab variables or local `.env` files.

The retired container/SSH deployment and automatic GitLab-to-GitHub sync have been removed.
The old GitHub push token is no longer needed by CI; remove/revoke retired credentials in their settings.
