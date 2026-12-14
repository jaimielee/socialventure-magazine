Current production release: `0d56b997-cc0c-42fd-89db-b251a0b57def` — unified orange-charcoal system, Insights naming and compact mobile menu.

# PLUGIN brand system — 2026-12-14
Owner chose orange × charcoal: shared semantic tokens live in `public/portal/shared-20261214.css`, documented by DESIGN.md and .impeccable/design.json. Use these tokens for every future UI; do not introduce route-specific blue/green brand themes. 보관함 is now 인사이트; URL /archive and all existing record URLs remain unchanged. Main/video/digital/hub sources share the theme; legacy public HTML is wrapped with shared navigation and scoped `public/portal/legacy-20261214.css`. Administrative pages, non-HTML assets and stored data remain untouched. Quotation screen UI is themed but original print stylesheet is preserved. Images and color-reference swatches retain content colors. CSS query version orange1 invalidates prior cached themes.

Mobile header: one 64px PLUGIN/search/menu row at <=600px. Native details disclosure lists all service links, with Escape/outside-click/navigation close handled by public/portal/menu-20261214.js. Shared stylesheet query version menu1 invalidates earlier cached two-row layout. Current release: `99cbc30e-61d1-4583-80bd-8ba4b03f53f4`.

Current deployed release: `0cc25d70-0bc9-4a92-9c1e-8a48dde7e42f` (unified video-first PLUGIN landing and digital service).

# Integrated services — December 14
Root is now the shared PLUGIN landing, video-first per user choice. `/video` serves the original video configurator/storyboard; `/digital` adapts the provided Plugin-Digital HTML and ZIP (seven services, guides, calculator, inquiry). Shared header is `src/portal/chrome.mjs`; shared assets and landing/digital modules are built by `scripts/build-portal.mjs`. Run that after build-hub and build-video. Legacy root video hashes redirect client-side to `/video` preserving the fragment; storyboard localStorage key unchanged. Do not redirect `/video` back to `/`.
Digital inquiry uses the same visitor-initiated email app handoff, copy and TXT; no server submission or payment. Calculator values are explicitly example inputs, not measured outcomes. Three digital images come from the owner's anonymized ZIP images, converted to WebP without content edits. Original source bundle remains outside the public repository at `../digital-integration-20261214/Plugin-Digital/`. HANAM stays 410.

Current deployed release: `6eb454ea-809b-4e35-81f2-756e3993c321` (PLUGIN header wordmark).

Header branding is PLUGIN only, without the Jemissi icon or 영상 제작 · 플러그인 subtitle. Shared tools/archive/article headers use the same wordmark.

# Shot selection — 2026-12-14
Owner requested removing assumed seconds from shot selection. Show 담기 and cut counts only, no duration field, inferred timeline, or duration in quote/PDF. Preview advances manually. Existing JSON duration fields remain only for backward compatibility, not as a production estimate.

# HANAM retirement — 2026-12-14 (supersedes all preservation notes below)

Owner confirmed a prior request from another PC: back up the HANAM board and delete its public page. `/hanam`, its aliases/subpaths and dedicated `_astro/hanam.*` assets must return 410 before any historical fallback. Never restore this board automatically. Public source files were removed after a verified private local ZIP backup at `../../outputs/hanam-backup-20261214.zip`. That backup includes current public assets and the November 10 local browser-record export; newer records stored only on another PC are not verified. Historical snapshots remain necessary for unrelated assets; they must not be used to revive the retired current-site route.

# Current maintenance state — 2026-12-14: video service integration

Video service release `4f8bdae0-1b19-43d1-9361-b058548ffeed` is deployed at 100%, superseding hub release `42999354-e40c-405f-a007-9535555e6c3f`. Check current Cloudflare version before each change.

The active baseline at the start of this work was manual static version `16fa9f60-904b-44df-821f-5139990cb7df`, deployed December 14 KST. It had no Worker or bindings and replaced the December 9 reference overlay. Its HANAM path returned 404.

