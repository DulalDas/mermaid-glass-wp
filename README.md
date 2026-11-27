# Mermaid Glass Diagrams

Write Mermaid text, see the diagram **live in the block editor**, publish it inside a frosted-glass card. Readers can download the diagram as **SVG or PNG** or copy the source.

Created by [Dulal Das](https://www.facebook.com/share/1CJkZsQtna/).

## Screenshots
![m front3](docs/m_front3.png)

![m front3 dark](docs/m_front3_dark.png)

![m editor3](docs/m_editor3.png)

## Features
- Live preview while you type (350 ms debounce), with the parser error shown inline instead of a blank box.
- One-click templates: flowchart, sequence, Gantt, class, state, pie, mind map.
- Themes: glass (follows light/dark automatically), default, neutral, forest, dark.
- SVG / PNG (2x) / copy-source buttons for readers (can be switched off per block).
- Accessible: alt text field, `role="img"`, keyboard-focusable buttons, reduced-motion respected.
- `[mermaid]...[/mermaid]` shortcode for classic content.
- Mermaid loads **only on pages that contain a diagram**.
- Mermaid runs with `securityLevel: strict`.
- 100% self-hosted. No CDN, no tracking, no external requests.

## Install
Download the zip, then Plugins > Add New > Upload Plugin. Requires WordPress 6.3+, PHP 7.4+.

## Licenses
- Plugin: GPL-2.0-or-later
- Bundled [Mermaid](https://github.com/mermaid-js/mermaid) 12.3.0: MIT (`assets/vendor/mermaid-LICENSE.txt`)

## Development
No build step. Edit `build/editor.js` and `assets/view.js` directly.
