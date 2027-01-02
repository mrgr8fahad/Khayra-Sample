# Khayra — Homepage (Next.js)

Homepage for Khayra, built with Next.js 16 (App Router), React 19 and TypeScript from the Khayra asset pack.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Deploys to Vercel. Set `LEADS_WEBHOOK_URL` there so the enquiry form can deliver
leads (any webhook that accepts JSON). Until it is set, the form shows an error.

## Structure

```
src/
  app/
    layout.tsx        Fonts, metadata, header + footer
    page.tsx          Homepage — composes the sections below
    globals.css       Design tokens, buttons, shared helpers
    icon.svg          Favicon (Khayra mark)
  components/
    Header            Sticky nav, Services dropdown, mobile menu
    Hero              Headline, two CTAs, laptop illustration (HeroArt)
    Paths             Marketing path / SaaS path cards
    Services          5 digital marketing cards
    SaasPartner       5 SaaS channel partner services
    WhyUs             3 benefits
    About               About section; the full page is app/about
    tools/              Interactive tools: service finder, plus one per service page
    Industries        6 industry tiles
    Faq               Homepage questions
    Contact           Enquiry form (posts to app/api/enquiry)
    Footer
    ui.tsx            Logo, ArrowRight, IconBadge
  data/content.ts     Homepage copy (edit text here, not in components)
  data/saas-pages.ts  Copy for /saas-partner-services and its five pages
  data/industries.ts  Copy for /industries and its ten pages (tools: industry-tools.ts)
  data/about.ts       Copy for /about
  data/service-pages.ts  Copy for the six pages at /digital-marketing-services/<slug>
public/
  icons/ logo/ images/   From the asset pack
```

Styling is plain CSS Modules with the pack's tokens (`--khayra-purple` etc.) in `globals.css`. There's no Tailwind.
Fonts are self-hosted through `@fontsource-variable`: Plus Jakarta Sans for headings and Inter for body text.

## Before going live

- **The logo** is an editable approximation from the pack, not an official brand file.
