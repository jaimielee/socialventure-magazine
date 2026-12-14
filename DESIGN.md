---
name: PLUGIN
description: 오렌지 × 차콜 — 친근하고 선명하게
colors:
  primary: "#ce482b"
  primary-hover: "#aa371f"
  ink: "#272a28"
  muted: "#64665f"
  canvas: "#f8f6f1"
  surface: "#ffffff"
  tint: "#fff0e9"
  line: "#dedad2"
  control-line: "#8b8b82"
  on-primary: "#ffffff"
  on-primary-soft: "#ffffff"
  focus: "#aa371f"
  success: "#2c6a46"
  warning: "#8a5b00"
  error: "#b32935"
typography:
  body:
    fontFamily: "JemissiSans, Pretendard Variable, Apple SD Gothic Neo, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  display:
    fontFamily: "JemissiSans, Apple SD Gothic Neo, sans-serif"
    fontSize: "clamp(30px, 3.5vw, 46px)"
    fontWeight: 760
    lineHeight: 1.28
    letterSpacing: "-0.035em"
  navigation:
    fontFamily: "JemissiSans, Apple SD Gothic Neo, sans-serif"
    fontSize: "15px"
    fontWeight: 650
rounded:
  control: "8px"
  tool-button: "9px"
  primary: "12px"
  surface: "16px"
spacing:
  mobile-edge: "16px"
  desktop-edge: "20px"
  service-gap: "22px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.primary}"
    padding: "14px 10px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  navigation-current:
    textColor: "{colors.primary-hover}"
  text-link:
    textColor: "{colors.primary-hover}"
---
# Design System: PLUGIN

## Overview

**Owner-approved direction: 오렌지 × 차콜 — 친근하고 선명하게.** A warm orange action color, charcoal text, white surfaces and warm off-white canvas unify the PLUGIN landing, video and digital services, tools, 인사이트 and preserved reading pages. The system is approachable and clear; usable content and controls lead the visual hierarchy.

The masthead is PLUGIN only. The corporate slogan is “비즈니스와 일상에 필요한 플러그인을 더해보세요.” 제미씨 remains the creator identity, with the original character and creator slogan preserved where used. Older DESIGN-home.md, DESIGN-video.md and historical design notes describe previous layouts or palettes; this document and current shared CSS govern the unified colors and shared navigation.

## Colors

`public/portal/shared-20261214.css` is the implementation source of truth. Frontmatter keys map directly to `--plugin-<key>`; update both together. Orange is the primary action fill; the deeper orange is the text-link, hover and active-navigation color. Charcoal and muted gray carry reading hierarchy. Canvas, white surface, tint and line separate content without introducing a second brand accent. Control-line is the stronger field boundary. Success, warning and error retain distinct semantic roles.

White on primary meets 4.58:1 contrast. Primary orange text on canvas is only 4.24:1, so small links and action text use primary-hover. Both on-primary and on-primary-soft are white; do not soften small text over orange. Keep meaning visible through text, borders, selection or icons as well as color.

Color-reference swatches, photographs, original character images, shot sprites and data-driven colors are content, not theme tokens. Preserve their colors. The legacy theme is scoped to screen UI; printed quotations retain their existing appearance.

## Typography

The existing self-hosted Pretendard Variable font is aliased as JemissiSans; it is not a new typeface. Use the shared font stack for unified UI and preserve route-specific hierarchy. The landing display uses the frontmatter scale, with 30px / 1.3 on mobile. Korean headlines use keep-all and restrained negative tracking. Shared navigation uses 15px desktop text and 16px mobile disclosure links. Tools and long-form content keep their established reading sizes and density.

## Layout

Shared desktop chrome and landing content use a 1160px maximum width with 20px outer edges. At <=600px, the header is a single 64px row containing the PLUGIN wordmark, search and menu disclosure, with 16px edges; desktop uses horizontal links. The mobile disclosure appears below this row, with 54px link targets. Interactive controls have at least 44px targets.

The landing service grid is 1.3fr / 1fr with a 22px gap; at <=760px it becomes one column, 16px gaps and 16px outer edges. Tools preserve their 1040px content width and existing responsive layout. Do not flatten service configurators, reading pages or operational tools into identical page layouts. Mobile docks retain safe-area clearance and keyboard focus visibility.

## Elevation & Depth

Surfaces rely primarily on white, canvas, tint and borders. Existing functional overlays and small previews retain their restrained shadows; the shared mobile menu uses `0 12px 20px #161e3110`. Do not infer a new shadow or animation system from the color refresh. Retain reduced-motion handling and the original character's pause behavior.

## Shapes

The shared primary radius token is 12px. Existing landing/tool surfaces use 16px corners; mobile icon controls use 8px and tool buttons retain 9px. Video cards and dialogs keep their established shapes. A unified palette does not require replacing functional component geometry.

## Components

- **Primary action:** orange fill, white text, deeper-orange hover. The video primary button uses 12px radius and 14px 10px padding; tools retain their established dimensions.
- **Text links and selection:** deeper orange on light surfaces. Active navigation adds a border, and selected controls retain non-color cues.
- **Fields and focus:** white surface, readable muted placeholder, stronger control-line boundaries where defined, and visible 3px focus outlines. Preserve labels, validation and disabled behavior.
- **Navigation:** shared PLUGIN wordmark; the public archive label is 인사이트 while its URL remains `/archive`. Mobile uses a native details disclosure and `public/portal/menu-20261214.js` for Escape, outside-click and navigation close.
- **Preserved pages:** scoped `public/portal/legacy-20261214.css` maps screen UI to shared tokens without recoloring reference swatches or altering printed quotations.
- **Inquiry and tools:** keep existing prices, calculations, published URLs and browser storage. Email opens the visitor's email app; clipboard success is reported only after success. Neither action is a server submission or payment.

## Do's and Don'ts

- **Do** use shared semantic tokens across all visitor-facing UI; use the darker orange for small links on canvas.
- **Do** preserve original imagery, source credits, data colors, working tools, content URLs and local storage.
- **Do** retain the approved video terms and distinguish example imagery/calculations from real customer work or results.
- **Don't** restore blue or green route-specific brand palettes, the old masthead, or an icon beside the shared PLUGIN wordmark.
- **Don't** revive the retired HANAM board: `/hanam`, its aliases/subpaths and dedicated assets remain 410, before historical fallback.
- **Don't** change quotation print styles or replace the retained production asset inventory with a stale local build.
