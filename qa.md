# QA - Rob McClure Remodeling

## Source Audit

- Facebook share resolved and verified as `Rob McClure Remodeling | Plum PA`.
- Phone verified from BuildZoom contractor listing: `(412) 758-6665`.
- Address verified from BuildZoom contractor listing: `592 Windy Hill Dr, Plum, PA 15239`.
- Contractor evidence verified from BuildZoom: `Robert R McClure Home Improvements`, employee `Robert Mc Clure`, HIC `PA101590`.
- Services verified from Facebook/Open Graph snippets and contractor listing: kitchen remodeling, bathroom remodeling, tub-to-shower work, flooring, tile, custom shelving and general remodeling.
- No public email verified; site uses phone-first contact and does not invent `mailto:`.
- Written testimonial text/names were not accessible; no testimonial cards are shown.

## Asset Audit

- Real Facebook profile image used.
- Real Facebook bathroom/tub-to-shower image used.
- Real Facebook kitchen remodel image used.
- Project images are portrait and used in portrait/tall frames to avoid bad crops.
- No generated project images are used.

## QA Result

- `npm run build` - PASS
- `npm run build:github` - PASS
- `.nojekyll` added to static export - PASS
- Forbidden phrase/template scan - PASS
- One H1 / one primary form / no embedded Google map by design - PASS
- No fake email or testimonial cards - PASS
- Image dimension check - PASS
- Desktop hero/form screenshot - PASS
- Mobile hero/form screenshot - PASS
- Gallery crop/movement screenshot - PASS
- Generated hero background recorded as atmosphere only - PASS
- GitHub Pages deployment and live checks - pending
