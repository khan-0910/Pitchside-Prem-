---
name: Pitchside
description: Premier League predictions, player comparisons and values, each one showing how it was worked out.
colors:
  accent: "#09663a"
  card-yellow: "#ffd400"
  grass: "#0c6e3c"
  grass-band-dark: "#0b6738"
  grass-band-light: "#0e7842"
  tunnel: "#050806"
  scoreboard-black: "#050706"
  scoreboard-rim: "#1b1f1d"
  ink: "#0f1512"
  muted: "#48524c"
  chalk: "#ffffff"
  page: "#dff2e6"
  surface: "#eef9f1"
  sunken: "#cfe9d8"
  line: "#b9dcc6"
  tint-peach: "#fde4d6"
  tint-peach-surface: "#fff1e8"
  tint-lilac: "#e8e0f8"
  tint-lilac-surface: "#f3eefc"
  tint-butter: "#fbefc4"
  tint-butter-surface: "#fdf6dc"
  tint-sage: "#e1ebd2"
  tint-sage-surface: "#eff5e4"
  tint-periwinkle: "#dce2fa"
  tint-periwinkle-surface: "#ebeffd"
  tint-sand: "#f3ead9"
  tint-sand-surface: "#f9f3e7"
  gold: "#6f5300"
  amber: "#7f4800"
  alert: "#ad1f1a"
  chart-green: "#0b7a43"
  draw-grey: "#b9c1bb"
  race-ucl: "#a9e3b9"
  race-uel: "#b4d8f7"
  race-title: "#fbdd8c"
  race-europe: "#d6cbf6"
  race-survival: "#fdd2b8"
  race-drop: "#f6aeb0"
typography:
  display:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2.2rem, 4.5vw, 5.2rem)"
    fontWeight: 900
    lineHeight: 0.94
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3.1rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.05
  body:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-dashboard:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
  numeric:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontWeight: 600
    fontFeature: "'tnum' 1, 'lnum' 1"
    fontVariation: "'wdth' 75"
  led:
    fontFamily: "ui-monospace, Cascadia Code, Menlo, monospace"
    fontWeight: 600
    letterSpacing: "0.08em"
rounded:
  hairline: "2px"
  tile: "3px"
  sm: "4px"
  nav: "5px"
  md: "6px"
  lg: "10px"
  card: "14px"
  board: "16px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  board: "1.35rem"
  sheet: "clamp(1.1rem, 2vw, 1.75rem)"
  band-x: "7vw"
  band-y: "80px"
  band-y-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1.15rem"
    height: "2.75rem"
  button-primary-on-grass:
    backgroundColor: "{colors.card-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1.15rem"
    height: "2.75rem"
  button-primary-disabled:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.muted}"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1.15rem"
    height: "2.75rem"
  button-ghost-on-grass:
    textColor: "{colors.chalk}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1.15rem"
    height: "2.75rem"
  button-ghost-on-grass-hover:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.35rem 0.7rem"
    height: "2.5rem"
  board:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.board}"
    padding: "{spacing.board}"
  sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.sheet}"
  ticket:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.95rem 1.05rem 1rem"
  nav-item:
    textColor: "{colors.chalk}"
    rounded: "{rounded.nav}"
    padding: "0 0.625rem"
    height: "2.5rem"
  nav-item-active:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
  led-board:
    backgroundColor: "{colors.scoreboard-black}"
    textColor: "{colors.card-yellow}"
    typography: "{typography.led}"
  player-card:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.card}"
    width: "320px"
    height: "448px"
---

# Design System: Pitchside

## Overview

**Creative North Star: "The Matchday Programme"**

Pitchside is a football ground on matchday, told in two registers that share one system. The cover is night: a near-black tunnel, floodlit haze, a pack that bursts and a real player walking out on a holographic card. Inside is the programme itself: printed team sheets and boards in pastel paper, ink text, a pitch-green accent, every number set in tabular figures and every prediction showing its own arithmetic. Grass is the hinge between them. The homepage journey, the dashboard sidebar and the mobile menu all stand on the same mown-stripe grass, and anything placed on it reads white with scoreboard yellow as its highlight.

