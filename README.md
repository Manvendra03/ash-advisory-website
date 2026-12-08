# Asht Advisory website

Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Setup

Requires Node.js 20.9 or newer (`.nvmrc` selects Node 22).

```bash
nvm use            # if you use nvm
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint, fails on any warning
npm run typecheck  # route types + tsc
npm run format     # Prettier
```

## Enquiry emails

The contact form and the "Call Me Back" popup email each enquiry through Gmail SMTP
(`src/lib/mail.ts`). Copy `.env.example` to `.env.local` and fill in:

- `SMTP_USER`: the Gmail address that sends the emails.
- `SMTP_PASS`: a Google [App Password](https://myaccount.google.com/apppasswords) (needs 2-Step Verification).
- `ENQUIRY_TO`: where enquiries arrive; defaults to `SMTP_USER`.

Restart the dev server after changing them. Without them, both forms show an error. Enquiries are
not stored anywhere else. Consider adding rate limiting: the honeypot stops only simple bots.

## How to update content

All content lives in `src/constants/`.

| File                              | What it holds                                                                                            |
| --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `site.ts`                         | Firm name, brand text, tagline, founded year, city, description, copyright, logo path, footer disclaimer |
| `contact.ts`                      | Phone, WhatsApp, emails, address, office hours, map query, social links                                  |
| `routes.ts`                       | Every route path                                                                                         |
| `navigation.ts`                   | Header menu, header button, footer bar links                                                             |
| `services.ts`                     | All service groups and the services in each                                                                      |
| `partners.ts`                     | Partners                                                                                                 |
| `stats.ts`                        | Count-up figures                                                                                         |
| `industries.ts`                   | Industry tiles                                                                                           |
| `home.ts`, `about.ts`, `pages.ts` | Page copy, banners and call-to-action cards                                                              |
| `images.ts`                       | Photo paths and alt text                                                                                 |
| `seo.ts`                          | Base URL, titles, descriptions, keywords, Open Graph defaults                                            |
| `form.ts`                         | Form labels, rules, messages, success banner duration                                                    |
| `ui.ts`                           | Accessibility labels and animation settings                                                              |

- **Add a service:** append an object to `SERVICES`. The menu, home chips and cards, services page,
  footer, form dropdown, sitemap and its detail page update automatically.
- **Add photos:** put files in `public/images/`, then update `images.ts`. For a partner, add `image: "/images/name.jpg"` to their entry.
- **Add the logo:** save it as `public/images/logo.svg` and set `logoPath: "/images/logo.svg"` in
  `site.ts`. It is shown in a 62 × 62 px box in place of the "AA" monogram, beside the firm name.
- **Social links:** entries in `socialLinks` appear under the footer contact details.
- **Office hours:** stored in `contact.ts` but not displayed, because the reference design has no
  place for them.

## How to change the theme

Edit `src/styles/theme.css`: colours, fonts, font sizes, radii, shadows, widths, spacing,
breakpoints and animations.

- Components use semantic colours (`primary`, `accent`, `heading`, `surface-dark`). To rebrand,
  change what those aliases point to, or the brand colours behind them.
- Some shadows and the two gradients use literal `rgb()` values of the brand colours. Update those
  too when rebranding.
- **Adding a font-size, radius, shadow or spacing token:** also add its name to
  `extendTailwindMerge` in `src/lib/utils.ts`, otherwise `cn()` may drop classes that use it.
- The font is loaded in `src/app/layout.tsx` (`next/font/google`).
- `public/images/*.svg` and `public/favicon.ico` are image files with their own colours.

## Placeholder checklist

- [ ] `[YEAR]` and `[CITY]`: `site.ts`
- [ ] `[XX]+ professionals` and `[X] Chartered Accountants`: `home.ts`
- [ ] `[YOUR PHONE]` (`PHONE_DISPLAY`) and `[YOUR NUMBER]` (`PHONE_NUMBER`, currently `+910000000000`): `contact.ts`
- [ ] `[info@ashtadvisory.in]`: `contact.ts` (remove the brackets once confirmed)
- [ ] `[YOUR ADDRESS]`, office hours, and the map query `YOUR OFFICE ADDRESS, India`: `contact.ts`
- [ ] `[https://www.ashtadvisory.in]`: `seo.ts`
- [ ] Partner names, qualifications and roles: `partners.ts`
- [ ] Stats (30, 7, 10): `stats.ts`
- [ ] Team and office photos: `images.ts` and `public/images/`
- [ ] Logo (`site.ts`) and favicon (`public/favicon.ico`)

Also have the final copy reviewed against current ICAI advertising guidelines.

## Differences from the original brief

- `eslint.config.mjs` replaces `.eslintrc.json`; current Next.js ships flat ESLint configs.
- ESLint 9 and TypeScript 5 are used because the Next.js lint plugins and tooling target them.
- Page copy is also split into `home.ts`, `about.ts`, `pages.ts`, `images.ts` and `ui.ts`.
- `app/template.tsx` provides the page fade-in from the HTML preview.
- For contrast, form placeholders use the body text colour and error text uses a darker red.
- The "preview only" note was removed from the form success message.
- Icons come from `lucide-react`, so they differ slightly from the preview's Bootstrap Icons.

## Deployment (Vercel)

1. Push this folder to a Git repository.
2. Import it at vercel.com/new. If the repository root is the parent folder, set **Root Directory**
   to `asht-advisory`.
3. The Next.js preset needs no extra configuration. Choose Node.js 22.
4. Add `SMTP_USER`, `SMTP_PASS` and `ENQUIRY_TO` as environment variables.
5. Set the real domain in `seo.ts`, then add it under **Settings → Domains**.
