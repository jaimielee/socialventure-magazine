---
name: Plugin video services and Jemissi tools
description: Mobile-first video services, storyboard and reusable tools
colors:
  ink: "#202b2a"
  muted: "#65706d"
  primary: "#3059ec"
  tools-primary: "#205943"
  video-ink: "#161e31"
  video-muted: "#58647a"
  video-background: "#f6f7fa"
  surface: "#ffffff"
  light: "#edf3ef"
  line: "#dce2de"
typography:
  body:
    fontFamily: "JemissiSans, Pretendard Variable, Apple SD Gothic Neo, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  display:
    fontFamily: "JemissiSans, Pretendard Variable, sans-serif"
    fontWeight: 740
    letterSpacing: "-0.035em"
rounded:
  surface: "16px"
  button: "9px"
spacing:
  mobile-edge: "20px"
  grid-gap: "20px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
---
# Socialventure design

## Overview
The owner-supplied Plugin-Storyboard.html supersedes the homepage structure. Main video UI uses its blue service configurator, white surfaces and illustrated shot library. Prior green action hub remains at /tools; archive remains at /archive. See DESIGN-video.md for route-specific rules.

The December 14 owner brief replaces the homepage's editorial archive with a short action hub: 만든 것, 같이 쓰는 것, 같이 만들기. Long content lives in a unified archive. See PRODUCT.md and DESIGN-home.md. Previous theme documentation is preserved in DESIGN-20261110-historical.md for older reading/tool pages only.

## Colors
White reading surface, dark green primary action and collaboration region. Neutral toned surfaces separate two usable tools without dense borders or gradients. Swatches are functional color reference content, not theme accents.

## Typography
Self-hosted existing Pretendard Variable. Korean headings use keep-all and restrained tracking. Hero is 60px maximum desktop and 27–36px mobile. Section headings 29px/25px; resource titles 18px/16px. No uppercase status badges or category kickers on the homepage.

## Layout
1040px desktop content width, 20px phone edges (16px below 359px). Hero pairs benefit-led copy with the approved character. Tools form two columns, then stack below 760px. Three resource rows and a single contact region complete the short page. Mobile dock stays accessible with safe-area padding and focus scroll clearance. Archive contains a search field, four filters, short rows and explicit empty-state reset.

## Elevation & Depth
Tool surfaces are flat. Only the small quotation document preview has a soft shadow; no tilt. No decorative blur, gradients or scroll effects.

## Shapes
16px tool/contact surfaces, 9px primary buttons, 8px filters. Minimum 44px control targets. Fixed navigation is opaque white.

## Components
Hero character uses original jemissi-pen-v2.png and original eye-region overlay. Blink runs briefly at 12–22 second intervals; pauses on scroll, typing, offscreen, hidden page, reduced motion or explicit pause. Copy actions report success only after clipboard success. Archive filters preserve query/type in the URL. Contact opens the existing email address; it does not claim a form was submitted.

## Do's and Don'ts
Use visitor outcomes before brand descriptions, following the supplied Plugin-Guide.html. Do not publish the guide's illustrative prices, conversion figures or undeveloped services as facts. Original slogan remains in the footer. Preserve original character assets, published content URLs, source credits, tool logic and browser storage. Existing long-form pages receive the compact navigation, while operational tools retain their own layouts. Do not replace the live asset inventory with a stale local build.
