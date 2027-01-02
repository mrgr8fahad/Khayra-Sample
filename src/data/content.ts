import type { ServiceSlug } from "./service-pages";

// All homepage copy lives here so it can be edited without touching layout.
// NOTE: client names come from the design concept and are placeholders.
// Replace them with approved client names or logos before launch.

export const site = {
  name: "Khayra",
  ctaLabel: "Book a Free Call",
  ctaHref: "/#contact",
  copyrightYear: 2026,
};

/** Each service has its own page under /digital-marketing-services. */
export const servicePageHref = (slug: string) => `/digital-marketing-services/${slug}`;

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
  { label: "SaaS Partnerships", href: "/#saas" },
  { label: "How We Work", href: "/#process" },
  { label: "Industries", href: "/#industries" },
  { label: "Contact", href: "/#contact" },
];

export const clients = [
  "Alpharive",
  "Entrily",
  "Tender Sniper",
  "Daivtech",
  "Thamarai Dry Fruits",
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

export const processSteps = [
  {
    icon: "/icons/process/discover.svg",
    title: "Discover",
    text: "Understand your goals and market.",
    we: "We look at your website, past campaigns, competitors and the way customers find you now.",
    you: "A call about your goals, and access to any reports or accounts you already have.",
  },
  {
    icon: "/icons/process/strategize.svg",
    title: "Plan",
    text: "Agree on channels, budget and targets.",
    we: "We recommend where to start, what it should cost and how we will both know it is working.",
    you: "Your budget, your priorities and a yes before any work begins.",
  },
  {
    icon: "/icons/process/execute.svg",
    title: "Launch",
    text: "Start the campaigns or sales outreach.",
    we: "We build the pages, ads, content or outreach, set up tracking and go live.",
    you: "Photos, product details and quick feedback on what we draft.",
  },
  {
    icon: "/icons/process/optimize.svg",
    title: "Improve",
    text: "Review results and scale what works.",
    we: "We show you what happened, stop what is not working and put more into what is.",
    you: "Tell us which enquiries turned into customers, so we can find more like them.",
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

export const saasServices = [
  {
    icon: "/icons/saas/reselling.svg",
    title: "SaaS Sales & Software Reselling",
    text: "We take your product to market and close deals.",
  },
  {
    icon: "/icons/saas/b2b-leads.svg",
    title: "B2B Lead Generation",
    text: "We find and qualify decision-makers.",
  },
  {
    icon: "/icons/saas/partners.svg",
    title: "SaaS Channel Partner Development",
    text: "We recruit and support resellers for your product.",
  },
  {
    icon: "/icons/saas/marketing.svg",
    title: "SaaS Digital Marketing",
    text: "We generate demos, trials and sign-ups.",
  },
  {
    icon: "/icons/saas/onboarding.svg",
    title: "Software Implementation & Customer Onboarding",
    text: "We get new customers set up and using the product.",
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
    q: "How does the SaaS partnership work?",
    a: "We start by agreeing on the product, target market and commercial terms with you. We can then help with outreach, sales and customer onboarding.",
  },
];

export const interests = ["Marketing", "SaaS Partnership", "Both"] as const;
