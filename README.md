# The Creative Shelter

> *A little shelter for big ideas.*

An interactive, editorial graphic design portfolio inspired by an animal shelter, built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS**, and **Motion**.

---

## Features

- **Alternating Light / Dark / Orange Editorial Rhythm**: Warm Cream (`#FFF5E6`), Charcoal (`#202020`), Soft Black (`#141414`), and Shelter Orange (`#FF7A30`) connected by organic SVG section boundaries.
- **Custom Interactive Cat Cursor (`CatCursor` + `CursorStateManager`)**:
  - Original minimalist 40px SVG cat face with four reactive emotional states: **Normal** (occasional blinks), **Happy** (curved eyes + smile + floating heart on interactive hover), **Excited** (star eyes + click burst), and **Sleeping** (closes eyes with floating `Zzz` after ~5s of inactivity).
  - Restores native text cursor inside form inputs/textareas, disables automatically on touch devices and reduced-motion mode, and includes a comfort toggle in the top bar.
- **Paw Print Trail (`PawTrail`)**: Fixed-size ring buffer of 10 reusable SVG paw prints rotating with movement direction and adapting colors per section.
- **Living Animal Animation System**: Reusable SVG characters (`cat`, `dog`, `rabbit`, `hamster`, `bird`) supporting sleeping, waking, peeking, walking, curious, and celebrating behaviors. Off-screen animations pause via `IntersectionObserver`, and inactive tabs pause automatically.
- **The Shelter Rooms & Case Studies**: Six distinct architectural rooms on `/` linking via a twin-door transition to dedicated `/rooms/[slug]` case study pages with moodboards, copyable color swatches, type specimens, and an interactive wireframe/presentation comparison slider.
- **Work Experience Paw-Print Timeline**: Scroll-driven paw trail with a walking companion animal.
- **Validated Contact Section**: Interactive cat companion that wakes on focus, watches while typing, perks up on submit hover, and celebrates only on genuine server submission. Includes `mailto:` fallback when server credentials aren't set.
- **Accessibility & SEO**: WCAG 2.2 AA practices, skip-to-content link, keyboard navigation, reduced-motion support, `sitemap.xml`, `robots.txt`, dynamic Open Graph image, and JSON-LD structured data.

---

## Getting Started Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for local preview)**:
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Building & Deploying

Run a production build locally:
```bash
npm run build
npm run start
```

Deploy directly to **Vercel**, **Netlify**, or any Node.js host supporting Next.js App Router:
- Set environment variables (`NEXT_PUBLIC_SITE_URL`, and either `RESEND_API_KEY` + `CONTACT_TO_EMAIL` or `CONTACT_WEBHOOK_URL`) in your hosting provider's dashboard.
- Build command: `npm run build`
- Start command: `npm run start`

---

## Customizing Content

All portfolio content is centralized in `src/content/` so you never have to rewrite components:

### 1. Change Designer Information & Site Metadata
Edit **`src/content/site.ts`**:
- `siteName`, `tagline`, `siteUrl`
- `designer.name`, `designer.role`, `designer.bioParagraphs`, `designer.philosophy`, `designer.interests`, `designer.specializations`, `designer.traits`, `designer.yearsOfExperience`
- Set `designer.isPlaceholderProfile` to `false` once you replace the placeholder text.
- Update `contact.email` and `socials`.

### 2. Replace Portfolio & Portrait Images
- **Designer Portrait**: Place your image in `public/images/designer-portrait.jpg` (or `.webp` / `.avif`) and set `designer.portraitImage: "/images/designer-portrait.jpg"` in `src/content/site.ts`.
- **Résumé**: Place your PDF résumé at `public/resume.pdf` and set `designer.resumeUrl: "/resume.pdf"` in `src/content/site.ts`.
- **Project Cover Images**: Place project artwork inside `public/images/projects/` and set `coverImage: "/images/projects/your-file.webp"` on the corresponding room in `src/content/projects.ts`.

### 3. Add a New Shelter Room & Case Study
Open **`src/content/projects.ts`** and append a new `ShelterProject` object to the `shelterProjects` array:
- Give it a unique `slug` (e.g., `"the-type-foundry"`), `roomNumber` (`"07"`), `roomName`, `title`, `animal`, `doorStyle`, and case study details.
- Set `isPlaceholder: false` for real client projects.
- Saving the file automatically adds the new room to the homepage grid, generates `/rooms/the-type-foundry`, and includes it in `sitemap.xml`.

### 4. Update Services, Tools, and Experience
- **Care Centre Services & Tools**: Edit `src/content/services.ts`.
- **Work Experience Timeline**: Edit `src/content/experience.ts`.

### 5. Modify Colors & Typography
- **Color Palette**: Update CSS custom properties and `@theme inline` tokens in `src/app/globals.css`.
- **Typography**: Update Google Font imports (`Space_Grotesk`, `Manrope`, `Caveat`) in `src/app/layout.tsx`.

### 6. Adjust Animation Settings
Edit `siteConfig.animation` in `src/content/site.ts`:
- `enableCustomCursorByDefault` (`true` / `false`)
- `enablePawTrailByDefault` (`true` / `false`)
- `sleepTimeoutMs` (default `5000` ms)
- `maxVisiblePawPrints` (default `10`)

---

## Configuring the Contact Form

The endpoint `POST /api/contact` (`src/app/api/contact/route.ts`) validates inputs, checks a hidden honeypot field, rate-limits bursts, and supports two server-side delivery methods (keys never leave the server):

1. **Resend (Recommended)**:
   Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in `.env.local`.
2. **Webhook (Formspree / Zapier / Make / n8n)**:
   Set `CONTACT_WEBHOOK_URL` in `.env.local`.

If neither is configured, `/api/contact` returns HTTP `503` (`NOT_CONFIGURED`) and the UI displays an honest setup notice alongside a pre-filled `mailto:` button — it never displays a false success message.
