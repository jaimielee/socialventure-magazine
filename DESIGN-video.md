# Video services and storyboard

Source authority: user-supplied Plugin-Storyboard.html (December 14); preserve its service names, four service families and shot references. User-confirmed prices are in AGENTS.md.

Main: blue #3059ec actions, navy #161e31 type, #f6f7fa ground, white panels. Self-hosted Pretendard. 1160px desktop, 16px phone edges. Service + sidebar layout collapses to full-width service rows and a bottom selection bar below 820px. Gallery stays two columns on phones, with the full storyboard below; a fixed jump control leads to it.

## Interaction and content
- Main default is services; shot library is one visible menu away.
- Three-step Jemissi flow: choose scenes, request needed work, combine into one film. Preserve original character cutouts and the AI imagery from the supplied file; all mock footage labeled.
- Corporate slogan: 비즈니스와 일상에 필요한 플러그인을 더해보세요.
- Maintain the source native dialog, keyboard focus, Escape behavior, visible import button and explicit [hidden] handling. Mobile cart traps focus and makes background inert.
- Preview and request screens never claim an email was sent. Sending happens in the visitor's own email app. Long requests can be downloaded and attached.
- Storyboard images retain 16:9 sprite geometry. Print hides application chrome and shows only plan rows. Original localStorage key stays unchanged.
- Main and secondary surface controls >=44px. No decorative motion under reduced-motion. Imported content is escaped and capped.

## Evidence
Built successfully through Astro. Local and Cloudflare preview tests cover every service/hash, 23 shots, responsive widths, local persistence, JSON download/import, clear/undo, reorder, playback, print, safe escaped text and email request composition. Separate visual review found the duplicate native file picker; explicit hidden CSS corrected it. Existing tool HTML/font/CSS and all archive detail routes verified preserved.
Mechanical detector flagged new palette/type values against the prior green-hub document and a source 4px video lower-third accent. The video-specific palette is intentional; accent was narrowed to 1px. No claim of all automated style checks passing.
