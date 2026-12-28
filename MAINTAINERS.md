# Maintainers — release & publishing guide

Everything here is for the repo owner. Users never need this file.

## Release loop

1. Bump `@version` in `PowerLLM.user.js` and add a line to [CHANGELOG.md](CHANGELOG.md).
2. Commit and push to `main` — users get the update automatically on Tampermonkey's
   next update check (`@updateURL`/`@downloadURL` point at the raw file on `main`).
3. Tag it to publish a GitHub Release (the `Release` workflow in
   `.github/workflows/release.yml` attaches `PowerLLM.user.js` automatically):

   ```bash
   git tag vX.Y.Z && git push origin vX.Y.Z
   ```

## Repo bootstrap (only if recreating from the packaged zip)

```bash
git init -b main
git add .
git commit -m "PowerLLM vX.Y.Z"
git remote add origin https://github.com/AmenTheRock/PowerLLM.git
git push -u origin main
git tag vX.Y.Z && git push origin vX.Y.Z
```

(The repo must already exist on GitHub — create it empty, no auto-init.)

## Tests

`node tests/run.js` — a dependency-free, single-file suite (43 tests) that
loads the real `PowerLLM.user.js` through its `__POWERLLM_TEST__` hook inside
a Node vm sandbox, so the tests always run the shipped code. It covers the
Z.ai batch client (`ZaiBatch`), the Z.ai chain walk / stub recovery /
`buildById` paths and the bulk-backup listing + incremental flow. Run it
before every release, and add a group whenever you touch a tested module.

## Greasyfork listing

Copy-paste listing text lives in [GREASYFORK.md](GREASYFORK.md). Key compliance notes:

- Post under the **AGPL-3.0** license, author `AmenTheRock`.
- **Remove the `@updateURL`/`@downloadURL` lines** from the Greasyfork copy —
  listings must not steer installs to alternate download URLs.
- PowerLLM is fully self-contained (zero `@require`), so external-code rules are met.
- Keep `@version` in sync between GitHub and Greasyfork when you release.

## Notes

- `assets/icon.svg` / `assets/icon.png` are rendered from the script's `@icon`
  data URI (see `scripts/extract_icon.py` in the workspace) — regenerate them if
  the `@icon` ever changes.
- The release workflow extracts the version via awk from the `@version` line; it
  runs on `ubuntu-latest` with `contents: write` (already set in the workflow).
