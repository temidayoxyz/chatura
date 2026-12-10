---
version: alpha
name: Chatura
description: Chatura's design language — a calm black-and-white system where near-black ink on a near-white canvas carries the product, hairline borders do the structuring, and tightly-tracked type does the talking. Color is rationed to tiny functional signals (status dots, label dots, errors); everything else is greyscale.

colors:
  primary: "#171717"
  on-primary: "#ffffff"
  ink: "#171717"
  body: "#4d4d4d"
  mute: "#8f8f8f"
  faint: "#a1a1a1"
  hairline: "#ebebeb"
  hairline-soft: "#f2f2f2"
  canvas: "#fafafa"
  canvas-elevated: "#ffffff"
  canvas-dark: "#0a0a0a"
  canvas-elevated-dark: "#171717"
  ink-dark: "#ededed"
  body-dark: "#a1a1a1"
  hairline-dark: "#262626"
  hairline-soft-dark: "#1f1f1f"
  error: "#ee0000"
  error-deep: "#c50000"
  warning: "#f5a623"
  warning-deep: "#ab570a"
  success: "#067647"
  focus: "#171717"

typography:
  display-xl:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 48px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -2.4px
  heading-lg:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -1.28px
  heading-md:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.4px
  heading-sm:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.16px
  label-sm:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: -0.28px
  mono-eyebrow:
    fontFamily: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  body-lg:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-md:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  body-sm:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  button-md:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  code:
    fontFamily: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0

rounded:
  none: 0px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 100px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 64px
  4xl: 96px

components:
  app-sidebar:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.body}"
    typography: "{typography.body-md}"
    borderColor: "{colors.hairline}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: "0px 12px"
  button-secondary:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: "0px 12px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.body}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: "0px 8px"
  button-icon:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.body}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.sm}"
  text-input:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs} {spacing.sm}"
  conversation-row:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
  conversation-row-active:
    backgroundColor: "{colors.hairline-soft}"
    textColor: "{colors.ink}"
  message-agent:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sm} {spacing.md}"
  message-customer:
    backgroundColor: "{colors.hairline-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sm} {spacing.md}"
  message-note:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sm} {spacing.md}"
  system-pill:
    backgroundColor: "{colors.hairline-soft}"
    textColor: "{colors.mute}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
  composer:
    backgroundColor: "{colors.canvas-elevated}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
  detail-panel:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.body}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
  modal-card:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  widget-panel:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
  label-chip:
    backgroundColor: "{colors.canvas-elevated}"
    textColor: "{colors.body}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"

---

## Overview

