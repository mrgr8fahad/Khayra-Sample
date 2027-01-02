import { saasPages } from "./saas-pages";

// Copy for the individual service pages at /digital-marketing-services/<slug>.
// Edit text here; layout lives in src/app/digital-marketing-services/ServicePage.tsx.

export type ServiceSlug =
  | "seo"
  | "sem"
  | "social-media-marketing"
  | "performance-marketing"
  | "website-development"
  | "branding";

export type SaasSlug =
  | "saas-partner-services"
  | "saas-sales-reselling"
  | "b2b-lead-generation"
  | "channel-partner-development"
  | "saas-digital-marketing"
  | "implementation-onboarding";

export type AnySlug = ServiceSlug | SaasSlug;

/** Shown on each page and in its schema. Change it only when the copy really changes. */
export const servicePagesUpdated = { iso: "2027-01-02", label: "2 January 2027" };

export type ServicePageContent = {
  slug: AnySlug;
  /** Short name for the breadcrumb, related links and schema. */
  name: string;
  icon: string;
  metaTitle: string;
  metaDescription: string;
  /** Search phrases this page is written for. For editors only: not shown or output as a tag. */
  keywords: { primary: string; supporting: string[] };
  title: string;
  lead: string;
  artLabel: string;
  /** Short, self-contained answer plus key facts, for readers, snippets and AI answers. */
  answer: { question: string; paragraphs: string[]; facts: { label: string; value: string }[] };
  fit: { title: string; signs: string[]; notYetTitle: string; notYet: string };
  includes: { title: string; intro: string; groups: { title: string; items: string[] }[] };
  steps: { title: string; items: { title: string; text: string }[] };
  compare: { title: string; intro: string; head: string[]; rows: string[][] };
  local: { title: string; intro: string; items: { title: string; text: string }[] };
  faqs: { q: string; a: string }[];
  related: { slug: AnySlug; why: string }[];
  cta: { title: string; text: string; button: string };
};

const I = "/icons/dm/services";

