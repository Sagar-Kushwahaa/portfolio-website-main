# Portfolio Design System

The portfolio uses an editorial résumé layout. Type and whitespace distinguish work history, qualifications, and projects. Burgundy signals the name, important actions, and timeline markers.

## Foundations

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#FAF7F1` | `#191717` |
| Surface | `#FFFDF8` | `#231F20` |
| Primary text | `#211E1D` | `#F6F0E9` |
| Secondary text | `#5E5552` | `#C8BCB7` |
| Accent and focus | `#842E40` | `#F0A6B0` |
| Divider | `#D8CBC2` | `#504247` |
| Interactive border | `#96877F` | `#938187` |

The CSS tokens live in [src/index.css](src/index.css). Display type uses Georgia with a system serif fallback. Body type uses the system sans-serif stack to eliminate font downloads. The spacing scale is 4, 8, 12, 16, 24, 32, 48, 64, and 96 px. Page content is capped at 72 rem and reading sections stay close to 65 characters per line.

## Page and component patterns

| Pattern | Usage and states |
| --- | --- |
| Site header | The desktop navigation becomes a native disclosure below 42 rem. Keep focus on the menu toggle after Escape and move focus to the destination after selecting a section. |
| Page container and section heading | Stack on narrow screens. On wider screens, align the serif section heading beside the content column. Preserve the same reading order across breakpoints. |
| Portrait | Center the circular portrait above the name on phones. Keep it above the About copy in the right column on larger screens. Default to grayscale and reveal color on hover on pointer devices. Ship responsive, metadata-free WebP files. |
| Hero actions | Use a primary solid button for the CV and an outlined secondary button for contact. Hover and active states change color. Show a two-pixel keyboard focus outline. |
| Experience and qualifications | Use one timeline per employer and simple rows for credentials. Allow date and result blocks to wrap below the title when space is limited. |
| Project preview | Keep aspect ratio and visible titles. Label Demo and Source links for the project they open. Thumbnails load as needed. |
| Contact fields | Keep labels above the fields. Use native validation, a visible focus outline, a disabled submit control during delivery, and an announced status with a retry path on failure. |
| Theme toggle | Follow system preference until the visitor selects a theme. Retain the selection when storage is available. Icon controls use a 44 px target and an accessible name. |

## Review

Review 360, 768, and 1440 px in both themes and confirm 320 px reflow. Follow the keyboard path from the skip link through navigation, CV, projects, and contact. Check long names, active and disabled controls, successful and failed contact delivery, and reduced motion. Use [No Slop UI](skills/no-slop-ui/SKILL.md) for the rendered visual review.