Every material is borrowed from the ground, never from software: chalk lines, LED advertising boards, split-flap departure boards, match tickets with torn stubs, shirt colours, the ball. Club identity arrives only through shirt colours and three-letter codes, because crests, logos and player photographs are not available to the product. Density is programme-like rather than terminal-like: generous bands on the homepage, compact firm tables in the dashboard. Motion is reserved for a football moment or a change in the data.

Dark neon was rejected by the user as vibe coded; white dashboard backgrounds were rejected in favour of pastels.

**Key Characteristics:**
- One family, Archivo Variable, in three widths: expanded italic 900 for shouts, normal for reading, condensed for numbers.
- Colours are named by job and flipped by scope: the same component reads ink-on-paper on a pastel and white-on-grass on the pitch.
- Night stadium for the homepage cover (tunnel, grass, chalk, scoreboard yellow); pastel paper per section inside the dashboard.
- Live data appears as lit yellow digits on black panels; club colours live only inside cards and club marks.
- Paper lying on grass casts a shadow; boards on pastel paper are flat.

## Colors

The palette is the game's own: grass, chalk, ink, a yellow card, pitch green, and a pastel programme stock that changes colour by section.

### Primary
- **Pitch Green** (accent): the action and emphasis colour on paper. Primary buttons, focus rings, the leading value in a probability strip, upward table moves, the "Live" status dot.
- **Scoreboard Yellow** (card-yellow): the accent on grass and at night. It replaces Pitch Green automatically inside any grass scope: the primary button turns yellow with ink text, focus rings turn yellow. It is also the colour of every lit digit (LED boards, split-flap tiles, the clue scoreboard), the step numerals of "How a number gets here", and the role line on the player card.

### Secondary
- **Mown Grass** (grass, with grass-band-dark and grass-band-light): the stadium floor. A base green with alternating 150px mown bands running across the direction of travel and a fine fractal blade texture. Used for the homepage journey below the hero, the tunnel floor and pitch, the dashboard sidebar, the mobile header and the mobile menu.
- **Chart Green** (chart-green): the first data series in every chart (radar comparisons, model performance, value history) and the native checkbox tint. The second series is Ink.

