# Portfolio design

**Direction**

Ankit Kumar’s portfolio uses a bold editorial system: red, black and paper, oversized Archivo typography, IBM Plex Mono utility labels, square-cornered buttons, hard black rules and offset card shadows. Do not use yellow or amber. The existing projects and live services are the proof; keep the interface direct and high contrast.

**Surfaces**

Visual tokens live in `app/reference.css`; implementation and component styles live alongside the existing sections. The header is a black utility strip, the Hero and Contact use red, Work and About use paper, the four-habits section is black, and the footer is black. Dark mode keeps this palette while shifting paper to its darker equivalent. Navigation highlights and text selection use paper; open-source status dots use neutral gray.

Project cards use a white surface, 3px black outline and offset black shadow. Two projects sit side by side on desktop and stack on mobile. Project-specific artwork remains inside the card. Project details and the full collection use the same border, paper and red vocabulary.

**Type and layout**

- Archivo Black for display, Archivo for reading and controls, IBM Plex Mono for utility labels, status, and technology metadata.
- The homepage follows the supplied reference’s order: service proof in the Hero, projects, four principles, skills and biography, then direct contact and the working form.
- Use full-bleed section color, an even content grid, square actions, visible focus and comfortable mobile wrapping.
- Preserve project links, live service URLs, counts, contact details, SEO metadata and functional navigation.

**Motion and interaction**

Keep the existing project-artwork interactions, visible link states, accessible project filters and reduced-motion support. No Hero system model or system selector.

**Identity and content**

Use the full name Ankit Kumar and alias deblomper. Keep factual project descriptions and open-to-work state sourced from project data. The contact form continues to submit through the existing API.