Chatura is a calm, precise product surface built from a black-and-white duet. A near-white canvas (`{colors.canvas}` — #fafafa) carries near-black ink (`{colors.ink}` — #171717), and a short greyscale ladder — ink → body → mute → faint, hairline → hairline-soft — does all the structural work: headings, body text, borders, fills, hovers, and focus states are all shades of the same neutral family. There is no decorative color system. The only chromatic values in the palette are functional and rationed: error red and warning amber for validation/status text, a small success green for tiny status dots, and muted label/channel dots in list rows.

This restraint is deliberate for a support inbox. The interface is read for hours at a time; it should feel like a well-set document — engineered, quiet, and exact — with agents' attention going to conversations, not chrome. Typography carries the hierarchy: tightly-tracked 600-weight headings, neutral body text, and small monospace labels reserved for metadata inside the product (inbox names, timestamps, IDs) — never as decorative kickers above headings.

Dark mode is a first-class citizen, not an inversion afterthought: the same ladder flips to near-black surfaces (`{colors.canvas-dark}`) with soft-white ink (`{colors.ink-dark}`), so the product feels identical in structure at night.

**Key characteristics**

- One ink tone (`{colors.ink}`) carries headings, primary actions, and selection; `{colors.canvas}` / `{colors.canvas-elevated}` carry every surface.
- Greyscale text ladder: ink for emphasis, body for standard text, mute for metadata, faint for placeholders — never pure black body text.
- 1px hairline borders (`{colors.hairline}`) define cards, inputs, panels, and dividers; depth is a hairline plus at most a whisper shadow.
- App controls are tight 6px squares (`{rounded.sm}`); pills are reserved for badges, segmented controls, and the marketing/widget entry button.
- Bubbles are distinguished by tone and labelling, not brand color: agent = ink fill, customer = soft grey fill, private note = white with hairline border, a mono "PRIVATE NOTE" eyebrow, and a lock icon.

## Colors

### Brand & Primary

- **Ink** (`{colors.primary}` / `{colors.ink}` — #171717): headings, primary buttons, selected rows, agent message bubbles, focus rings. Paired with `{colors.on-primary}` (white).
- **Focus** (`{colors.focus}` — #171717): 2px focus rings on inputs and buttons; never a chromatic ring.

### Surface

- **Canvas** (`{colors.canvas}` — #fafafa): default app background.
- **Elevated** (`{colors.canvas-elevated}` — #ffffff): cards, panels, inputs, modals, popovers lifted off the canvas.
- **Hairline-Soft Surface** (`{colors.hairline-soft}` — #f2f2f2): hover fills, customer bubbles, inset wells, selected-row wash.

### Text

- **Ink** (`{colors.ink}`): headings and high-emphasis text.
- **Body** (`{colors.body}` — #4d4d4d): standard text, nav labels, secondary copy.
- **Mute** (`{colors.mute}` — #8f8f8f): metadata, timestamps, captions. Large/decorative text only — never body copy (contrast).
- **Faint** (`{colors.faint}` — #a1a1a1): placeholders and disabled labels only.

### Borders

- **Hairline** (`{colors.hairline}` — #ebebeb): the 1px border on every card, input, divider, and panel edge. In dark mode, `{colors.hairline-dark}` (#262626).

### Semantic (rationed)

- **Error** (`{colors.error}` — #ee0000, deep `#c50000`): destructive actions, validation errors, urgent priority marks. Text/icon scale only.
- **Warning** (`{colors.warning}` — #f5a623, deep `#ab570a`): caution states and high-priority marks. Text/icon scale only.
- **Success** (`{colors.success}` — #067647): tiny status dots (online, resolved) only — never button or panel fills. Primary actions stay ink-black, including "Resolve".

### Dark surfaces

- **Canvas Dark** (`{colors.canvas-dark}` — #0a0a0a): app background.
- **Elevated Dark** (`{colors.canvas-elevated-dark}` — #171717): cards, panels, inputs.
- **Ink Dark** (`{colors.ink-dark}` — #ededed): primary text; also the dark-mode primary fill (with dark text on it).
- **Body Dark** (`{colors.body-dark}` — #a1a1a1): secondary text.
- **Hairline Dark** (`{colors.hairline-dark}` — #262626) and **Hairline-Soft Dark** (`#1f1f1f`): borders and quiet fills.

## Typography

### Font Family

One sans family for everything (**Inter**, with system-ui/Arial fallbacks), one mono family for metadata and code (**JetBrains Mono**, with ui-monospace fallback). No third face, no italics in UI chrome.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 48px | 600 | 48px | -2.4px | Marketing/help hero headlines only |
| `{typography.heading-lg}` | 32px | 600 | 40px | -1.28px | Page headings |
| `{typography.heading-md}` | 20px | 600 | 28px | -0.4px | Panel/section headings |
| `{typography.heading-sm}` | 16px | 600 | 24px | -0.16px | Card titles, contact names |
| `{typography.label-sm}` | 14px | 500 | 20px | -0.28px | Strong labels, selected nav |
| `{typography.mono-eyebrow}` | 12px | 500 | 16px | 0 | Uppercase mono data labels: inbox names, timestamps, IDs, "PRIVATE NOTE" |
| `{typography.body-lg}` | 16px | 400 | 24px | 0 | Lead text, widget copy |
| `{typography.body-md}` | 14px | 400 | 20px | 0 | Default UI text, messages, rows |
| `{typography.body-sm}` | 12px | 400 | 16px | 0 | Captions, metadata, chips |
| `{typography.button-md}` | 14px | 500 | 20px | 0 | Buttons |
| `{typography.code}` | 14px | 400 | 20px | 0 | Code, IDs, mono metadata |

### Principles

- Tracking tightens as type grows: -2.4px at display scale down to 0 at body size.
- Weight is binary — 600 headings, 500 labels/buttons, 400 everything else.
- Mono is rationed to data labels and technical values only (inbox names, timestamps, IDs, code) — never decorative kickers above headings or sections.

## Layout

### App shell grid

The product surface is a fixed multi-pane grid, not a scrolling page:

| Pane | Width | Role |
|---|---|---|
| Sidebar | 264px | Workspace switcher, nav, teams, inboxes, labels |
| Conversation list | 320px | Search, status tabs, conversation rows |
| Thread | fluid (flex-1) | Header, messages, composer pinned to the bottom |
| Detail panel | 320px | Contact card + conversation actions; collapses below xl |

- Panes are separated by 1px hairlines, never by heavy backgrounds or shadows. Each pane scrolls independently (`overflow-y: auto`); the shell itself never scrolls.
- Below `lg`, the sidebar becomes an overlay drawer; below `md`, list and thread stack (one visible at a time, with a back affordance).

### Spacing system

4px base unit: 4 → 8 → 12 → 16 → 24 → 32 → 40 → 64 → 96px. Card interiors use 16–24px; pane padding uses 12–16px; rows use 8–12px vertical rhythm. Whitespace and hairlines separate — shadows don't.

### Responsive

- **≤640px:** single pane visible; full-width sheets for modals.
- **768–1024px:** sidebar drawer overlay; list + thread.
- **≥1280px:** full four-pane shell with detail panel.

## Elevation & depth

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | 1px hairline, no shadow | Default cards, rows, inputs, panes |
| 1 — Whisper | Hairline + `0 1px 2px rgba(0,0,0,0.04)` | Hover states, lightly raised cards |
| 2 — Floating | Hairline + layered soft shadow (`0 2px 4px rgba(0,0,0,0.06), 0 8px 24px -8px rgba(0,0,0,0.12)`) | Modals, popovers, menus, widget panel |

If a surface needs to read as "above" another, the answer is a hairline and a surface step (canvas → elevated), not a bigger shadow.

## Shapes

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Full-bleed bands, pane edges |
| `{rounded.sm}` | 6px | Buttons, inputs, selects, chips — all app controls |
| `{rounded.md}` | 8px | Small panels, dropdown items |
| `{rounded.lg}` | 12px | Cards, message bubbles, modals, popovers |
| `{rounded.xl}` | 16px | Widget panel, large sheets |
| `{rounded.pill}` | 100px | Badges, segmented controls, system pills, marketing CTA |
| `{rounded.full}` | 9999px | Avatars, status dots, circular icon buttons |

The radius language is calm: 6px for anything you click or type in, 12px for containers you read, pills only for tags and toggles.

## Components

### Buttons

- **`button-primary`** — ink-black fill, white text, 6px radius (`{components.button-primary}`). The one primary action per view (Save, Send, Resolve). Hover: ink at 90% opacity.
- **`button-secondary`** — white fill, ink text, hairline border (`{components.button-secondary}`). The default for most actions.
- **`button-ghost`** — transparent, body-grey text; hover fills hairline-soft. Tertiary icon/tool actions.
- **`button-icon`** — 32px square, secondary styling, icon-only with tooltip/label.
- Destructive actions stay ghost/secondary by default and only turn error-red on the confirm button inside a modal — never as a page-level red button.

### Inputs & forms

- **`text-input`** — white fill, hairline border, 6px radius, ink text; focus = 2px ink ring (`{colors.focus}`) with no color change. Placeholder in faint. Labels are body-sm above the field, never floating.
- Selects follow the same chrome as inputs. Toggles/checkboxes are ink-filled when on.

### Navigation & sidebar

- **`app-sidebar`** — elevated white, right hairline. Workspace switcher at top (logo mark in an ink square/circle), section labels in mono eyebrow style, selected item = hairline-soft fill + ink text + 500 weight. Counts/badges are small grey pills, not colored.
- Nav icons are 16px, body-grey, and never filled with accent color; the active icon turns ink.

### Conversation list

- **`conversation-row`** — white row, bottom hairline. Channel icon + inbox name in mono eyebrow style, contact name in heading-sm, preview in body text truncated to one line, timestamps in mute.
- Meta marks are typographic, not colorful: priority as `!`/`!!`/`!!!` glyphs (mute → ink → error-red only at urgent), unread as a small ink-filled count pill, mentions with a lock/at glyph.
- **`conversation-row-active`** — hairline-soft fill + 2px ink left bar. Selection never uses a hue.
- Label chips: white, hairline border, body-sm text, with a 8px label dot — the dot is the only place label color appears, and it stays small and muted.

### Messages & composer

- **`message-agent`** — ink fill, white text, 12px radius, bottom-right tail by alignment (not shape). Timestamps inside at 11px/60% white.
- **`message-customer`** — hairline-soft fill, ink text, left-aligned, small grey avatar.
- **`message-note`** — elevated white, hairline border, 12px radius, preceded by a mono eyebrow row: lock icon + "PRIVATE NOTE" + author + time. Notes are distinguished by their label and border, never by a tinted fill, so they can't be mistaken for customer-visible messages.
- **`system-pill`** — centered hairline-soft pill, mute body-sm text ("assigned to…", "set priority to…").
- **`composer`** — elevated surface, top hairline. Segmented Reply/Private Note control (selected = ink pill, white text; unselected = transparent). Formatting toolbar in mute icons. Canned-response picker and AI suggestions appear as popovers (Level 2), never inline color.
- Avatars are greyscale initial tiles: a rotating neutral grey (from the ink/hairline ladder) with white/ink initials — never per-person rainbow colors. Online presence is one small success-green dot.

### Panels, modals & widget

- **`detail-panel`** — canvas fill, left hairline; sections separated by hairlines with heading-sm titles. Form controls inside follow input/button specs (assigned agent/team selects, priority select, label chips with add/remove).
- **`modal-card`** — elevated white, 12px radius, Level-2 shadow, 24–32px padding. Title in heading-md, actions bottom-left primary / right secondary pairs avoided — primary action is rightmost.
- **`widget-panel`** — the customer-facing chat: elevated white, 16px radius, Level-2 shadow. Header is ink fill with white text (the one place a full black band is used), visitor bubbles ink, agent bubbles hairline-soft. Entry button is a black pill.

### Badges & tags

- **`label-chip`** — white, hairline border, 6px radius, body-sm. Status counts are hairline-soft pills with mute text; the active tab count may use ink fill.

## Dark mode

Dark mode keeps the same structure and ladder, inverted:

- Canvas `#0a0a0a`, elevated surfaces `#171717`, ink `#ededed`, body `#a1a1a1`, hairlines `#262626` / soft `#1f1f1f`.
- Primary buttons invert (soft-white fill, black text) so the primary action keeps the same contrast role.
- Agent bubbles become soft-white fill with black text; customer bubbles become `#262626` with soft-white text; private notes keep hairline + eyebrow treatment on `#171717`.
- Semantic colors stay the same hex values; they read identically at small sizes on dark surfaces.

## Motion

- Transitions are functional and short: 150ms ease-out for hover/fill changes, 200ms for panel/modal entry. Nothing bounces, nothing loops.
- Respect `prefers-reduced-motion`: disable non-essential transitions entirely.
- New-message arrival is a fade/translate of a few px — never a color flash.

## Do's and Don'ts

### Do

- Build every surface from the ink/canvas/hairline ladder; let type and whitespace carry the hierarchy.
- Use ink-black for the single primary action and for selection; use hairline-soft for hover and selected-row washes.
- Distinguish message kinds by fill tone + mandatory labelling (note eyebrow + lock), not by hue.
- Keep avatars, icons, and badges greyscale; spend the semantic palette only on tiny status dots and validation text.
- Set headings at 600 with tight negative tracking; label metadata inside the product with uppercase mono, never as a kicker above a heading.
- Give every interactive element a visible 2px ink focus ring.

### Don't

- Don't fill buttons, bubbles, headers, or panels with chromatic brand colors — ink black is the primary fill.
- Don't use colored avatars, colored sidebar items, or rainbow label fills; label color lives only in an 8px dot.
- Don't set body copy in pure black `#000000` or metadata in faint grey — step down deliberately: ink → body → mute.
- Don't pile on shadows; default is flat hairline, floating surfaces get the layered whisper stack.
- Don't tint private notes yellow (or any hue) — the eyebrow label and lock icon are the signal.
- Don't add helper labels above headings — no eyebrow pills, kicker captions, or badge-style section labels (e.g. "Free · Open source", "Omnichannel"). Headings stand on their own; mono is for data inside the product, not decoration above a headline.
- Don't round app controls into pills; pills are for badges, segmented controls, and the widget entry only.
- Don't add decorative gradients or imagery to product surfaces; if a surface needs emphasis, use ink fill or a hairline.