- `src/home-worker.mjs` is now the entry point. It serves the video service homepage, tools hub, archive and embedded versioned assets. Index routes redirect to the unified archive; individual published URLs remain available. `/together`, `/contact`, `/about` lead to the video service selection. `/tools` retains the prior working-tools hub.
- Existing static content and tools are fetched from immutable snapshot `https://16fa9f60-socialventure-magazine.b095226.workers.dev`; missing historic content falls back to `https://7caac0ef-socialventure-magazine.b095226.workers.dev`. Preserve BOTH versions and their enabled version URLs. Do not delete either snapshot or turn off previews. No visitor cookies or authorization headers are forwarded. Same-site redirects are rewritten to the current origin.
- Runtime requires `global_fetch_strictly_public`. No ASSETS binding or asset-router attachment: `keep_assets:true` inherited the snapshot's serve-directly mode and bypassed the new homepage. The new release references retained immutable assets rather than uploading/replacing them. No prior versions were deleted.
- SNS reference page restored from the committed content overlay. Archive index contains every 62-entry baseline search item plus that collection (63). Refresh `src/data/archive-index.json` when adding/changing published content.
- Sources: `src/hub/render.mjs`, `public/hub/hub-20261214.css` and `.js`; `node scripts/build-hub.mjs` regenerates `src/generated/hub.mjs`. Astro index/archive use the same renderer. Existing original character PNGs remain unchanged.
- Build: `sh scripts/local-maintenance.sh build`, then `node scripts/build-content-overlay.mjs` and `node scripts/build-hub.mjs`. Wrangler is configured for the Worker only; do not restore a full `assets.directory` upload until inventory is reconciled.
- Verify home/archive at 320–1440px, controls, search/filter/reset, keyboard, pause/reduced motion, every archive URL, and byte-identical estimate HTML and current CSS/font. HANAM should now return 200 via the historic fallback.
- User-provided `/Users/jamie/Desktop/Plugin-Guide.html` guides outcome-first copy. Its prices, product candidates and goals are illustrative, not approved commercial offers.

## Historical state recorded December 9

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


## Video service UI — December 14
- User supplied `/Users/jamie/Downloads/Plugin-Storyboard.html`. Its source was adapted into `src/video/body.html`, `src/video/render.mjs`, and `public/video/service-20261214.css` / `.js`. The user's original file is untouched.
- Homepage defaults to service selection. `/#studio` opens 23 shot examples and the storyboard. Other hashes select interview, field, AI and motion services.
- Owner explicitly approved actual public terms: interview 1 hour 50,000 KRW, travel charged separately; integrated editing free with any selected service. Other services/add-ons negotiated. Do not change these terms without direction.
- Corporate slogan chosen by owner: 비즈니스와 일상에 필요한 플러그인을 더해보세요. Jemissi's original creator slogan remains in the tools/archive footer.
- Real inquiry flow is a visitor-initiated mailto to jm_cd@naver.com, plus copy and text-file export. No server submission, payment or sent confirmation exists. Never label email-app opening as completed transmission. Request details remain in memory; storyboard persists locally under the original `plugin.jemissi.1` key. No visitor draft is embedded in public files.
- Mobile fixes: visible storyboard panel, keyboard-accessible import button, explicit hidden state, safe-area dock clearance, trapped/inert cart sheet, non-distorted 16:9 sprite images, reduced motion. Request text and imported text escaped. JSON import limited to 1.5 MB / 200 cuts.
- Sprite extracted from the user file and transcoded from 2,274,800-byte PNG to 252,788-byte WebP at original 1670×941 dimensions. It is AI-generated example imagery, disclosed in the UI, not real customer footage.
- `node scripts/build-video.mjs` builds `src/generated/video.mjs` and dist assets; run after build-hub. Both Worker and Astro index use `renderVideo`.
- Tests: 320,390,768,820,1024,1440 widths; six views; all 23 shots; edit/reorder/undo/clear; JSON save/load; 30-second example; PDF print state; playback stop; storyboard-to-inquiry; exact price/travel notes; escaped user input; mailto and clipboard; existing tools/archive URL preservation.
