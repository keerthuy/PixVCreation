# PixV Creations — Studio Showcase Website

> **Your Story ~ Our Vision**  
> Photography, Videography & Heirloom Photo Albums · Point Pedro, Jaffna, Sri Lanka

## Tech Stack
- **Next.js 16 (App Router)** + **TypeScript** (`output: 'export'`, static HTML/CSS/JS)
- **Tailwind CSS v4** (`@theme inline` design tokens in `src/app/globals.css`)
- **Motion** (`motion/react`) for UI transitions, preloader, header hide/show, custom cursor, magnetic buttons, category filter layout, shared-element lightbox (`layoutId`), services spring preview, and testimonial slider
- **GSAP + ScrollTrigger + SplitText** (`@gsap/react` `useGSAP`) for scroll progress, masked line reveals, clip-path image reveals, parallax, velocity-reactive marquee, and background transitions
- **Lenis** for smooth scrolling synced with GSAP `ScrollTrigger`

## Local Development

```bash
npm install
npm run dev
```

## Updating Content & Images

1. **All text, services, portfolio items, testimonials, and social links** live in one typed file:  
   `src/data/content.ts` — search for `[TODO:` to see every placeholder waiting for real studio content.
2. **Images**: Replace the placeholder SVGs in `public/images/placeholders/` with pre-compressed `.webp` files in `public/images/` and update the `src` paths in `src/data/content.ts`.
3. **Studio Gear Photos & Specs**: All 5 gear items live in `GEAR_ITEMS` inside `src/data/content.ts`. By default each renders a minimal `#C9A66B` stroke SVG from `src/components/gear/`. To swap in a real transparent PNG/WebP product photo, drop it in `public/images/gear/` and set the item's `image` field (e.g. `"/images/gear/sony-a7-iv.webp"`).
4. **Contact Form**: Set `NEXT_PUBLIC_FORM_ENDPOINT` in `.env.local` to your Formspree (`https://formspree.io/f/your_id`) or Web3Forms (`https://api.web3forms.com/submit`) endpoint.

## Static Export & Deployment

Build the static site into `out/`:

```bash
npm run build
```

Deploy the generated `out/` folder to:
- **Vercel**: Connect the repository; set `NEXT_PUBLIC_FORM_ENDPOINT` in Environment Variables (Next.js static export is auto-detected, or set Output Directory to `out`).
- **Netlify**: Build command `npm run build`, Publish directory `out`, and add `NEXT_PUBLIC_FORM_ENDPOINT` in Site Environment Variables.
- **GitHub Pages**: Upload/publish the `out/` directory (include an empty `.nojekyll` file in `public/` if using a custom action so `_next/` assets are served).
