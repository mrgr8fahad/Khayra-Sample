import type { ServiceSlug } from "@/data/service-pages";
import AdCalculator from "./AdCalculator";
import BrandMixer from "./BrandMixer";
import PlatformPicker from "./PlatformPicker";
import SearchPreview from "./SearchPreview";
import SearchSorter from "./SearchSorter";
import SitePreview from "./SitePreview";

/** The interactive tool on each service page. `link` is the hero button that jumps to it. */
export const serviceTools: Record<ServiceSlug, { link: string; title: string; intro: string; Tool: React.ComponentType }> = {
  seo: { link: "Preview Your Search Result", title: "See how you could look in search", intro: "Type in your business, then pick a search. Each one needs its own page title.", Tool: SearchPreview },
  sem: { link: "Play: Pay or Block?", title: "Would you pay for this click?", intro: "You run an interior design studio in Coimbatore. Six people are searching. Decide which clicks are worth your money.", Tool: SearchSorter },
  "social-media-marketing": { link: "Plan Your First Week", title: "Plan your first week of posts", intro: "Three answers give you a platform to start with and posts to try.", Tool: PlatformPicker },
  "performance-marketing": { link: "Try the Ad Calculator", title: "What could your ad budget bring in?", intro: "Move the sliders to see your cost per lead and where the money is won or lost.", Tool: AdCalculator },
  "website-development": { link: "Sketch Your Website", title: "Sketch your website", intro: "Choose what it has to do and watch the first screen change.", Tool: SitePreview },
  branding: { link: "Mix a Brand", title: "Mix a brand and see it in use", intro: "Change one thing at a time and notice how the feeling shifts.", Tool: BrandMixer },
};
