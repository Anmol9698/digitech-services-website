# DigiTech Services Limited — Agency Website

A premium Next.js portfolio/agency website for DigiTech Services Limited.

## Included
- Responsive homepage
- DigiTech logo asset
- Services section
- Portfolio section with project cards
- Project detail modal
- Process section
- Industries section
- Contact/enquiry form UI
- WhatsApp CTA
- Smooth scroll + reveal animations
- Mobile navigation
- No icon/font packages required

## Run locally

Requirements: Node.js 18.18+ (recommended Node 20+)

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Important customizations

Open `app/page.js` and update:
- Portfolio project names/descriptions/tags
- WhatsApp number in the link
- Services
- Industry list
- Contact form handling

The contact form currently prevents the default submit because a backend endpoint has not been connected yet.

## Portfolio images

The current project previews are CSS mockups so the website works immediately.
Replace the preview area with real screenshots of your completed projects when you have them.

## Globe imagery

The Earth day map is by [Solar System Scope](https://www.solarsystemscope.com/textures/) and is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The homepage applies lighting to the texture and uses it as the static globe fallback.
