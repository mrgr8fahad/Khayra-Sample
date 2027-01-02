import type { AnySlug, ServiceSlug } from "./service-pages";

// All homepage copy lives here so it can be edited without touching layout.

export const site = {
  name: "Khayra",
  ctaLabel: "Book a Free Call",
  ctaHref: "/#contact",
  copyrightYear: 2026,
};

export const saasServices: { slug: AnySlug; icon: string; title: string; text: string }[] = [
  {
    slug: "saas-sales-reselling",
    icon: "/icons/saas/reselling.svg",
    title: "SaaS Sales & Software Reselling",
    text: "We take your product to market and close deals.",
  },
  {
    slug: "b2b-lead-generation",
    icon: "/icons/saas/b2b-leads.svg",
    title: "B2B Lead Generation",
    text: "We find and qualify decision-makers.",
  },
  {
    slug: "channel-partner-development",
    icon: "/icons/saas/partners.svg",
    title: "SaaS Channel Partner Development",
    text: "We recruit and support resellers for your product.",
  },
  {
    slug: "saas-digital-marketing",
    icon: "/icons/saas/marketing.svg",
    title: "SaaS Digital Marketing",
    text: "We generate demos, trials and sign-ups.",
  },
  {
    slug: "implementation-onboarding",
    icon: "/icons/saas/onboarding.svg",
    title: "Software Implementation & Customer Onboarding",
    text: "We get new customers set up and using the product.",
  },
];

/** Page address for any marketing or SaaS service. */
export const servicePageHref = (slug: string) =>
  slug === "saas-partner-services"
    ? "/saas-partner-services"
    : saasServices.some((s) => s.slug === slug)
      ? `/saas-partner-services/${slug}`
      : `/digital-marketing-services/${slug}`;

export type NavItem = { label: string; href: string; children?: NavItem[] };

// Full service list: header dropdown and footer.
export const services = [
  {
    slug: "seo",
    icon: "/icons/services/seo.svg",
    title: "Search Engine Optimization (SEO)",
    text: "Improve search visibility and attract high-intent organic traffic.",
  },
  {
    slug: "sem",
    icon: "/icons/services/sem.svg",
    title: "Search Engine Marketing (SEM)",
    text: "Reach the right audience with high-performing Google Ads.",
  },
  {
    slug: "social-media-marketing",
    icon: "/icons/services/social-media.svg",
    title: "Social Media Marketing",
    text: "Build brand awareness and engagement across key social platforms.",
  },
  {
    slug: "performance-marketing",
    icon: "/icons/services/performance.svg",
    title: "Performance Marketing",
    text: "Drive measurable results with ROI-focused paid campaigns.",
  },
  {
    slug: "website-development",
    icon: "/icons/services/web-development.svg",
    title: "Website Design & Development",
    text: "Fast, modern, and conversion-focused websites for your business.",
  },
  {
    slug: "branding",
    icon: "/icons/services/branding.svg",
    title: "Branding & Creative Design",
    text: "Build a distinctive brand identity with compelling visuals and messaging.",
  },
];

export const nav: NavItem[] = [
  {
    label: "Marketing",
    href: "/digital-marketing-services",
    children: services.map((s) => ({
      label: s.title.replace(/ \(.*\)$/, ""),
      href: servicePageHref(s.slug),
    })),
  },
  {
    label: "SaaS Partner Services",
    href: "/saas-partner-services",
    children: saasServices.map((s) => ({ label: s.title, href: servicePageHref(s.slug) })),
  },
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/#industries" },
  { label: "Contact", href: "/#contact" },
];

export const benefits = [
  {
    title: "One team, start to finish",
    text: "Marketing, sales and setup sit together, from the first click to customer onboarding.",
  },
  {
    title: "Clear reporting",
    text: "You see what was spent, which leads came in and what they turned into.",
  },
  {
    title: "Both sides of the sale",
    text: "We market services and sell software, so we know what buyers ask before they commit.",
  },
];

export const industries: { icon: string; label: string; text: string; start: ServiceSlug[] }[] = [
  { icon: "/icons/industries/healthcare.svg", label: "Healthcare", text: "Patients look for a clinic nearby, check reviews and timings, then call. Being easy to find and easy to trust matters most.", start: ["seo", "website-development"] },
  { icon: "/icons/industries/education.svg", label: "Education", text: "Parents and students compare courses, fees and results, mostly around admission season. Timing matters as much as budget.", start: ["sem", "social-media-marketing"] },
  { icon: "/icons/industries/ecommerce.svg", label: "E-Commerce", text: "Shoppers decide on photos, price and delivery. Small gains at checkout can matter more than extra visitors.", start: ["performance-marketing", "social-media-marketing"] },
  { icon: "/icons/industries/technology.svg", label: "Technology & SaaS", text: "Buyers research quietly and involve several people. Clear pages and useful answers get you on the shortlist.", start: ["seo", "performance-marketing"] },
  { icon: "/icons/industries/real-estate.svg", label: "Real Estate", text: "Buyers enquire about many projects at once. Fast follow-up and honest project pages separate serious leads from the rest.", start: ["performance-marketing", "website-development"] },
  { icon: "/icons/industries/professional-services.svg", label: "Professional Services", text: "Clients choose people they believe know the subject. Show your expertise before you ask for the call.", start: ["seo", "branding"] },
];

// Homepage "Digital marketing" cards.
export const marketingServices = [
  {
    icon: "/icons/services/performance.svg",
    href: servicePageHref("performance-marketing"),
    title: "Performance Marketing",
    text: "Paid campaigns on Google and Meta, managed around your cost per lead.",
  },
  {
    icon: "/icons/services/seo.svg",
    href: servicePageHref("seo"),
    title: "Search Engine Optimization (SEO)",
    text: "Get found when customers search for what you sell.",
  },
  {
    icon: "/icons/services/social-media.svg",
    href: servicePageHref("social-media-marketing"),
    title: "Social Media Marketing",
    text: "Content and campaigns that keep your brand visible.",
  },
  {
    icon: "/icons/services/lead-generation.svg",
    href: "/digital-marketing-services",
    title: "Lead Generation",
    text: "Funnels that turn interest into qualified enquiries.",
  },
  {
    icon: "/icons/services/web-development.svg",
    href: servicePageHref("website-development"),
    title: "Website & Landing Page Development",
    text: "Fast, mobile-friendly pages built to convert.",
  },
];

export const homeFaqs = [
  {
    q: "How much does it cost?",
    a: "It depends on the scope of work, the channels you choose, your goals and the competition. We can suggest a service mix that fits your requirements and budget.",
  },
  {
    q: "How soon will I see results?",
    a: "Paid campaigns can bring enquiries soon after launch. SEO builds more slowly, usually over several months.",
  },
  {
    q: "Which industries do you work with?",
    a: "Healthcare, education, e-commerce, technology and SaaS, real estate and professional services.",
  },
  {
    q: "How do your SaaS partner services work?",
    a: "We start by agreeing on the product, target market and commercial terms with you. We can then help with outreach, sales and customer onboarding.",
  },
];

export const interests = ["Marketing", "SaaS Partner Services", "Both"] as const;
export type Interest = (typeof interests)[number];
