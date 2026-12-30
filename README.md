<p align="center">
  <img src="assets/hero-banner.jpg" alt="SnapUI Free — 19 MIT React blocks" width="100%" />
</p>

# SnapUI Free

[![MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
[![React](https://img.shields.io/badge/React-19-149eca)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-15-111111)](https://motion.dev)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-registry-111111)](https://ui.shadcn.com)

SnapUI is a library of production React blocks for agent products and SaaS interfaces. This repository publishes the **19 free blocks** under the MIT license. Each block is a self-contained component with live state, keyboard behavior, and a public shadcn registry install.

Live catalog: [https://snapui.dev/blocks](https://snapui.dev/blocks)

## Free blocks

| Block | Description | Demo | Install |
| --- | --- | --- | --- |
| Agent Reasoning Trace | Live tool-call timeline with expandable reasoning, status chips, and replay. | [snapui.dev/blocks/agent-trace](https://snapui.dev/blocks/agent-trace) | `npx shadcn@latest add https://snapui.dev/r/agent-trace.json` |
| Streaming Chat Composer | Composer with model pills, context chips, slash commands, and a streaming reply. | [snapui.dev/blocks/chat-composer](https://snapui.dev/blocks/chat-composer) | `npx shadcn@latest add https://snapui.dev/r/chat-composer.json` |
| ROI & Seat Pricing Calculator | Seat slider, annual/monthly billing, and currency toggle with live totals. | [snapui.dev/blocks/roi-calculator](https://snapui.dev/blocks/roi-calculator) | `npx shadcn@latest add https://snapui.dev/r/roi-calculator.json` |
| KPI & Revenue Sparkline Grid | Bento of revenue, conversion, and retention with interactive sparklines. | [snapui.dev/blocks/kpi-bento](https://snapui.dev/blocks/kpi-bento) | `npx shadcn@latest add https://snapui.dev/r/kpi-bento.json` |
| Command Palette | Keyboard-first ⌘K palette with fuzzy search and nested actions. | [snapui.dev/blocks/command-palette](https://snapui.dev/blocks/command-palette) | `npx shadcn@latest add https://snapui.dev/r/command-palette.json` |
| Changelog Timeline | Versioned release timeline with filters for features, fixes, and breaking changes. | [snapui.dev/blocks/changelog-timeline](https://snapui.dev/blocks/changelog-timeline) | `npx shadcn@latest add https://snapui.dev/r/changelog-timeline.json` |
| Grain Gradient Backdrop | Film-grain gradient wash with color, speed, and intensity controls. | [snapui.dev/blocks/grain-gradient-backdrop](https://snapui.dev/blocks/grain-gradient-backdrop) | `npx shadcn@latest add https://snapui.dev/r/grain-gradient-backdrop.json` |
| Border Trail Card | Pricing card with a luminous trail that travels the border on hover. | [snapui.dev/blocks/border-trail-card](https://snapui.dev/blocks/border-trail-card) | `npx shadcn@latest add https://snapui.dev/r/border-trail-card.json` |
| Text Scramble Reveal | Headline that resolves from glyph noise, with replay and hover scramble. | [snapui.dev/blocks/text-scramble-reveal](https://snapui.dev/blocks/text-scramble-reveal) | `npx shadcn@latest add https://snapui.dev/r/text-scramble-reveal.json` |
| Magnetic CTA | Call-to-action that leans toward the pointer and springs back on leave. | [snapui.dev/blocks/magnetic-cta](https://snapui.dev/blocks/magnetic-cta) | `npx shadcn@latest add https://snapui.dev/r/magnetic-cta.json` |
| Text Morph | Headline that morphs shared letters between install, preview, tune, and ship. | [snapui.dev/blocks/text-morph](https://snapui.dev/blocks/text-morph) | `npx shadcn@latest add https://snapui.dev/r/text-morph.json` |
| Tilt Card | Pointer-tracked 3D card with a moving glare and a selectable plan chip. | [snapui.dev/blocks/tilt-card](https://snapui.dev/blocks/tilt-card) | `npx shadcn@latest add https://snapui.dev/r/tilt-card.json` |
| Shimmer CTA | Primary button with a traveling highlight and a checkout toggle. | [snapui.dev/blocks/shimmer-cta](https://snapui.dev/blocks/shimmer-cta) | `npx shadcn@latest add https://snapui.dev/r/shimmer-cta.json` |
| Animated Background Tabs | Tabs with a sliding highlight and copy that follows the selection. | [snapui.dev/blocks/animated-background-tabs](https://snapui.dev/blocks/animated-background-tabs) | `npx shadcn@latest add https://snapui.dev/r/animated-background-tabs.json` |
| Stats Band | Four product stats in a compact conversion band. | [snapui.dev/blocks/stats-band](https://snapui.dev/blocks/stats-band) | `npx shadcn@latest add https://snapui.dev/r/stats-band.json` |
| Before After Slider | Drag slider comparing a flat surface with a lit product canvas. | [snapui.dev/blocks/before-after-slider](https://snapui.dev/blocks/before-after-slider) | `npx shadcn@latest add https://snapui.dev/r/before-after-slider.json` |
| Floating Pill Navbar | Floating pill navigation with a sliding active highlight. | [snapui.dev/blocks/floating-pill-navbar](https://snapui.dev/blocks/floating-pill-navbar) | `npx shadcn@latest add https://snapui.dev/r/floating-pill-navbar.json` |
| Slide To Confirm | Drag the thumb across the track to confirm an unlock. | [snapui.dev/blocks/slide-to-confirm](https://snapui.dev/blocks/slide-to-confirm) | `npx shadcn@latest add https://snapui.dev/r/slide-to-confirm.json` |
| FAQ Accordion Section | Accordion FAQ that keeps one answer open at a time. | [snapui.dev/blocks/faq-accordion-section](https://snapui.dev/blocks/faq-accordion-section) | `npx shadcn@latest add https://snapui.dev/r/faq-accordion-section.json` |

Source for each block lives in [`registry/`](registry/). The public registry item served by SnapUI is saved beside that source.

## Want 85 more? SnapUI Pro

The free set is the starting kit. SnapUI Pro adds 85 more blocks, including shader heroes, pricing tables, dashboards, and commerce surfaces. Pro installs use a registry token.

[See SnapUI Pro pricing](https://snapui.dev/pricing)

## Contributing

Bug reports and focused improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Please do not submit Pro block source.

## License

Free SnapUI blocks are released under the [MIT License](LICENSE). Copyright Shyam Technologies / Ravi Rai.

`grain-gradient-backdrop` loads Paper Shaders. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
