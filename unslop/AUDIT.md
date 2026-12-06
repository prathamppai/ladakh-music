# Audit: ladakh-music

## Surfaces and Color
- **Gold gradient glow shadows on play buttons** (`App.css:307-316, 330-333`) → Remove, use surface steps and hairlines for depth
- **Radial gold color wash behind hero** (`App.css:79-87`) → Remove, background stays neutral
- **Gold border on card hover** (`App.css:261`) → Replace with neutral hairline at 8% opacity
- **Gold gradient top border on music players** (`App.css:248-257`) → Remove or make neutral hairline
- **Glass cards with colored glow on hover** (`App.css:262-265`) → Plain raised surface with neutral hairline
- **Gradient text shadow on main title** (`App.css:144`) → Solid primary text color
- **Gold subtitle text** (`App.css:164`) → Secondary or muted text role from neutral ramp
- **Progress fill with gold gradient and glow** (`App.css:406-410`) → Accent only on the one thing that matters; remove glow
- **Volume fill with gold gradient** (`App.css:524-525`) → Neutral with accent only on active element

## Type
- **Cormorant Garamond weight 700 imported but used at 300-400** (mostly fine, but 700 available) → Keep weights 400-500, drop 600-700
- **Uppercase badge with wide tracking** (`App.css:116-117`) → Sentence case, normal tracking
- **Too many sizes across scales** (clamp values vary widely) → Consolidate to type scale
- **Italic used for emphasis in descriptions** (`App.css:163, 285`) → Color/weight instead
- **Hero subhead at clamp(1.25rem, 3vw, 1.75rem) gold** → Secondary text role, proper size from scale

## Icons
- **Pulsing badge dot** (`App.css:124-135, :129`) → Remove looping animation; static indicator if needed
- **SVG icons are good (not emoji), but play button has scale hover** (`App.css:313-317`) → Color/surface change only, tiny press scale
- **Volume icons** (good, line icons)

## Spacing
- **Arbitrary padding values**: `4rem`, `6rem`, `2.5rem`, `2rem`, `1.25rem`, `0.625rem`, `0.5rem` — some not on 4px grid → Convert to 4px scale
- **Inconsistent gaps**: hero badge margin-bottom 2rem, main-title margin-bottom 1rem, intro-section gap 1.75rem, music-section gap 4rem → Standardize group/section spacing
- **Music player padding 2.5rem/2rem** → 24 or 32 (on 4px)
- **Progress container height 48px** → 48 is on 4px grid (good)
- **Play button 72px** → 72 is on 4px grid (good)
- **Volume button 40px, slider 120px** → 40 is on 4px, 120 is on 4px (good)

## Copy
- **"THE SOUL OF LADAKH"** — Could fit any Himalayan region; not specific to this archive
- **"Where the mountains touch the sky"** — Generic, could be any mountain landscape
- **"Digital Archive"** badge — Generic label
- **"Two compositions inspired by the roof of the world"** — "Roof of the world" is a cliché
- **Footer: "A digital celebration of Ladakh's landscape, culture and music."** — Vague, no specific value prop
- **No exclamation marks found** (good)
- **No fake data** (good — real track titles and descriptions)

## Components
- **Pulsing badge dot** → Remove
- **Hover scale on music player cards** (`App.css:260`) → Surface step only
- **Hover scale on play button** (`MusicPlayer.jsx:145-146`) → Press scale only (0.97-0.98)
- **Music players as glass cards with gold accents** → Plain raised cards, neutral with one accent moment
- **Progress handle with spring animation** → Simple opacity transition
- **Volume slider with spring animation** → Simple opacity transition

## Visuals
- **Hero photograph with gradient overlays and gold radial wash** → Let the photograph speak; fade edges to page background
- **No product preview moment** — The music players ARE the product preview, which is good, but they're styled as glass cards with gold rather than letting the album art or a rendered object be the moment
- **Gold gradient line under main title** (`App.css:149-157`) → Remove decorative gradient line

## Motion
- **Pulsing badge dot (infinite loop)** → Remove
- **Parallax on background image** (`App.jsx:25, 34`) → Static layout
- **Multiple entrance animations from different directions** (y: 40, y: 30, x: -20, scale: 0.8) → One short fade + rise with small stagger
- **Spring animations on progress/volume handles** (`MusicPlayer.jsx:191, 240`) → Simple ease-out
- **Hover scale on cards and play button** → Press scale only
- **transition-all not used** (good), but many individual transitions → Consolidate to color, background, border, opacity, transform

## Landing Hero
- **Badge above headline** → Remove or quiet text
- **Headline could fit another product** → Specific to this archive
- **Gold gradient line under headline** → Remove
- **Stacked centered layout** → Asymmetric split or text over product view
- **Parallax background** → Static

## Template Check
- If you swapped "Ladakh" for "Tibet" or "Bhutan", the screen would still fit → Push direction harder in copy, visual, signature detail