### Tertiary
- **Pastel programme tints**: each dashboard route wears one tint, applied to the whole content column. Mint (the default page, surface, sunken, line) is Overview, Peach is Match Centre, Lilac is Player Lab, Butter is Transfer Intelligence, Sage is Models, Periwinkle is Data, Sand is Settings. On the homepage the sections below the walk-out use Night Panels instead: near-black stadium screens (#0a100c, a hairline at white 8%) with white text, scoreboard yellow as the accent and LED readouts for the key figure, on a pitch that darkens toward the stands. Match tickets stay paper there.
- **Table race colours** (race-ucl, race-uel, race-title, race-europe, race-survival, race-drop): solid pastel fills for whole league table rows by what that place is worth, with Ink text always. Places and fights use different hues so a reader can tell a secured spot from a live race.

### Neutral
- **Ink** (ink): all text on paper, the away segment of the probability strip, the player card ground, the homepage footer, text on yellow.
- **Muted Pitch Grey** (muted): secondary text, captions, table headers, placeholder text.
- **Chalk** (chalk): text and lines on grass, the active nav pill, the pitch markings and touchlines drawn down the homepage journey.
- **Tunnel Black** (tunnel): the night ground of the homepage hero and the colour the page paints before the app loads (also the browser theme colour). The tunnel walls run from near-black to a faint green-black.
- **Scoreboard Black** (scoreboard-black) with **Scoreboard Rim** (scoreboard-rim): the panel and 4px rim behind lit digits.
- **Page / Surface / Sunken / Line**: the four roles every tint redefines. Page is the column background, Surface the board and field fill, Sunken the hover and disabled fill, Line the chalk hairline between rows.
- **Draw Grey** (draw-grey): the draw segment of the probability strip and low percentile bars on the card back.

### Status
- **Gold** (gold), **Amber** (amber), **Alert** (alert): data source states Cached, Stale and Unavailable; Alert also marks a downward table move. On grass the status word stays white and only the dot carries the colour.

### Named Rules
**The Scope Flip Rule.** Colours are named by job, never by hue. A block that sits on grass takes the grass scope, which turns ink to white, muted to 82% white, the accent to Scoreboard Yellow and lines to 30% white; a sheet lying on the grass takes the paper scope back. Never hand-colour text white on grass; wrap it in the scope.

**The One Accent Per Ground Rule.** Paper uses Pitch Green, grass and night use Scoreboard Yellow. The two never compete on one surface.

**The Shirt Colours Stay in the Card Rule.** Club colours appear only inside the player card, shirt cards, club marks and the full-width club clue band of the walk-out. They never tint page chrome, buttons or sections.

**The Pastel Per Section Rule.** Each dashboard section wears exactly one tint, swapping page, surface, sunken and line together. Text stays Ink and the accent stays Pitch Green in every tint.

## Typography

**Display Font:** Archivo Variable, expanded and italic (with Arial Narrow, sans-serif)
**Body Font:** Archivo Variable (with system-ui, sans-serif)
**Label/Mono Font:** Archivo Variable condensed for figures; a monospace stack for LED boards

**Character:** One sports family stretched three ways. The expanded italic 900 is the shout from the terrace, the normal width does the explaining, and the condensed width carries scores and figures the way a kit number would.

### Hierarchy
- **Display** (900 italic, 125% width, clamp(2.2rem, 4.5vw, 5.2rem) on the hero, 0.94 line height, -0.025em): the homepage headline "THE GAME HAS A DATA SIDE.", the Pitchside wordmark, the walk-out clues (up to 11 to 13rem, sized from the longest word so they never clip), and the step numerals in "How a number gets here". Never body copy, never a dashboard heading.
- **Headline** (600, clamp(2rem, 3.4vw, 3.1rem), 1.05, -0.02em): homepage section questions such as "Who is likely to win the next match?", balanced wrapping.
- **Page Title** (600, 1.9rem): the one heading at the top of each dashboard page, with a muted intro under it.
- **Title** (600, 1.125rem): board headings in the dashboard, paired with a muted underlined "See all" link.
- **Body** (400, 16px, 1.5): the site default; the dashboard content column steps down to 15px. Homepage leads run at 1.05 to 1.125rem, medium weight, snug leading, held to about 34rem.
- **Label** (400, 0.875rem): captions, table headers, legends, data provenance notes, always in Muted.
- **Numeric** (600, condensed 75% width, tabular lining figures): big figures (similarity score, value gap, the probability strip), the substitution board, every table body.
- **LED** (600 monospace, 0.08em tracking, Scoreboard Yellow): results ticker, split-flap fixture board, the stat clue scoreboard.

### Named Rules
**The Three Widths Rule.** Expanded for shouts, normal for reading, condensed for numbers. Do not introduce a second family for display or body.

**The Shout Sparingly Rule.** The italic display is for the hero headline, the wordmark, walk-out clues and step numerals. Section and page headings stay upright 600.

**The Lit Digits Rule.** Live data that changes on its own (results, next fixtures, the pull's headline rank) is set in lit yellow on a black panel. Every other figure uses tabular numerals so columns line up and counting animations do not jitter.

## Layout

Two layouts. The homepage is a full-bleed, single-column journey: a pinned full-viewport hero (minimum 40rem tall), then one unbroken stretch of grass framed by two 3.5px chalk touchlines inset 3.5vw from each edge (8px on phones). Each homepage band is a max 82rem container with 7vw side padding and 80px vertical padding (112px from 1024px up), split 4 to 7 between a text column (question, muted lead, ghost button, max about 24rem) and a sheet. The hero places the tunnel mouth at 69% across on wide screens with the card centred in it and the headline bottom-left; below 1024px the mouth centres, rises to the upper third and the headline sits below.

The dashboard is a 16rem sticky grass sidebar beside a fluid content column from 1024px; below that, a 56px sticky grass header with a full-screen grass menu that slides in from the right. The content column holds a live score strip, then a max 76rem main area with 16, 24 and 32px side gutters by breakpoint and 24 to 32px vertical padding. Boards arrange in a responsive grid with 1.35rem internal padding.

Breakpoints follow Tailwind defaults (640, 768, 1024, 1536px); 1024px is the one that changes structure in both registers.

## Elevation & Depth

Mostly flat, with depth carried by tone and scope. Dashboard boards and tickets sit on their tint by colour alone (surface on page). The only shadows belong to physical objects lying on the grass or in the tunnel: the team sheet and the sealed pack. Depth at night comes from light, not shadow: the tunnel is drawn in true perspective toward a lit mouth, and floodlight beams fan out with a screen blend in the colour of the pull (yellow for the biggest values, cool white for mid, bronze for the rest).

### Shadow Vocabulary
- **Sheet on grass** (`box-shadow: 0 1px 1px rgb(0 40 20 / 0.25), 0 26px 50px -22px rgb(0 30 15 / 0.65)`): any pastel team sheet placed on the homepage grass. A tight contact edge plus a long soft green-black fall.
- **Pack in the tunnel** (`box-shadow: 0 24px 48px rgb(0 0 0 / 0.55)`): the sealed pack before it bursts.

### Named Rules
**The Paper on Grass Rule.** Only objects resting on grass cast shadows. Boards on pastel paper stay flat; hover is a tonal shift, not a lift.

**The Floodlight Only Glow Rule.** Blur and glow belong to stadium light: tunnel ceiling lights, floodlight beams and the burst flash. No glowing buttons, borders or text.

## Shapes

Small, firm corners on controls and generous ones on paper. Controls use a 4px corner (buttons, fields, legend keys), nav items 5px, tickets and shirt cards 6px, the player card, pack and team sheets 14px, dashboard boards 16px. Data marks are nearly square: probability strips 2px, split-flap tiles and skeletons 3px. Two silhouettes are signature: the match ticket, whose sides carry two 9px semicircular notches at two thirds of its height above a dashed tear line, and the mown-stripe grass panel. Chalk lines (1px at the Line colour, 1.5px dashed for ticket stubs) separate rows instead of boxes.

## Components

### Buttons
Firm and plain, like a referee's board.
- **Shape:** gently squared corners (4px), at least 2.75rem tall.
- **Primary:** accent fill with accent-ink text, weight 650, padding 0.5rem 1.15rem. On grass this resolves to Scoreboard Yellow with Ink text through the scope.
- **Hover / Focus:** hover brightens the fill by 8%; press nudges it down 1px; transitions run 140ms on the athletic ease. Focus is a 2px accent outline offset 2px, yellow on grass.
- **Disabled:** sunken fill, muted text, not-allowed cursor.
- **Ghost:** transparent with a 1px line border and ink text, weight 600; hover darkens the border to ink. On grass the border is white at 50 to 70% and hover fills chalk white with ink text.

### Cards / Containers
- **Board** (dashboard): surface fill on the tinted page, 16px corners, 1.35rem padding, no border, no shadow. Headed by a Title and an optional muted "See all" link.
- **Team sheet** (homepage): a tinted board on grass with 14px corners, the sheet shadow and responsive padding. It drops in once, from 70px below with a slight tilt, and settles flat.
- **Tactics board**: the "How a number gets here" steps are dark green cards (14px) that stack and pin over one another as you scroll, with a yellow display numeral.

### Inputs / Fields
- **Style:** surface fill, 1px line border, 4px corners, at least 2.5rem tall, inherited font.
- **Focus:** the global 2px accent outline. Hover darkens the border to muted.

### Navigation
- **Style:** grass sidebar with chalk text at 85%, 14px medium labels with 19px Phosphor icons. A 2px white rail runs down the right edge.
- **Active:** a white pill (5px) slides between items on a spring; the label turns ink and the icon fills. A ball rolls along the rail to the active item.
- **Mobile:** grass header with the wordmark and a menu button; the menu covers the screen and slides in from the right in 280ms.

### Player Card (signature)
A collectible card drawn as an SVG image with Archivo embedded, 5 by 7. Front: the club's main shirt colour as the field, the club code in expanded italic, a trim-colour disc with the player's initials, a diagonal ink panel holding the name, a yellow role line and six season numbers (minutes, goals, assists, xG, xA, value). Back: per-90 percentile bars against the player's position, green from the 70th percentile up. It tilts with a holographic shards sheen at 30% intensity and up to 12 degrees; a press flips it. With reduced motion it is a still image at full size.

### Pack Walk-out (signature)
The homepage hero. A sealed dark-green pack floats in the tunnel mouth, shakes, takes a sheen and bursts in the colour of the pull; three clues land full-screen in turn (position in display type, the club code on a full-width band in the club's colours with a trim stripe, the best per-90 rank on a scoreboard); then the card walks out of the haze while the grass floor runs past. "Open another pack" draws a new real player. Scrolling zooms through the mouth onto the pitch. Escape or a Skip control finishes the sequence; reduced motion shows the card and copy directly.

### LED and Split-flap Boards
The results ticker is a black strip with 4px rims top and bottom, carrying real scores in lit yellow that speed up and lean with scroll velocity, and pauses on hover or focus. The fixture board is a row of ink split-flap tiles (3px) with yellow characters cycling through the next fixtures.

### Probability Strip
The broadcast strip: three flush segments (home in accent, draw in Draw Grey, away in Ink) separated by 2px gaps, 10px tall (6px compact). The leading value is coloured accent. Segments slide from old to new values and never reset; the large version rolls its figures like a scoreboard.

### League Table
Small muted headers, firm rows divided by chalk lines, a quiet sunken hover. Rows in a race are filled solid with their race colour and keep Ink text; a legend of 0.9rem keys sits below. The table opens as it stood before the latest matchweek, then clubs slide to their current places while numbers count on, with green or red caret arrows for moves.

### Match Ticket
A ticket with notched sides and a dashed stub, page-coloured on its board (surface-coloured when white is requested). It lifts 3px on hover.

### Status Pill
A dot plus a word: Live (accent), Cached (gold), Stale (amber), Unavailable (alert), or a muted Offline for optional sources. On grass the word stays white and the dot carries the meaning.

## Do's and Don'ts

### Do:
- **Do** wrap anything placed on grass in the grass scope and any paper on grass in the paper scope, so text, accent, line and focus colours flip together.
- **Do** give each dashboard section its own tint and keep Ink text and the Pitch Green accent constant across tints.
- **Do** set every figure in tabular lining numerals, and live, self-updating data in lit Scoreboard Yellow on a black panel.
- **Do** show clubs by shirt colours and three-letter codes only.
- **Do** keep the italic expanded 900 display for the hero headline, the wordmark, walk-out clues and step numerals.
- **Do** use the athletic ease (fast off the mark, soft landing) for state changes, and give every animation a reduced-motion path that keeps all content.
- **Do** separate rows with chalk lines rather than boxing each item.

### Don't:
- **Don't** use white backgrounds for dashboard sections; the pastel tints replace them.
- **Don't** use dark neon styling (glowing accents on black, neon outlines); the user rejected it as vibe coded. Night belongs to the homepage tunnel only, lit by floodlights.
- **Don't** use player photographs, club crests or league logos.
- **Don't** put club colours on page chrome, buttons or section backgrounds.
- **Don't** put Pitch Green and Scoreboard Yellow on the same surface as competing accents.
- **Don't** add shadows to boards on paper or glows to controls; only objects on grass cast shadows, and only stadium light glows.
- **Don't** add tracked uppercase eyebrow labels above headings; tracking belongs to LED type and the stat keys on the player card.
- **Don't** animate anything that is not a football moment or a change in the data.
