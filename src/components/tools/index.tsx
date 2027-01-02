import type { AnySlug } from "@/data/service-pages";
import AdCalculator from "./AdCalculator";
import BrandMixer from "./BrandMixer";
import GrowthFinder from "./GrowthFinder";
import LeadProfile from "./LeadProfile";
import OnboardingPlan from "./OnboardingPlan";
import PartnerDesigner from "./PartnerDesigner";
import PlatformPicker from "./PlatformPicker";
import ResellerPlanner from "./ResellerPlanner";
import SearchPreview from "./SearchPreview";
import SearchSorter from "./SearchSorter";
import SitePreview from "./SitePreview";
import TrialFunnel from "./TrialFunnel";

/** The interactive tool on each service page. `link` is the hero button that jumps to it. */
export const serviceTools: Record<AnySlug, { link: string; title: string; intro: string; Tool: React.ComponentType }> = {
  seo: { link: "Preview Your Search Result", title: "See how you could look in search", intro: "Type in your business, then pick a search. Each one needs its own page title.", Tool: SearchPreview },
  sem: { link: "Play: Pay or Block?", title: "Would you pay for this click?", intro: "You run an interior design studio in Coimbatore. Six people are searching. Decide which clicks are worth your money.", Tool: SearchSorter },
  "social-media-marketing": { link: "Plan Your First Week", title: "Plan your first week of posts", intro: "Three answers give you a platform to start with and posts to try.", Tool: PlatformPicker },
  "performance-marketing": { link: "Try the Ad Calculator", title: "What could your ad budget bring in?", intro: "Move the sliders to see your cost per lead and where the money is won or lost.", Tool: AdCalculator },
  "website-development": { link: "Sketch Your Website", title: "Sketch your website", intro: "Choose what it has to do and watch the first screen change.", Tool: SitePreview },
  branding: { link: "Mix a Brand", title: "Mix a brand and see it in use", intro: "Change one thing at a time and notice how the feeling shifts.", Tool: BrandMixer },
  "saas-partner-services": { link: "Find Your Weak Spot", title: "Where is your growth stuck?", intro: "Choose the stage that sounds most like you right now.", Tool: GrowthFinder },
  "saas-sales-reselling": { link: "Plan Your Partner Revenue", title: "What could a reseller bring in?", intro: "See a first year of subscriptions, and how it is shared with your partner.", Tool: ResellerPlanner },
  "b2b-lead-generation": { link: "Build Your Ideal Lead", title: "Build your ideal lead", intro: "Make three choices and see who to look for, and how the first message could read.", Tool: LeadProfile },
  "channel-partner-development": { link: "Design Your Partner Model", title: "Design your partner model", intro: "Decide who does each job. The type of partner you need follows from that.", Tool: PartnerDesigner },
  "saas-digital-marketing": { link: "Find Your Biggest Lever", title: "Which step would grow sales most?", intro: "Enter your funnel to see what one more percentage point is worth at each step.", Tool: TrialFunnel },
  "implementation-onboarding": { link: "Get an Onboarding Checklist", title: "Build an onboarding checklist", intro: "Describe a typical customer. Tick off the steps as you go.", Tool: OnboardingPlan },
};
