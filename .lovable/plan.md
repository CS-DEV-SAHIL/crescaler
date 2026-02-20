
## Replace Placeholder Logo with Uploaded Brand Icon

The uploaded image (`crescaler_icn_green_512square_4dark.webp`) is a custom brand mark in the site's exact accent color (`#DBFF00` lime-green). It will replace the yellow "A" box placeholder currently used in three places.

### What will change

**1. Copy asset to project**
- Copy `user-uploads://crescaler_icn_green_512square_4dark.webp` → `src/assets/logo.webp`

**2. `src/components/Navbar.tsx`**
- Import the logo: `import logo from '@/assets/logo.webp'`
- Replace the `<div>` containing the letter "A" with `<img src={logo} alt="Logo" className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-105" />`
- Keep the "Axiom" text alongside it (unless you'd like to remove the wordmark — just let me know)

**3. `src/components/Footer.tsx`**
- Import the logo the same way
- Replace the yellow "A" box in the brand column with `<img src={logo} alt="Logo" className="w-9 h-9 object-contain" />`

**4. `src/components/PageLoader.tsx`**
- Import the logo
- Replace the "A" box with `<img src={logo} alt="Logo" className="w-10 h-10 object-contain" />`
- The yellow background square is removed since the icon already carries the brand color

### Result
All three logo placements — navbar, page-load intro, and footer — will show the real brand mark. The icon's lime-green color matches the site accent perfectly so no color adjustments are needed.

> **Note:** If you'd also like to change the company name from "Axiom" to something else, just let me know and I'll update all text references at the same time.
