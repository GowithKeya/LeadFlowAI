---
name: LeadFlow AI Design System
colors:
surface: '#faf8ff'
surface-dim: '#d2d9f4'
surface-bright: '#faf8ff'
surface-container-lowest: '#ffffff'
surface-container-low: '#f2f3ff'
surface-container: '#eaedff'
surface-container-high: '#e2e7ff'
surface-container-highest: '#dae2fd'
on-surface: '#131b2e'
on-surface-variant: '#464554'
inverse-surface: '#283044'
inverse-on-surface: '#eef0ff'
outline: '#767586'
outline-variant: '#c7c4d7'
surface-tint: '#494bd6'
primary: '#4648d4'
on-primary: '#ffffff'
primary-container: '#6063ee'
on-primary-container: '#fffbff'
inverse-primary: '#c0c1ff'
secondary: '#006c49'
on-secondary: '#ffffff'
secondary-container: '#6cf8bb'
on-secondary-container: '#00714d'
tertiary: '#6b38d4'
on-tertiary: '#ffffff'
tertiary-container: '#8455ef'
on-tertiary-container: '#fffbff'
error: '#ba1a1a'
on-error: '#ffffff'
error-container: '#ffdad6'
on-error-container: '#93000a'
primary-fixed: '#e1e0ff'
primary-fixed-dim: '#c0c1ff'
on-primary-fixed: '#07006c'
on-primary-fixed-variant: '#2f2ebe'
secondary-fixed: '#6ffbbe'
secondary-fixed-dim: '#4edea3'
on-secondary-fixed: '#002113'
on-secondary-fixed-variant: '#005236'
tertiary-fixed: '#e9ddff'
tertiary-fixed-dim: '#d0bcff'
on-tertiary-fixed: '#23005c'
on-tertiary-fixed-variant: '#5516be'
background: '#faf8ff'
on-background: '#131b2e'
surface-variant: '#dae2fd'
typography:
headline-xl:
fontFamily: Geist
fontSize: 48px
fontWeight: '700'
lineHeight: '1.1'
letterSpacing: -0.03em
headline-lg:
fontFamily: Geist
fontSize: 32px
fontWeight: '600'
lineHeight: '1.2'
letterSpacing: -0.02em
headline-md:
fontFamily: Geist
fontSize: 24px
fontWeight: '600'
lineHeight: '1.3'
body-lg:
fontFamily: Inter
fontSize: 18px
fontWeight: '400'
lineHeight: '1.6'
body-md:
fontFamily: Inter
fontSize: 16px
fontWeight: '400'
lineHeight: '1.5'
body-sm:
fontFamily: Inter
fontSize: 14px
fontWeight: '400'
lineHeight: '1.5'
label-md:
fontFamily: Geist
fontSize: 14px
fontWeight: '600'
lineHeight: '1.2'
label-sm:
fontFamily: Geist
fontSize: 12px
fontWeight: '500'
lineHeight: '1.2'
letterSpacing: 0.02em
headline-lg-mobile:
fontFamily: Geist
fontSize: 28px
fontWeight: '700'
lineHeight: '1.2'
rounded:
sm: 0.25rem
DEFAULT: 0.5rem
md: 0.75rem
lg: 1rem
xl: 1.5rem
full: 9999px
spacing:
container-max: 1440px
gutter: 1.5rem
margin-mobile: 1rem
sidebar-width: 240px
card-padding: 1.5rem
stack-gap: 1rem
Brand & Style
This design system is engineered for an AI-centric sales automation environment. It prioritizes a sense of "intelligent clarity"—balancing high-density data visualization with sophisticated, breathable aesthetics.
The style is Modern Corporate with Glassmorphic accents, characterized by:
Intelligent Flow: Use of soft gradients and "flow" lines to represent the movement of data and leads.
Precision Glassmorphism: Subtle background blurs and translucent surface treatments to imply depth without sacrificing legibility.
High-Performance Tone: A professional, tech-forward aesthetic that feels reliable enough for enterprise finance yet agile enough for a startup.
State-Driven Visuals: Heavy reliance on color-coded "states" (e.g., Qualified, Engaged) to provide instant cognitive feedback.
Colors
The palette is anchored in deep indigos and violets to represent intelligence and technology, contrasted against a functional "Success Green" for lead qualification.
Primary (Indigo): #6366f1. Used for primary actions, active navigation states, and brand-defining accents.
Secondary (Qualified Green): #10b981. Specifically reserved for "Qualified" lead states, growth metrics, and positive success indicators.
Tertiary (Violet): #8b5cf6. Used for secondary metrics, "Conversations" data, and AI-powered feature highlights.
Neutral (Slate/Navy): #0f172a. Used for deep-background sidebars, primary text in light mode, and structural elements.
Functional Backgrounds: Light mode uses #F8FAFC (Slate 50) for canvas backgrounds, while dark mode utilizes #020617 (Slate 950).
Typography
The system utilizes a dual-font strategy. Geist provides a technical, geometric edge for headlines and labels, reinforcing the AI/developer-centric nature of the product. Inter is used for body copy to ensure maximum legibility at high densities.
Weight Hierarchy: Bold weights (700) are reserved for primary marketing headlines. Semi-bold (600) is the workhorse for dashboard headers and metric labels.
Tight Kerning: Headlines use slightly negative letter-spacing to feel more "locked-in" and professional.
Metric Emphasis: Numbers in dashboards should use Geist Medium/Semi-bold for a crisp, tabular feel even without monospacing.
Layout & Spacing
This design system uses a Flexible Fluid Grid with specific sidebar and main-content constraints.
The Dashboard Shell: A fixed-width left sidebar (72px collapsed, 240px expanded) paired with a fluid main content area.
Rhythm: An 8px base unit drives all spacing. Dashboard cards typically use 24px (1.5rem) internal padding.
Stacking: Vertically stacked components in lead lists use a 12px or 16px gap to maintain high information density without clutter.
Breakpoints:
Desktop: 12-column grid.
Tablet: 6-column grid, sidebar collapses to icon-only.
Mobile: 1-column grid, sidebar moves to a bottom nav or hamburger menu.
Elevation & Depth
Visual hierarchy is established through Tonal Layering and Glassmorphism rather than traditional heavy shadows.
Surface Levels:
Level 0 (Base): The canvas color (#F8FAFC).
Level 1 (Cards): White or #FFFFFF with a 1px border (#E2E8F0).
Level 2 (Modals/Popovers): White with a subtle backdrop blur (12px) and a soft, diffused shadow (0 10px 15px -3px rgba(0,0,0,0.05)).
Glassmorphic Accents: Secondary navigation elements or information tooltips use 20% opacity white with a 16px blur effect.
Borders: Instead of drop shadows, use 1px solid borders in a slightly darker shade of the background to define container boundaries.
Shapes
The shape language is "Sophisticated Softness."
Primary Containers: Dashboard cards and main UI blocks use a 16px (rounded-xl) radius.
Interactive Elements: Buttons and input fields use a 12px (rounded-lg) radius.
Small Components: Chips and tags use an 8px (rounded-md) radius or a full pill shape for status indicators.
Consistency: Never use sharp 0px corners; every element must have a degree of curvature to maintain the approachable, modern brand personality.
Components
Buttons
Primary: Solid indigo (#6366f1) with white text. High-contrast, 12px corner radius.
Secondary: Ghost style with indigo border or light indigo tint background.
AI Action: Gradient background (Indigo to Violet) with a "sparkle" icon.
Cards (The "Flow" Card)
Dashboard Metrics: White background, 1px grey border, 16px radius. Feature a mini-sparkline graph at the bottom using the primary or secondary color.
Pipeline Cards: Use subtle pastel backgrounds (e.g., 5% opacity of the state color) to denote status.
Input Fields
Default: Light grey stroke (#CBD5E1), 12px radius, Inter 14px text.
Focus: 2px indigo border with a soft glow (3px spread).
Chips & Tags
Status Tags: Pill-shaped, using 10% opacity of the status color for the background and 100% opacity for the text and icon.
Navigation
Sidebar: Dark navy (#0f172a). Icons should be thin-stroke (2px) and monochromatic, turning primary indigo when active. Use a subtle vertical glow line on the left of the active item.

## Editorial refresh (local design review)

A clean cool-white studio-inspired landing page with large sans-serif type, a floating navigation bar, a subtle dotted background and blue action controls. Product workflow is the visual feature rather than neon effects. Light feature, pricing, FAQ and roadmap cards use subtle borders; dark product walkthroughs retain high contrast. The workspace uses tighter card spacing, a responsive sidebar, a collapsed demo controller, and honest labels for illustrative trends. Preserve functional navigation and demo controls. No new dependencies.
## Premium preview design (January 2027)

The marketing and overview workspace preview use warm paper, ink navy, restrained slate-blue accents and a single primary workspace action. Desktop marketing uses a 12-column grid, mobile uses a four-column flow. Dashboard totals and pipeline/source distributions are calculated from the actual session records; static landing previews are explicitly illustrative. No sample outcome is presented as actual customer evidence.

The narrative moves from scattered conversations to a connected lead record and a clear next action; the user-controlled workflow explains each stage without replacing scrolling or hiding information. Scroll reveals are an original, small React + IntersectionObserver + Web Animations implementation inspired by [React Bits Animated Content](https://reactbits.dev/animations/animated-content). No React Bits paid content, GSAP, or new dependencies are added. All copy stays visible without JavaScript and when reduced motion is requested.

Demo mode remains gated by NEXT_PUBLIC_LEADFLOW_DEMO=1. No integrations, credentials, live requests, or purchases are enabled in the public preview. See tests/frontend/README.md for the browser regression command. The existing lockfile audit and old Next lint script are separate release-readiness tasks.


## Clay-selected alternate (January 2027)

Reference: [Clay homepage](https://www.clay.com/) and [2026 design rationale](https://www.clay.com/blog/new-homepage-2026). The selected approach explains a connected system using an original, illustrated lead-machine metaphor, not Clay’s source or its artwork: sample intake, qualification, lead record and a follow-up review. A centered heading sits above a full-width data-flow canvas, a dark workflow workspace and varied editorial capability sections. Mobile uses a legible 2x2 stage layout. All figures and outcomes are labeled fictional/illustrative and nothing is sent.

Motion engine: Anime.js 5.1.0 (Julian Garnier, MIT, package/license distributed by npm). Pinned with dependency lock and install scripts disabled. It moves the SVG data token in the local sample; existing lightweight scroll reveals remain progressive, and motion is skipped for reduced-motion users. The new package has no reported audit finding; the pre-existing dependency audit remains open for release readiness.
