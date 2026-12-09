# Current maintenance state — 2026-12-09

The active site was replaced by a later manual upload on 2026-11-17 (version 2447e6d8-44cd-460e-87a7-3fa438f1180b). That version has the earlier site theme and HANAM login gate. The historical November 10 notes below describe that earlier release, not the current production state.

The December 9 SNS reference update is deliberately scoped to one article plus the collections listing and search index. `src/content-update-worker.mjs` delegates all other requests to the exact active Worker preserved in `src/preserved/worker-20261117.mjs`. It does not resolve the earlier design/authentication drift. Do not replace unrelated live behavior during a content update.

- Article content: `src/content/collections/sns-reference-library.mdx`, `src/components/ReferenceLibrary.astro`, and `src/data/sns-references.json` (18 links).
- Build the site, then run `node scripts/build-content-overlay.mjs` to regenerate the committed content module using the preserved production shell.
- Deploy the Worker modules with `keep_assets:true`, preserving existing bindings and runtime. Check that the latest uploaded assets belong to the intended active baseline first. Do not use a full assets replacement: the current source build has an older theme than the live asset inventory.
- Preview and verify the new page at desktop/mobile sizes, the listing card, search JSON, and unchanged existing page responses before deploying.
- SNS descriptions are saved-title classification and suggested uses; inaccessible post content has not been summarized as verified.

## Historical maintenance state — 2026-11-10


Production Worker socialventure-magazine serves socialventure.kr/* and www.socialventure.kr/*.
The owner explicitly requested removing HANAM business-number login and authorized deployment.
Current character cleanup deployment: 75a60f3f-aada-4a20-ab13-95afe6051493.
Previous brand deployment: dbc2efdb-e6bb-4833-98ab-8d150949a0a1.
Previous homepage deployment: d2d4d255-c80d-403d-8218-4e1603968053.
Previous motion deployment: 7949d9cd-7095-4b39-9213-cf3e244d495d.
Previous character deployment: 69845ecf-490c-461e-8744-fa2df6a3178c.
Previous design deployment: e3b2d37a-4e0f-425a-affc-316d7fd9849a.
Previous direct-access deployment: 7caac0ef-1a63-44ca-b38c-5708563ffece, superseding the login-gated 7b55f526-5efc-4ed7-b3fc-fab46bc8ad99.

- src/hanam-gate.mjs now serves the board directly; do not restore authentication unless requested.
- public/hanam/index.html and public/_astro/hanam* were recovered from the latest deployed files, not original Astro source. Preserve browser storage keys, meeting IDs and existing seed/migration behavior.
- Browser-specific records belong to localStorage and must not be committed or embedded in public HTML.
- Public board has six companies and seven default meetings. External reference links remain external; no locally linked PDF/ZIP attachments were found in the page or its scripts.
- 2026-11-10 release reused the complete Cloudflare asset collection with keep_assets:true, so undiscovered/unlinked files were also preserved. This checkout covers all discovered linked assets, not a proven inventory of every remote file.
- Root Wrangler config now includes the Worker and ASSETS/run_worker_first settings. A full assets upload replaces the remote inventory; verify that inventory before a full replacement. Prefer preserve-assets releases for Worker-only changes.
- Existing secret bindings/rate limiter remain in Cloudflare but are unused by the direct-access Worker. Never publish secret values.
- main was stale (838586c) during recovery. Cloudflare automatic Builds were disabled on 2026-11-10 to prevent old main/CMS commits overwriting the restored deployment. Re-enable only after main has been reconciled and the full deployment asset inventory verified.
- Run sh scripts/local-maintenance.sh check and build. Preview is static only. Worker behavior tests use local fixtures.
- Rollback version 7b55f526-5efc-4ed7-b3fc-fab46bc8ad99 restores login as well as the old Worker; use only if rollback is required.

## Design release — 2026-11-10

- Shared theme sources: public/design/site-20261110-brand.css and .js; regenerate src/generated/site-design.mjs with scripts/build-design-module.mjs. Read DESIGN.md before changing the theme.
- keep_assets inherits the latest uploaded assets, which may differ from the active deployment. Check content, not only settings.
- Worker fallback retains access to files found only in immutable version 7caac0ef. Never delete or disable that version URL until the complete original inventory has been migrated.
- Design checks preserve this editorial/work-tool layout rather than impose full-screen marketing sections.

- Character name is 제미씨, not 재미씨. Read DESIGN-character.md. Preserve source credit alongside the character byline.