export const servicePages: Record<ServiceSlug, ServicePageContent> = {
  seo: {
    slug: "seo",
    name: "Search Engine Optimization",
    icon: `${I}/seo.svg`,
    metaTitle: "SEO Company in Coimbatore | SEO Services | Khayra Tech",
    metaDescription:
      "Khayra is an SEO company in Coimbatore offering audits, local SEO, technical fixes and content that help customers find your business on Google.",
    keywords: {
      primary: "SEO company in Coimbatore",
      supporting: ["SEO services in Coimbatore", "local SEO Coimbatore", "SEO agency in Coimbatore", "SEO cost", "how long does SEO take"],
    },
    title: "SEO services in Coimbatore that get you found on Google",
    lead: "When someone searches for what you sell, your website should be one of the answers. Khayra is an SEO company in Coimbatore that fixes what holds your site back, builds pages around real searches and reports on the enquiries that follow.",
    artLabel: "Illustration of a search results page with your business listed first",
    answer: {
      question: "What does an SEO company do?",
      paragraphs: [
        "An SEO company improves a website so it appears higher in unpaid search results on Google. The work covers technical fixes, keyword research, page content, local listings and links from other sites.",
        "Khayra Technologies provides SEO services in Coimbatore for businesses that want steady enquiries from search, without paying for each click.",
      ],
      facts: [
        { label: "Best for", value: "Businesses whose customers already search for what they sell" },
        { label: "Time to results", value: "Usually several months" },
        { label: "How it is priced", value: "Quoted after a free call, based on site size, competition and scope" },
        { label: "Area served", value: "Coimbatore, Tamil Nadu" },
      ],
    },
    fit: {
      title: "SEO is a good fit if",
      signs: [
        "Customers search for what you sell, but find your competitors first.",
        "Your website gets visits for your brand name and little else.",
        "You rely on ads for every enquiry and want a second source.",
        "You serve a local area and rarely show up on the map.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet:
        "If you need enquiries this month, start with Google Ads. SEO builds over several months, and the two work well side by side.",
    },
    includes: {
      title: "What is included in our SEO services?",
      intro: "Most sites need some of each. The audit tells us which part comes first.",
      groups: [
        {
          title: "Technical SEO",
          items: ["Full site audit", "Crawling and indexing fixes", "Page speed and mobile usability", "Structured data and site structure"],
        },
        {
          title: "Keywords and content",
          items: ["Keyword and search intent research", "Titles, descriptions and headings", "New pages and improved existing ones", "Internal links between related pages"],
        },
        {
          title: "Local SEO",
          items: ["Google Business Profile optimization", "Location-focused pages", "Consistent name, address and phone details", "Guidance on asking for reviews"],
        },
        {
          title: "Authority and reporting",
          items: ["Relevant link building", "Competitor comparison", "Keyword and organic traffic tracking", "Enquiries from organic search"],
        },
      ],
    },
    steps: {
      title: "How does the SEO process work?",
      items: [
        { title: "Audit", text: "We check how Google sees your site today: what is indexed, what is broken and what already ranks." },
        { title: "Map", text: "We match the searches your customers make to pages you have, and list the pages you are missing." },
        { title: "Fix and publish", text: "Technical fixes go first, then improved and new pages, starting with the ones closest to an enquiry." },
        { title: "Review", text: "We track rankings, traffic and enquiries, then decide what to work on next." },
      ],
    },
    compare: {
      title: "SEO or Google Ads: which should you choose?",
      intro: "Both reach people who are searching. They differ in speed, cost and what happens when you stop.",
      head: ["", "SEO", "Google Ads"],
      rows: [
        ["Speed", "Builds over several months", "Can bring visits soon after launch"],
        ["Cost", "Paid for as work on your site", "Management, plus a cost for each click"],
        ["If you stop", "Visibility can last, but fades without upkeep", "Traffic stops when the budget does"],
        ["Best for", "Steady, long-term demand", "Launches, offers and quick testing"],
      ],
    },
    local: {
      title: "SEO for Coimbatore businesses",
      intro: "Coimbatore has buyers searching nearby and buyers searching from other cities and countries. The two need different pages.",
      items: [
        { title: "Local services", text: "Clinics, schools and shops depend on “near me” and area searches, such as a dentist in RS Puram or Gandhipuram. Google Business Profile and area pages matter most." },
        { title: "Manufacturers and exporters", text: "Pump, textile and engineering firms are searched for by product, specification and use. Detailed product pages matter more than location." },
        { title: "Software and B2B services", text: "Buyers compare several options before they call. Clear service pages and honest comparisons help you make the shortlist." },
      ],
    },
    faqs: [
      { q: "How much do SEO services cost in Coimbatore?", a: "There is no single price. Cost depends on the size of your website, how competitive your searches are and how much content is needed. Khayra gives you a quote after a free call, once the scope is clear." },
      { q: "How do I choose an SEO company in Coimbatore?", a: "Ask what they would fix first on your site, how they build links, what the reports show and who owns the work if you leave. Be careful with anyone who guarantees a first-place ranking." },
      { q: "How long does SEO take to work?", a: "Usually several months. The timeline depends on the state of your website, your competition and how much useful content you have. We share progress along the way, so you can see movement before the enquiries arrive." },
      { q: "Can you guarantee a first-page ranking?", a: "No, and no agency can. Google decides rankings, and competitors keep working too. We commit to a clear plan, careful work and open reporting." },
      { q: "What is local SEO?", a: "Local SEO helps you appear when people nearby search for your service, including in Google Maps. It relies on your Google Business Profile, reviews and pages about the areas you serve." },
      { q: "Do I need a new website before starting SEO?", a: "Usually not. Most sites can be improved as they are. If the audit shows that rebuilding would cost less than repairing, we will tell you and explain why." },
      { q: "Does SEO help with AI search results?", a: "It can. AI answers often draw on pages that search engines can read and trust, so clear content, a sound technical setup and accurate business details help in both places." },
    ],
    related: [
      { slug: "sem", why: "Get enquiries while your organic rankings build." },
      { slug: "website-development", why: "Fix a slow or hard-to-edit site at the source." },
      { slug: "performance-marketing", why: "Bring back visitors who found you through search." },
    ],
    cta: {
      title: "Find out what is holding your site back",
      text: "Tell us your website address and who you want to reach. We'll use the call to talk through where SEO could help first.",
      button: "Book a Free SEO Call",
    },
  },

  sem: {
    slug: "sem",
    name: "Search Engine Marketing",
    icon: `${I}/sem-google-ads.svg`,
    metaTitle: "Google Ads Agency in Coimbatore | PPC Services | Khayra Tech",
    metaDescription:
      "Khayra is a Google Ads agency in Coimbatore. We manage PPC campaigns, ad copy, negative keywords and tracking around the cost of each enquiry.",
    keywords: {
      primary: "Google Ads agency in Coimbatore",
      supporting: ["PPC company in Coimbatore", "Google Ads management", "SEM services", "Google AdWords company Coimbatore", "Google Ads cost"],
    },
    title: "Google Ads management in Coimbatore, built around enquiries",
    lead: "Search ads put you in front of people at the moment they look for what you offer. As a Google Ads agency in Coimbatore, we plan the keywords, write the ads and cut the searches that waste your budget.",
    artLabel: "Illustration of a sponsored search result leading to a landing page",
    answer: {
      question: "What is search engine marketing (SEM)?",
      paragraphs: [
        "Search engine marketing means paying to appear in search results, mostly through Google Ads. You choose the searches you want to show up for and usually pay only when someone clicks, which is why it is also called pay-per-click or PPC.",
        "Khayra Technologies sets up and manages Google Ads campaigns in Coimbatore for businesses that want calls, form enquiries or sales from search.",
      ],
      facts: [
        { label: "Best for", value: "Services and products people already search for" },
        { label: "Time to results", value: "Visits can start soon after ads are approved" },
        { label: "How it is priced", value: "A management fee, with ad spend shown separately" },
        { label: "Area served", value: "Coimbatore, Tamil Nadu" },
      ],
    },
    fit: {
      title: "Search ads are a good fit if",
      signs: [
        "People already search for your product or service.",
        "You need enquiries sooner than SEO can bring them.",
        "You are running ads now, but cannot tell which ones bring customers.",
        "You have an offer, launch or season with a fixed date.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet:
        "If your product is new and nobody searches for it yet, social ads are better at creating interest. Search ads capture demand that already exists.",
    },
    includes: {
      title: "What is included in our Google Ads management?",
      intro: "We set up new accounts and take over existing ones.",
      groups: [
        {
          title: "Setup",
          items: ["Google Ads account setup or review", "Keyword research", "Campaign structure", "Conversion tracking for forms and calls"],
        },
        {
          title: "Ads",
          items: ["Ad copywriting", "Headline and message testing", "Competitor ad analysis", "Landing page recommendations"],
        },
        {
          title: "Budget control",
          items: ["Search term reviews", "Negative keywords", "Bid and budget adjustments", "Location and schedule targeting"],
        },
        {
          title: "Follow-up and reporting",
          items: ["Remarketing to past visitors", "Audience targeting", "Cost per enquiry reporting", "Plain-language performance reviews"],
        },
      ],
    },
    steps: {
      title: "How does a Google Ads campaign work?",
      items: [
        { title: "Set the target", text: "We agree on what counts as an enquiry, which areas you serve and what you can afford to pay for a lead." },
        { title: "Build", text: "We choose keywords, write the ads, set up tracking and check the page people will land on." },
        { title: "Launch small", text: "We start with the searches closest to a purchase, so early spend teaches us something useful." },
        { title: "Trim and grow", text: "We block irrelevant searches, pause weak ads and move budget to what brings enquiries." },
      ],
    },
    compare: {
      title: "Which searches are worth paying for?",
      intro: "Two searches can contain the same word and mean very different things. Sorting them is most of the job. Here is how that could look for a dental clinic.",
      head: ["Someone searches", "What they want", "What we would do"],
      rows: [
        ["dental implant clinic near me", "To book an appointment", "Bid, and send them to the implant page"],
        ["dental implant cost", "To compare before deciding", "Bid with care, and answer the price question"],
        ["how do dental implants work", "To learn", "Leave it to a blog post and SEO"],
        ["dental assistant jobs", "Work", "Block it as a negative keyword"],
      ],
    },
    local: {
      title: "Google Ads for Coimbatore businesses",
      intro: "Where you show your ads matters as much as what they say. We set the area to match how far your customers will travel, or how far you deliver.",
      items: [
        { title: "Local services", text: "Show ads only in the areas you serve, and during the hours someone can answer the phone." },
        { title: "Manufacturers and exporters", text: "Target the states or countries you sell to. Block searches for jobs, repairs and single retail pieces if you only supply in bulk." },
        { title: "Colleges and training centres", text: "Raise the budget around admission season and lower it afterwards. Keep a separate page for each course." },
      ],
    },
    faqs: [
      { q: "What does a Google Ads agency do?", a: "It chooses the keywords, writes the ads, sets bids and budgets, tracks enquiries and removes searches that waste money. A good agency also tells you when the landing page is the problem." },
      { q: "Is PPC the same as Google Ads?", a: "Not quite. PPC, or pay-per-click, is a way of paying for ads. Google Ads is the most common platform that uses it. Microsoft Ads and Meta can also charge per click." },
      { q: "How much do Google Ads cost?", a: "You set the budget. The right amount depends on the cost per click in your industry, your area and how many enquiries you need. We estimate this from keyword data before launch, so you can decide with real figures in front of you." },
      { q: "Is the ad budget separate from your fee?", a: "Yes. Ad spend is what Google charges for clicks. Our management fee covers the work, and your quote shows the two separately." },
      { q: "How soon will I get enquiries?", a: "Ads can start bringing visits soon after they are approved. The first few weeks are for learning which searches turn into enquiries, and results usually become steadier after that." },
      { q: "Can you take over my existing account?", a: "Yes. We review the account first, including search terms, tracking and past spend, and keep what is working." },
      { q: "What is the difference between SEM and performance marketing?", a: "Our SEM service focuses on paid search, mainly Google Ads. Performance marketing runs across several channels, including Meta, and also covers landing pages and conversion rate work." },
    ],
    related: [
      { slug: "seo", why: "Earn visits from the same searches without paying per click." },
      { slug: "performance-marketing", why: "Add Meta ads and landing page testing." },
      { slug: "website-development", why: "Send paid clicks to a page built for one offer." },
    ],
    cta: {
      title: "See what people search for before you spend",
      text: "Share your service and the area you cover. We'll talk through the searches worth paying for and the ones to avoid.",
      button: "Book a Free Google Ads Call",
    },
  },

  "social-media-marketing": {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    icon: `${I}/social-media.svg`,
    metaTitle: "Social Media Marketing Company in Coimbatore | Khayra Tech",
    metaDescription:
      "Khayra is a social media marketing company in Coimbatore. We plan, design and manage Instagram, Facebook, LinkedIn and YouTube for your business.",
    keywords: {
      primary: "social media marketing company in Coimbatore",
      supporting: ["social media marketing agency Coimbatore", "SMM services", "Instagram marketing", "social media management", "social media marketing cost"],
    },
    title: "Social media marketing in Coimbatore people want to follow",
    lead: "Customers look at your profile before they call. Khayra is a social media marketing company in Coimbatore that plans, designs and publishes content showing what you do well, and replies to the people who respond.",
    artLabel: "Illustration of a weekly content calendar beside a social media post",
    answer: {
      question: "What is social media marketing?",
      paragraphs: [
        "Social media marketing (SMM) uses platforms such as Instagram, Facebook, LinkedIn and YouTube to make a business known, build trust and bring in enquiries. It includes planning, content, replies to followers and paid promotion.",
        "Khayra Technologies handles social media management in Coimbatore, from the monthly calendar to design, publishing and reporting.",
      ],
      facts: [
        { label: "Best for", value: "Businesses whose customers want to see the work before they buy" },
        { label: "Time to results", value: "Builds with consistent posting; paid posts reach people sooner" },
        { label: "How it is priced", value: "Quoted by platforms, number of posts and any ad spend" },
        { label: "Area served", value: "Coimbatore, Tamil Nadu" },
      ],
    },
    fit: {
      title: "This is a good fit if",
      signs: [
        "You post when someone remembers, then go quiet for weeks.",
        "Your profile does not match the quality of your work.",
        "People message you, and replies are slow or missed.",
        "Customers need to see your work before they trust you.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet:
        "If you only want leads at a set cost, paid campaigns are more direct. Regular posting builds trust and recall, which makes those campaigns work better.",
    },
    includes: {
      title: "What is included in our social media marketing services?",
      intro: "Choose full management, or the parts your team doesn't have time for.",
      groups: [
        {
          title: "Strategy",
          items: ["Audience and competitor review", "Platform selection", "Content themes and tone of voice", "Monthly content calendar"],
        },
        {
          title: "Content",
          items: ["Post and carousel design", "Captions", "Reels and short-form video planning", "Festival and campaign creatives"],
        },
        {
          title: "Management",
          items: ["Profile setup and clean-up", "Scheduling and publishing", "Comment and message handling", "Community engagement"],
        },
        {
          title: "Reach and reporting",
          items: ["Boosted posts and social ads", "Audience targeting", "Reach and engagement tracking", "Enquiries from social media"],
        },
      ],
    },
    steps: {
      title: "How does monthly social media management work?",
      items: [
        { title: "Plan", text: "We draft the calendar around your products, offers and the questions customers ask." },
        { title: "Create", text: "We write, design and plan the videos. You send photos or clips from your side where they help." },
        { title: "Approve and publish", text: "You see posts before they go live. We schedule them and handle replies as agreed." },
        { title: "Learn", text: "We look at what people saved, shared and asked about, and use it to plan the next month." },
      ],
    },
    compare: {
      title: "Which social media platform is best for your business?",
      intro: "You rarely need all of them. One or two done well beat five done in a hurry.",
      head: ["Platform", "Works well for", "What to post"],
      rows: [
        ["Instagram", "Consumer brands, food, retail, interiors", "Reels, product photos, customer stories"],
        ["Facebook", "Local businesses and community groups", "Offers, events, updates, reviews"],
        ["LinkedIn", "B2B, SaaS and professional services", "Expertise, project stories, hiring news"],
        ["YouTube", "Products that need explaining", "Demos, how-to videos, Shorts"],
      ],
    },
    local: {
      title: "Social media for Coimbatore businesses",
      intro: "The best content usually comes from what is already happening at your business. Here is where we would start.",
      items: [
        { title: "Shops, restaurants and brands", text: "Short videos of products, people and preparation. Plan early for Pongal, Tamil New Year, Onam and Deepavali." },
        { title: "Manufacturers", text: "Machines running, quality checks and finished orders. LinkedIn and YouTube let distant buyers see your factory before they visit." },
        { title: "Hospitals, schools and colleges", text: "Answers from your own doctors and teachers, in Tamil and English where your audience uses both." },
      ],
    },
    faqs: [
      { q: "How much does social media marketing cost in Coimbatore?", a: "It depends on the number of platforms, how many posts and videos you need each month, and whether you run ads. Khayra gives you a quote after a free call, with any ad spend shown separately." },
      { q: "What does a social media marketing company do?", a: "It plans what to post, creates the designs and captions, publishes them, replies to comments and messages, runs paid promotion and reports on what worked." },
      { q: "Which platforms should my business be on?", a: "The ones your customers already use. Consumer brands often start with Instagram and Facebook, and B2B companies with LinkedIn. We recommend a mix after looking at your audience." },
      { q: "How often should we post?", a: "Often enough to stay familiar, and only as often as you can keep the quality up. We agree on a number of posts for each platform when we plan the calendar." },
      { q: "Do I need to provide photos and videos?", a: "Real photos of your work, team and products help a lot, and phone photos are often fine. We handle design, captions and planning around what you can share." },
      { q: "Will I approve posts before they go live?", a: "Yes. You see the calendar and the creatives first, and can ask for changes before anything is published." },
      { q: "Can social media bring sales?", a: "It can, especially with paid campaigns behind the best content. Regular posting mostly builds awareness and trust, so we track enquiries as well as likes." },
    ],
    related: [
      { slug: "branding", why: "Give every post the same recognizable look." },
      { slug: "performance-marketing", why: "Turn your best content into campaigns that bring leads." },
      { slug: "website-development", why: "Give followers somewhere useful to land." },
    ],
    cta: {
      title: "Let's look at your profiles together",
      text: "Send us your handles and tell us who you want to reach. We'll talk through what to keep, what to change and where to focus.",
      button: "Book a Free Social Media Call",
    },
  },

  "performance-marketing": {
    slug: "performance-marketing",
    name: "Performance Marketing",
    icon: `${I}/performance-marketing.svg`,
    metaTitle: "Performance Marketing Agency in Coimbatore | Khayra Tech",
    metaDescription:
      "Khayra is a performance marketing agency in Coimbatore. We run Google and Meta Ads, landing pages and tracking, managed around your cost per lead.",
    keywords: {
      primary: "performance marketing agency in Coimbatore",
      supporting: ["performance marketing services", "Meta Ads agency Coimbatore", "Facebook ads", "lead generation", "cost per lead"],
    },
    title: "Performance marketing in Coimbatore, measured in leads",
    lead: "Clicks don’t pay the bills. Khayra is a performance marketing agency in Coimbatore that runs Google and Meta Ads, improves the pages they lead to, and follows each rupee through to an enquiry or an order.",
    artLabel: "Illustration of a funnel from ad to landing page to enquiry to customer",
    answer: {
      question: "What is performance marketing?",
      paragraphs: [
        "Performance marketing is paid advertising judged by actions you can count, such as leads, orders or sign-ups, instead of views alone. Each campaign has a target, such as a cost per lead, and is adjusted against it.",
        "Khayra Technologies runs performance marketing campaigns in Coimbatore across Google Ads and Meta Ads, which covers Facebook and Instagram.",
      ],
      facts: [
        { label: "Best for", value: "Businesses that can count a lead, an order or a booking" },
        { label: "Time to results", value: "First data soon after launch; steadier after testing" },
        { label: "How it is priced", value: "A management fee, with ad spend shown separately" },
        { label: "Area served", value: "Coimbatore, Tamil Nadu" },
      ],
    },
    fit: {
      title: "This is a good fit if",
      signs: [
        "You spend on ads and want to know what each lead costs.",
        "You get clicks, but few of them become enquiries.",
        "You run an online store and want more orders from the same budget.",
        "Google and Meta campaigns are run separately, with no shared view.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet:
        "If your website can't take an enquiry or an order yet, fix that first. Paid traffic only pays off when there is somewhere for it to go.",
    },
    includes: {
      title: "What is included in our performance marketing services?",
      intro: "Ads, pages and tracking are handled together, because a weak link in one hides the results of the others.",
      groups: [
        {
          title: "Campaigns",
          items: ["Google Ads management", "Meta Ads management", "Lead generation campaigns", "E-commerce advertising"],
        },
        {
          title: "Audiences and creative",
          items: ["Audience research and segmentation", "Remarketing", "Ad copy and design", "Creative testing"],
        },
        {
          title: "Landing pages",
          items: ["Landing page improvements", "Form and checkout review", "A/B testing", "Conversion rate optimization"],
        },
        {
          title: "Tracking",
          items: ["Conversion and event setup", "Lead source tracking", "Channel comparison", "Campaign performance reports"],
        },
      ],
    },
    steps: {
      title: "How does a performance marketing campaign work?",
      items: [
        { title: "Work out the numbers", text: "We start with what a customer is worth to you, so we know what a lead can cost." },
        { title: "Set up tracking", text: "Forms, calls, WhatsApp clicks and orders are measured before the first ad goes live." },
        { title: "Test", text: "We run a few audiences and messages side by side, with a limited budget for each." },
        { title: "Scale", text: "Budget moves to what works. We raise it in steps and watch the cost per lead as we go." },
      ],
    },
    compare: {
      title: "How is performance marketing measured?",
      intro: "Each one answers a different question. Your goal decides which one leads.",
      head: ["Measure", "What it tells you", "How it is worked out"],
      rows: [
        ["Cost per lead", "What you pay for one enquiry", "Ad spend ÷ leads"],
        ["Conversion rate", "How well the page does its job", "Conversions ÷ visits"],
        ["Customer acquisition cost", "What you pay for one customer", "Sales and marketing spend ÷ new customers"],
        ["Return on ad spend", "What the ads earn back", "Revenue from ads ÷ ad spend"],
      ],
    },
    local: {
      title: "Performance marketing for Coimbatore businesses",
      intro: "A good lead looks different in every business, so we agree on the definition before we spend anything.",
      items: [
        { title: "Real estate", text: "Count site visits as well as form fills. A cheap lead who never visits costs more than it looks." },
        { title: "Online stores", text: "Track repeat orders and returns along with the first sale, so budget goes to products that make money." },
        { title: "B2B and manufacturing", text: "Sales take longer, so we track quote requests and qualified calls. Your sales team’s feedback shapes the targeting." },
      ],
    },
    faqs: [
      { q: "How much does performance marketing cost?", a: "You pay for two things: the ads themselves and the work of managing them. The ad budget depends on your market and the number of leads you need. Khayra quotes the management fee separately after a free call." },
      { q: "What is the difference between digital marketing and performance marketing?", a: "Digital marketing covers everything you do online, including SEO, social media and content. Performance marketing is the part where you pay for ads and judge them by measurable actions." },
      { q: "Which platforms do you use?", a: "Mainly Google and Meta, which includes Facebook and Instagram. We suggest others when your audience is there, such as LinkedIn for B2B." },
      { q: "How is the budget split between platforms?", a: "We start from your goal and where demand already exists, then shift money based on the cost and quality of leads from each platform." },
      { q: "What if the leads are poor quality?", a: "Tell us which ones. We use your feedback to tighten targeting, change the form or adjust the offer. A cheap lead that never buys is not a good result." },
      { q: "Can you guarantee a number of leads?", a: "No. Results depend on your market, offer, pricing and follow-up. We set a target together, show you the data and explain what we are changing." },
    ],
    related: [
      { slug: "sem", why: "Focus on paid search alone, if that is where your buyers are." },
      { slug: "website-development", why: "Build landing pages around a single offer." },
      { slug: "social-media-marketing", why: "Build the trust that makes ads easier to click." },
    ],
    cta: {
      title: "Know what your next lead will cost",
      text: "Tell us what you sell and what you spend today. We'll talk through your numbers and where to look first.",
      button: "Book a Free Campaign Call",
    },
  },

  "website-development": {
    slug: "website-development",
    name: "Website Design & Development",
    icon: `${I}/website-development.svg`,
    metaTitle: "Website Development Company in Coimbatore | Khayra Tech",
    metaDescription:
      "Khayra is a website design and development company in Coimbatore. We build business sites, online stores, WordPress sites and landing pages.",
    keywords: {
      primary: "website development company in Coimbatore",
      supporting: ["web design company in Coimbatore", "website design Coimbatore", "ecommerce website development", "WordPress development", "website cost"],
    },
    title: "Website design and development in Coimbatore",
    lead: "A visitor should understand what you do, trust you and know what to do next. Khayra is a website development company in Coimbatore that builds fast, mobile-friendly websites, online stores and landing pages around those three things.",
    artLabel: "Illustration of the same website on a desktop browser and a phone",
    answer: {
      question: "What does a website development company do?",
      paragraphs: [
        "A website development company plans, designs, builds and maintains websites. Web design covers how pages look and read. Web development turns that design into a working site with forms, payments and an editing system.",
        "Khayra Technologies does both for businesses in Coimbatore, along with the speed, SEO and tracking setup a new site needs at launch.",
      ],
      facts: [
        { label: "Best for", value: "New businesses, dated sites and online stores" },
        { label: "Time to build", value: "Depends on pages, features and content; agreed at the start" },
        { label: "How it is priced", value: "Quoted by project, after the scope is agreed" },
        { label: "Area served", value: "Coimbatore, Tamil Nadu" },
      ],
    },
    fit: {
      title: "A new or rebuilt website makes sense if",
      signs: [
        "Your site is slow or awkward to use on a phone.",
        "You need a developer for every small text change.",
        "Visitors arrive, look around and leave without contacting you.",
        "Your business has changed, and your website hasn't.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet:
        "If your site works well and simply gets few visitors, a redesign won't fix that. SEO or ads will do more for the same money.",
    },
    includes: {
      title: "What is included in our website development services?",
      intro: "We can handle the whole project, or redesign and repair what you have.",
      groups: [
        {
          title: "Design",
          items: ["Page structure and navigation", "UI/UX design", "Mobile-first layouts", "Website redesign"],
        },
        {
          title: "Build",
          items: ["Business websites", "WordPress development", "E-commerce stores", "Landing pages"],
        },
        {
          title: "Ready to be found",
          items: ["Technical SEO setup", "Page speed optimization", "Analytics and form tracking", "Redirects from your old pages"],
        },
        {
          title: "After launch",
          items: ["Maintenance and updates", "Backups and fixes", "Help with editing your content", "Ongoing improvements"],
        },
      ],
    },
    steps: {
      title: "How does the website development process work?",
      items: [
        { title: "Plan", text: "We agree on the goal, the pages you need and what each visitor should be able to do." },
        { title: "Design", text: "You see the key pages on desktop and mobile, and we refine them before any code is written." },
        { title: "Build and test", text: "We develop the site, add your content and check it on different phones and browsers." },
        { title: "Launch and support", text: "We move the site live, set up redirects and tracking, and stay on hand for changes." },
      ],
    },
    compare: {
      title: "Which type of website does your business need?",
      intro: "Start with the job it has to do. You can add to it later.",
      head: ["Type", "Choose it when", "What it needs"],
      rows: [
        ["Business website", "Customers check you out before they call", "Services, proof of work, clear contact options"],
        ["Online store", "You sell products directly", "Product pages, payments, delivery details"],
        ["Landing page", "You are running ads for one offer", "One message, one form, no distractions"],
        ["Redesign", "The site is dated but already ranks", "New design, kept content, careful redirects"],
      ],
    },
    local: {
      title: "Websites for Coimbatore businesses",
      intro: "What a website must prove depends on who is visiting. We plan the first screen around that question.",
      items: [
        { title: "Manufacturers and exporters", text: "Buyers look for a product catalogue, specifications, certifications and a quick way to request a quote." },
        { title: "Clinics, schools and local services", text: "Visitors want timings, location, fees or courses, and a tap-to-call button that works on a phone." },
        { title: "Textile and retail brands", text: "Shoppers need clear photos, sizes, delivery details and a short checkout with UPI." },
      ],
    },
    faqs: [
      { q: "What is the difference between web design and web development?", a: "Web design decides how the site looks, reads and flows. Web development builds it and makes it work. Most projects need both, and we handle them together." },
      { q: "How do I choose a web design company in Coimbatore?", a: "Open their own website on your phone first. Ask who owns the domain, hosting and code, how you will edit the site, and what support costs after launch." },
      { q: "How much does a website cost in Coimbatore?", a: "It depends on the number of pages, the features you need and whether content is ready. An online store takes more work than a single landing page. You get a quote after we agree on the scope." },
      { q: "How long does it take to build a website?", a: "A landing page is much quicker than a full website or store. Content and approvals often decide the pace, so we agree on a schedule for both at the start." },
      { q: "Can I update the website myself?", a: "Yes, if we build it on a system such as WordPress. We show you how to edit text, images and pages." },
      { q: "Will I lose my Google rankings if I redesign?", a: "A redesign can affect rankings if pages move or disappear. We lower that risk by listing your existing pages, keeping the ones that perform and redirecting the rest." },
      { q: "Do you write the content too?", a: "We can. Some clients send finished text, and others want help with writing or editing. We settle this in the plan, because it affects the timeline." },
    ],
    related: [
      { slug: "seo", why: "Bring steady search traffic to the finished site." },
      { slug: "branding", why: "Settle the logo, colours and tone before design begins." },
      { slug: "performance-marketing", why: "Send visitors to your new pages and test what works." },
    ],
    cta: {
      title: "Tell us what your website needs to do",
      text: "Share your current site, if you have one, and what you want visitors to do. We'll talk through the simplest way to get there.",
      button: "Book a Free Website Call",
    },
  },

  branding: {
    slug: "branding",
    name: "Branding & Creative Design",
    icon: `${I}/branding-design.svg`,
    metaTitle: "Branding Agency in Coimbatore | Logo Design | Khayra Tech",
    metaDescription:
      "Khayra is a branding agency in Coimbatore for logo design, brand identity, guidelines, messaging and creative design that keep your business consistent.",
    keywords: {
      primary: "branding agency in Coimbatore",
      supporting: ["logo design in Coimbatore", "branding company in Coimbatore", "brand identity design", "graphic design services", "logo design cost"],
    },
    title: "Branding and logo design in Coimbatore people remember",
    lead: "Your logo, colours and words should look like they come from one business, wherever a customer meets you. Khayra is a branding agency in Coimbatore that designs the identity and the everyday material that carries it.",
    artLabel: "Illustration of a brand board with a logo, colours, lettering and a business card",
    answer: {
      question: "What does a branding agency do?",
      paragraphs: [
        "A branding agency decides how a business should look, sound and be remembered, then designs the material to match. That usually includes a logo, colours, lettering, key messages and guidelines for using them.",
        "Khayra Technologies offers logo design, brand identity and creative design in Coimbatore for new businesses and for established ones that need a refresh.",
      ],
      facts: [
        { label: "Best for", value: "New launches, and businesses whose material looks mismatched" },
        { label: "Time to complete", value: "Depends on scope and feedback rounds; agreed at the start" },
        { label: "How it is priced", value: "Quoted by project, based on what you need designed" },
        { label: "Area served", value: "Coimbatore, Tamil Nadu" },
      ],
    },
    fit: {
      title: "Branding work helps if",
      signs: [
        "Your website, posts and brochures look like three different companies.",
        "You are launching and need to look established from day one.",
        "Customers struggle to say how you differ from others.",
        "Each new designer starts again, because nothing is written down.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet:
        "If you are still testing whether people want your product, a simple logo and a clear landing page are enough. Invest in a full identity once the offer is settled.",
    },
    includes: {
      title: "What is included in our branding services?",
      intro: "Take the full identity, or the pieces you are missing.",
      groups: [
        {
          title: "Identity",
          items: ["Logo design", "Colour palette", "Typography", "Brand guidelines"],
        },
        {
          title: "Messaging",
          items: ["Brand positioning", "Tagline and key messages", "Tone of voice", "Company introduction"],
        },
        {
          title: "Marketing design",
          items: ["Social media creatives", "Advertising banners", "Campaign creatives", "Brochures and flyers"],
        },
        {
          title: "Business material",
          items: ["Presentation design", "Business cards and letterheads", "Document templates", "Visual content for your website"],
        },
      ],
    },
    steps: {
      title: "How does the branding process work?",
      items: [
        { title: "Listen", text: "We learn who you serve, who you compete with and how you want to be seen." },
        { title: "Explore", text: "We present design directions, with the reasoning behind each, and you choose one to develop." },
        { title: "Refine", text: "We work through your feedback and test the design at real sizes, from a phone icon to a signboard." },
        { title: "Hand over", text: "You receive the final files and guidelines, so anyone can use the brand correctly." },
      ],
    },
    compare: {
      title: "What branding does your business need at each stage?",
      intro: "A brand can grow in stages. Here is a sensible order.",
      head: ["Stage", "What to have", "What can wait"],
      rows: [
        ["Just starting", "Logo, colours, one-line description", "Full guidelines"],
        ["Growing", "Guidelines, social templates, sales deck", "A complete rebrand"],
        ["Established", "Consistent use across teams and partners", "New designs for their own sake"],
        ["Changing direction", "New positioning first, then design", "Reprinting everything at once"],
      ],
    },
    local: {
      title: "Branding for Coimbatore businesses",
      intro: "Your brand has to work in the places your customers see it. That changes what we design first.",
      items: [
        { title: "Family businesses", text: "A name people have trusted for years is worth keeping. We refresh the look without losing what customers recognize." },
        { title: "Manufacturers and exporters", text: "The brand appears on machines, cartons, catalogues and trade fair stalls, so it has to stay clear in one colour." },
        { title: "Food, textile and retail", text: "Packaging and labels do the selling. They need to read well on a shelf and as a small photo in an online store." },
      ],
    },
    faqs: [
      { q: "How much does logo design cost in Coimbatore?", a: "It depends on whether you need a logo alone or a full identity with guidelines and templates. The number of design options also affects the price. Khayra gives you a fixed scope and a quote after a free call." },
      { q: "How do I choose a branding agency?", a: "Ask how they research your market, how many options and revisions you get, and whether you will own the final files." },
      { q: "What is the difference between a logo and a brand identity?", a: "A logo is one mark. A brand identity also covers colours, lettering, image style and tone of voice, plus rules for using them together." },
      { q: "Can you refresh our existing logo?", a: "Yes. If customers already recognize it, a careful refresh is often better than starting over. We look at what to keep first." },
      { q: "What files will I receive?", a: "Final logo files for print and screen, in colour and single-colour versions. If guidelines are part of your project, you receive those as a document too." },
      { q: "How many design options and revisions are included?", a: "We agree on both in your quote, so you know before the work starts." },
      { q: "Can you design only social media posts or a presentation?", a: "Yes. If you already have brand guidelines, we work within them." },
    ],
    related: [
      { slug: "website-development", why: "Put the new identity to work on your site." },
      { slug: "social-media-marketing", why: "Keep the same look in every post." },
      { slug: "performance-marketing", why: "Use clear, consistent creative in your ads." },
    ],
    cta: {
      title: "Show us how your brand looks today",
      text: "Bring your logo, website or a few posts. We'll talk through what is working, what is not and what to do first.",
      button: "Book a Free Branding Call",
    },
  },
};

export const allPages: Record<AnySlug, ServicePageContent> = { ...servicePages, ...saasPages };
