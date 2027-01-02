import type { SaasSlug, ServicePageContent } from "./service-pages";

// Copy for /saas-partner-services and the five pages under it.
// Same shape and layout as src/data/service-pages.ts.

const I = "/icons/saas";

export const saasPages: Record<SaasSlug, ServicePageContent> = {
  "saas-partner-services": {
    slug: "saas-partner-services",
    name: "SaaS Partner Services",
    icon: `${I}/partners.svg`,
    metaTitle: "SaaS Channel Partner in India | Khayra Tech",
    metaDescription:
      "Khayra is a SaaS channel partner in India. We help software companies with sales, reselling, B2B lead generation, marketing and customer onboarding.",
    keywords: {
      primary: "SaaS channel partner in India",
      supporting: ["SaaS partner services", "SaaS sales partner", "software sales partner", "go-to-market partner for SaaS"],
    },
    title: "SaaS partner services to sell, launch and support your software",
    lead: "You build the product. Khayra is a SaaS channel partner in India that finds the buyers, runs the sales conversations and gets new customers using what they bought.",
    artLabel: "Illustration of a path from finding buyers, to selling, to onboarding",
    answer: {
      question: "What does a SaaS channel partner do?",
      paragraphs: [
        "A SaaS channel partner helps a software company sell to customers it does not reach directly. Depending on the agreement, the partner finds buyers, runs demos, resells subscriptions, sets up the software or supports customers after the sale.",
        "Khayra Technologies offers five SaaS partner services: sales and reselling, B2B lead generation, channel partner development, digital marketing, and implementation with customer onboarding. You can take one or combine them.",
      ],
      facts: [
        { label: "Best for", value: "SaaS companies that need more reach without hiring a full team first" },
        { label: "Services", value: "Sales, leads, partner network, marketing and onboarding" },
        { label: "How it is priced", value: "Fee, commission or both, agreed before work starts" },
        { label: "Based in", value: "Coimbatore, Tamil Nadu, India" },
      ],
    },
    fit: {
      title: "A SaaS partner is a good fit if",
      signs: [
        "Your product works, but too few of the right people know about it.",
        "Founders are still running every demo.",
        "You want customers in a market where you have no team.",
        "New customers sign up, then need help to get started.",
      ],
      notYetTitle: "When to wait",
      notYet: "If you have no paying customers yet, sell to the first few yourself. What you learn in those conversations is what a partner needs to sell well.",
    },
    includes: {
      title: "How can a SaaS partner support you?",
      intro: "Start where growth is stuck. You can add the other parts later.",
      groups: [
        { title: "Find buyers", items: ["Ideal customer profile", "Outreach to decision-makers", "SEO, content and ads", "Lead qualification"] },
        { title: "Close deals", items: ["Discovery calls", "Product demos", "Proposals and follow-up", "Software reselling"] },
        { title: "Widen your reach", items: ["Partner programme design", "Reseller recruitment", "Partner training", "Shared sales material"] },
        { title: "Keep customers", items: ["Account setup", "Data import support", "User training", "Early check-ins"] },
      ],
    },
    steps: {
      title: "How does a SaaS partnership start?",
      items: [
        { title: "Learn the product", text: "We go through your product, pricing, customers and the objections you hear most." },
        { title: "Agree the terms", text: "We settle the target market, who does what, how leads are recorded and how we are paid." },
        { title: "Start small", text: "We begin with one customer type and one message, so we both see early what works." },
        { title: "Review and expand", text: "We share what buyers say, adjust the pitch, then add markets, partners or services." },
      ],
    },
    compare: {
      title: "SaaS partner or in-house sales team?",
      intro: "Many companies end up with both. The question is which comes first.",
      head: ["", "Channel partner", "In-house team"],
      rows: [
        ["Starting cost", "Lower fixed cost, with a share of sales", "Salaries, tools and hiring time"],
        ["Control", "Shared, and set by your agreement", "Full control of message and process"],
        ["Product knowledge", "Needs your training and updates", "Builds daily inside the company"],
        ["Best for", "New regions, new segments and testing demand", "Core market and complex, strategic deals"],
      ],
    },
    local: {
      title: "SaaS partner services by type of product",
      intro: "How your product is sold decides which service matters first.",
      items: [
        { title: "Low-priced, self-service tools", text: "A sales call may cost more than the subscription. Marketing and smooth onboarding matter most." },
        { title: "Software for small and mid-sized businesses", text: "Owners want a demo and a person to call. Sales, reselling and setup work well together." },
        { title: "Higher-priced business systems", text: "Several people decide. Good lead research, patient follow-up and a clear implementation plan win the deal." },
      ],
    },
    faqs: [
      { q: "What are SaaS partner services?", a: "They are services that help a software company sell and support its product through an outside team. At Khayra, they cover software sales and reselling, B2B lead generation, channel partner development, SaaS marketing, and implementation with customer onboarding." },
      { q: "What is the difference between a SaaS partner and a marketing agency?", a: "A marketing agency usually stops when it delivers a lead. A SaaS partner can also run demos, close sales and help customers start using the product." },
      { q: "How does a SaaS channel partner get paid?", a: "Common models are a commission on sales, a margin on resold subscriptions, a monthly fee or a mix. We agree on the model before starting, based on your price, sales cycle and the work involved." },
      { q: "Do you need our product to be sold only through you?", a: "That depends on the agreement. Exclusivity is something we discuss openly, along with the market it would cover and what each side commits to." },
      { q: "Can we start with one service?", a: "Yes. Many products need help at one point, such as leads or onboarding. Start there and add more only if it makes sense." },
    ],
    related: [
      { slug: "saas-sales-reselling", why: "We present, sell and resell your software to the right buyers." },
      { slug: "b2b-lead-generation", why: "We find decision-makers with a real need and qualify them." },
      { slug: "channel-partner-development", why: "We help you design a partner programme and recruit resellers." },
      { slug: "saas-digital-marketing", why: "We bring in demos, trials and sign-ups through search, content and ads." },
      { slug: "implementation-onboarding", why: "We help new customers set up, learn and keep using the product." },
    ],
    cta: {
      title: "Tell us about your product",
      text: "Share what it does, who it is for and where growth is stuck. We'll tell you whether we are the right partner.",
      button: "Book a Free Partner Call",
    },
  },

  "saas-sales-reselling": {
    slug: "saas-sales-reselling",
    name: "SaaS Sales & Software Reselling",
    icon: `${I}/reselling.svg`,
    metaTitle: "SaaS Reseller Partner in India | Khayra Tech",
    metaDescription:
      "Looking for a SaaS reseller partner in India? Khayra runs demos, handles follow-up and resells your software, so you reach more buyers.",
    keywords: { primary: "SaaS reseller partner in India", supporting: ["software reselling services", "SaaS sales partner", "outsourced SaaS sales", "SaaS reseller commission"] },
    title: "SaaS sales and software reselling in India",
    lead: "Good software still needs someone to explain it, answer questions and ask for the order. Khayra is a SaaS reseller partner in India that does this on your behalf.",
    artLabel: "Illustration of software moving from a SaaS company through a partner to customers",
    answer: {
      question: "What is SaaS reselling?",
      paragraphs: [
        "SaaS reselling means a partner sells a software company's subscriptions to its own customers, usually for a margin or commission. The software company keeps building and hosting the product, while the reseller handles the sale and often the first line of contact.",
        "Khayra Technologies introduces your product to suitable buyers, runs demos, follows up and closes sales, either as a reseller or as your outsourced sales team.",
      ],
      facts: [
        { label: "Best for", value: "SaaS companies with a proven product and limited sales capacity" },
        { label: "Ways to work", value: "Reselling, or sales on your behalf" },
        { label: "How it is priced", value: "Commission, margin or fee, agreed in writing" },
        { label: "Based in", value: "Coimbatore, Tamil Nadu, India" },
      ],
    },
    fit: {
      title: "Reselling is a good fit if",
      signs: [
        "Customers usually buy after a demo or a conversation.",
        "You can give a partner a clear price list and margin.",
        "You want buyers in a region where you have no salespeople.",
        "Your team can't follow up every enquiry quickly.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet: "If customers buy online without speaking to anyone, a reseller adds cost. Put the money into marketing and a better trial instead.",
    },
    includes: {
      title: "What is included in our SaaS sales service?",
      intro: "We work from your sales process if you have one, or help you write the first version.",
      groups: [
        { title: "Preparation", items: ["Product and demo training", "Buyer and competitor notes", "Pitch and objection answers", "Price and discount rules"] },
        { title: "Selling", items: ["Introductions to buyers", "Discovery calls", "Product demos", "Proposals and follow-up"] },
        { title: "Reselling", items: ["Subscription sales", "Order handover", "Renewal reminders", "Upgrade conversations"] },
        { title: "Feedback", items: ["Pipeline updates", "Reasons deals are lost", "Feature requests from buyers", "Regular review calls"] },
      ],
    },
    steps: {
      title: "How does the SaaS sales process work?",
      items: [
        { title: "Train", text: "We learn your product until we can demo it and answer the hard questions." },
        { title: "Target", text: "We agree on the buyers to approach first and how each lead is recorded." },
        { title: "Sell", text: "We run calls and demos, send proposals and follow up until there is a clear answer." },
        { title: "Hand over", text: "You receive a complete record of the customer, what they bought and what they expect." },
      ],
    },
    compare: {
      title: "Reseller, referral partner or sales agent?",
      intro: "The names are often mixed up. The difference is who sells and who signs.",
      head: ["Model", "What the partner does", "Who the customer contracts with"],
      rows: [
        ["Referral partner", "Introduces the buyer, then steps back", "You"],
        ["Sales agent", "Runs the sale on your behalf", "You"],
        ["Reseller", "Sells the subscription to its own customer", "Usually the reseller"],
      ],
    },
    local: {
      title: "Selling software to Indian businesses",
      intro: "Buying habits change how you should sell. These are the points we plan for.",
      items: [
        { title: "Owner-led companies", text: "The owner often decides alone and wants to speak to a person. Keep the demo short and about their day, not your features." },
        { title: "Teams using spreadsheets", text: "Your real competitor is the sheet they already know. Show how their own data moves across." },
        { title: "Price-aware buyers", text: "Show prices in rupees, explain GST and make the annual saving clear. Hidden costs end conversations." },
      ],
    },
    faqs: [
      { q: "How much commission does a SaaS reseller get?", a: "It varies with the price of the product and how much the partner does. A partner who only introduces a buyer earns less than one who sells, sets up and supports the customer. We agree on the rate with you before any selling starts." },
      { q: "How do I choose a SaaS reseller partner?", a: "Ask which customers they would approach first, how they learn a new product, how leads are registered and what they report. Be careful if they promise a sales number before they have seen your product." },
      { q: "Who owns the customer relationship?", a: "That is set in the agreement. It should say who invoices the customer, who supports them, who handles renewals and what happens if the partnership ends." },
      { q: "Will you sell competing products?", a: "We will tell you before we start if we work with something similar, so you can decide. Any exclusivity is written into the agreement." },
      { q: "Can you guarantee a number of sales?", a: "No. Sales depend on your product, price, market and competition. We commit to the agreed activity and honest reporting on what buyers say." },
    ],
    related: [
      { slug: "b2b-lead-generation", why: "Keep demos filled with qualified buyers." },
      { slug: "implementation-onboarding", why: "Help new customers start well after the sale." },
      { slug: "channel-partner-development", why: "Add more resellers once the pitch works." },
    ],
    cta: { title: "See if your product suits reselling", text: "Tell us what you sell, the price and who buys it today. We'll talk through which sales model fits.", button: "Book a Free Sales Call" },
  },

  "b2b-lead-generation": {
    slug: "b2b-lead-generation",
    name: "B2B Lead Generation",
    icon: `${I}/b2b-leads.svg`,
    metaTitle: "B2B Lead Generation Company in India | Khayra Tech",
    metaDescription:
      "Khayra is a B2B lead generation company in India. We research decision-makers, run outreach and qualify leads for SaaS and B2B companies.",
    keywords: { primary: "B2B lead generation company in India", supporting: ["B2B lead generation services", "SaaS lead generation", "B2B lead generation Coimbatore", "appointment setting", "LinkedIn lead generation"] },
    title: "B2B lead generation that reaches decision-makers",
    lead: "A long list of names is not a pipeline. Khayra is a B2B lead generation company in India that finds the people who can say yes, starts a relevant conversation and passes on the ones with a real need.",
    artLabel: "Illustration of a contact card being checked and marked as qualified",
    answer: {
      question: "What is B2B lead generation?",
      paragraphs: [
        "B2B lead generation is the process of finding businesses that may need your product, contacting the people who make the decision and checking whether there is a real opportunity. The result is a qualified lead your sales team can speak to.",
        "Khayra Technologies provides B2B lead generation services for SaaS companies and other businesses that sell to businesses, using research, LinkedIn, email, calls and paid campaigns.",
      ],
      facts: [
        { label: "Best for", value: "Companies that sell to a defined type of business" },
        { label: "Channels", value: "LinkedIn, email, phone, search and paid ads" },
        { label: "How it is priced", value: "Quoted by target market, channels and volume" },
        { label: "Based in", value: "Coimbatore, Tamil Nadu, India" },
      ],
    },
    fit: {
      title: "B2B lead generation is a good fit if",
      signs: [
        "You can describe the kind of company that gets most from your product.",
        "Your salespeople spend more time searching than selling.",
        "Referrals bring good customers, but not enough of them.",
        "You get enquiries, and many turn out to be a poor match.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet: "If nobody on your side can follow up within a day or two, sort that out first. Good leads go cold quickly.",
    },
    includes: {
      title: "What is included in our B2B lead generation services?",
      intro: "Quality comes first. We would rather send fewer leads that your team wants to call.",
      groups: [
        { title: "Research", items: ["Ideal customer profile", "Target company list", "Decision-maker research", "Buying signals"] },
        { title: "Outreach", items: ["LinkedIn messages", "Email sequences", "Phone follow-up", "Meeting booking"] },
        { title: "Inbound", items: ["Landing pages", "Search and LinkedIn ads", "Guides and checklists", "Form and WhatsApp capture"] },
        { title: "Qualification", items: ["Need and timing checks", "Budget and decision process", "Notes for your sales team", "Lead feedback loop"] },
      ],
    },
    steps: {
      title: "How does B2B lead generation work?",
      items: [
        { title: "Define", text: "We agree on who counts as a good lead, and who does not." },
        { title: "Find", text: "We build a list of companies that match and identify the right person in each." },
        { title: "Reach", text: "We write short, relevant messages and follow up politely across a few channels." },
        { title: "Qualify", text: "We ask the questions that matter and hand over the lead with notes." },
      ],
    },
    compare: {
      title: "What makes a B2B lead qualified?",
      intro: "A name and a phone number are only the start. These four checks separate interest from opportunity.",
      head: ["Check", "Question to ask", "Warning sign"],
      rows: [
        ["Need", "What problem are you trying to fix?", "“Just send me the brochure”"],
        ["Fit", "How many people would use it?", "Too small, or needs something you don't do"],
        ["Decision", "Who else is involved in choosing?", "Your contact can't name anyone"],
        ["Timing", "What happens if nothing changes this quarter?", "No reason to act now"],
      ],
    },
    local: {
      title: "B2B lead generation for different sellers",
      intro: "The right person to contact depends on what you sell.",
      items: [
        { title: "SaaS companies", text: "Start with the person who feels the problem daily. They bring in the budget holder once they see the value." },
        { title: "Manufacturers", text: "Purchase and plant heads look for capacity, quality and delivery. Lead with specifications, not slogans." },
        { title: "Professional services", text: "Owners and finance heads buy trust first. A useful opinion on their situation beats a list of services." },
      ],
    },
    faqs: [
      { q: "How much does B2B lead generation cost in India?", a: "It depends on how narrow your target market is, which channels are used and how much qualification you need. Senior decision-makers in a small niche take more work than a broad list. Khayra gives you a quote after a free call." },
      { q: "How long does B2B lead generation take?", a: "Paid campaigns can bring enquiries soon after launch. Outreach needs time for research, replies and follow-up, and B2B buyers often take weeks or months to decide." },
      { q: "What is the difference between a lead and a qualified lead?", a: "A lead has shown some interest or matches your target. A qualified lead has a real need, suits your product, and includes someone who can influence the decision." },
      { q: "Do you sell lists of contacts?", a: "No. Bought lists are often out of date, and the people on them never asked to hear from you. We research companies that match your profile and contact people with a relevant reason." },
      { q: "Can you guarantee a number of leads?", a: "No honest company can, because replies depend on your offer and market. We agree on activity and quality standards, then report openly on both." },
    ],
    related: [
      { slug: "saas-sales-reselling", why: "Have us run the demos as well." },
      { slug: "saas-digital-marketing", why: "Bring buyers to you through search and content." },
      { slug: "performance-marketing", why: "Add paid campaigns measured by cost per lead." },
    ],
    cta: { title: "Describe your ideal customer", text: "Tell us who buys from you today. We'll talk through how to find more companies like them.", button: "Book a Free Lead Generation Call" },
  },

  "channel-partner-development": {
    slug: "channel-partner-development",
    name: "SaaS Channel Partner Development",
    icon: `${I}/partners.svg`,
    metaTitle: "SaaS Channel Partner Program Development | Khayra Tech",
    metaDescription:
      "Khayra helps SaaS companies build a channel partner program: choosing the model, setting terms, recruiting resellers and training them to sell.",
    keywords: { primary: "SaaS channel partner program development", supporting: ["how to build a SaaS partner program", "reseller recruitment", "SaaS reseller program", "referral partner vs reseller"] },
    title: "SaaS channel partner program development",
    lead: "Signing partners is easy. Getting them to sell is the hard part. We help you design a channel partner program, recruit partners who suit it and support them until they close deals.",
    artLabel: "Illustration of a software company connected to a network of partners",
    answer: {
      question: "What is a SaaS channel partner program?",
      paragraphs: [
        "A SaaS channel partner program is a set of rules, rewards and support that lets other companies sell, refer or set up your software. It covers who can join, what they earn, how leads are registered and what help they receive.",
        "Khayra Technologies helps SaaS companies plan the program, find suitable partners, prepare the sales material and keep partners active after they join.",
      ],
      facts: [
        { label: "Best for", value: "SaaS companies that already sell well directly" },
        { label: "Partner types", value: "Referral, agent, reseller and implementation partners" },
        { label: "How it is priced", value: "Quoted by scope, from program design to ongoing support" },
        { label: "Based in", value: "Coimbatore, Tamil Nadu, India" },
      ],
    },
    fit: {
      title: "A partner program makes sense if",
      signs: [
        "Your own team can sell the product in a repeatable way.",
        "Other firms already serve the customers you want.",
        "You have enough margin to reward a partner properly.",
        "Partners have joined before, and few of them sold anything.",
      ],
      notYetTitle: "When to wait",
      notYet: "If you are still changing the price or the pitch every month, partners will struggle. Settle those first.",
    },
    includes: {
      title: "What is included in channel partner development?",
      intro: "We can build the program from the start, or repair one that has gone quiet.",
      groups: [
        { title: "Program design", items: ["Partner model and tiers", "Commission and margin structure", "Lead registration rules", "Partner agreement outline"] },
        { title: "Recruitment", items: ["Ideal partner profile", "Partner research and outreach", "Screening calls", "Sign-up process"] },
        { title: "Enablement", items: ["Product and demo training", "Sales decks and price sheets", "Email and proposal templates", "First-deal support"] },
        { title: "Management", items: ["Partner check-ins", "Shared pipeline reviews", "Performance reports", "Reactivating quiet partners"] },
      ],
    },
    steps: {
      title: "How do you build a SaaS partner program?",
      items: [
        { title: "Choose the model", text: "Decide which jobs the partner does and which stay with you. The reward follows from that." },
        { title: "Write the rules", text: "Put commission, lead registration, support and exit terms in plain language." },
        { title: "Recruit a few", text: "Start with a small group that already serves your customers, and give them real attention." },
        { title: "Help them win once", text: "Work on each partner's first deal together. A first sale shows a partner that it can be done." },
      ],
    },
    compare: {
      title: "Which type of channel partner do you need?",
      intro: "Match the partner to your product. A simple product needs less help than a complex one.",
      head: ["Partner type", "Works well when", "What they need from you"],
      rows: [
        ["Referral partner", "Your team sells well but needs introductions", "A simple form and prompt payment"],
        ["Reseller", "Buyers want a local company to deal with", "Margin, training and a clear price list"],
        ["Implementation partner", "Setup takes skill or time", "Setup guides and a technical contact"],
        ["Technology partner", "Your product works better alongside theirs", "An integration and a shared story"],
      ],
    },
    local: {
      title: "Where to look for SaaS partners in India",
      intro: "The best partners already have your customer's trust. These groups are worth considering first.",
      items: [
        { title: "Accounting and tax firms", text: "They see how a business runs every month, which makes them natural partners for finance, billing and HR software." },
        { title: "IT and hardware dealers", text: "They already visit offices, shops and factories, and customers call them when something needs fixing." },
        { title: "Agencies and consultants", text: "They recommend tools as part of their work, and a good integration makes their own service stronger." },
      ],
    },
    faqs: [
      { q: "How much should you pay SaaS channel partners?", a: "Pay in proportion to the work. An introduction earns the least, a full sale earns more, and a partner who also sets up and supports the customer earns the most. Check that you still make money after support and hosting costs." },
      { q: "What is the difference between a referral partner and a reseller?", a: "A referral partner introduces a buyer and your team closes the sale. A reseller sells the subscription itself and usually manages the customer relationship." },
      { q: "Why do most partner programs fail?", a: "Common causes are signing too many partners too early, unclear lead rules, weak training and no one responsible for partners after they join." },
      { q: "How many partners should we start with?", a: "Start with a small number you can support personally. Learn what helps them sell, fix the program, then recruit more." },
      { q: "Do you manage partners after recruiting them?", a: "Yes, if you want us to. We can run check-ins, training and pipeline reviews, or hand over a working process to your team." },
    ],
    related: [
      { slug: "saas-sales-reselling", why: "Prove the pitch with us before recruiting others." },
      { slug: "implementation-onboarding", why: "Give partners' customers a reliable start." },
      { slug: "saas-digital-marketing", why: "Send partners leads and ready-made content." },
    ],
    cta: { title: "Plan a partner program that sells", text: "Tell us about your product, your margin and any partners you have. We'll talk through the model that fits.", button: "Book a Free Partner Program Call" },
  },

  "saas-digital-marketing": {
    slug: "saas-digital-marketing",
    name: "SaaS Digital Marketing",
    icon: `${I}/marketing.svg`,
    metaTitle: "SaaS Marketing Agency in India | Khayra Tech",
    metaDescription:
      "Khayra is a SaaS marketing agency in India. We bring software companies demos, trials and sign-ups through SEO, content, paid ads and better funnels.",
    keywords: { primary: "SaaS marketing agency in India", supporting: ["SaaS digital marketing", "B2B SaaS marketing", "SaaS SEO", "SaaS PPC", "trial to paid conversion"] },
    title: "SaaS digital marketing for demos, trials and sign-ups",
    lead: "People don't buy software because of its feature list. Khayra is a SaaS marketing agency in India that explains what your product fixes, reaches the people with that problem and improves the path to paying.",
    artLabel: "Illustration of a product page with a free trial button and an active user",
    answer: {
      question: "What is SaaS marketing?",
      paragraphs: [
        "SaaS marketing is how a software company attracts, converts and keeps subscribers. It differs from other marketing because revenue arrives monthly or yearly, so a customer who leaves early may never repay the cost of winning them.",
        "Khayra Technologies handles SaaS digital marketing across positioning, SEO, content, paid campaigns and the pages that lead to a demo or trial.",
      ],
      facts: [
        { label: "Best for", value: "SaaS companies that want more demos, trials or sign-ups" },
        { label: "Time to results", value: "Ads can bring visits early; SEO and content take months" },
        { label: "How it is priced", value: "Quoted by channels and scope, with ad spend shown separately" },
        { label: "Based in", value: "Coimbatore, Tamil Nadu, India" },
      ],
    },
    fit: {
      title: "SaaS marketing is a good fit if",
      signs: [
        "Visitors reach your site but can't tell what the product does.",
        "You get sign-ups, and most never come back.",
        "Competitors appear when people search for your category.",
        "You can't tell which channel brings customers who stay.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet: "If customers cancel soon after joining, fix onboarding first. More sign-ups would only hide the problem.",
    },
    includes: {
      title: "What is included in our SaaS marketing services?",
      intro: "We look at the whole path, from the first search to the first payment.",
      groups: [
        { title: "Positioning", items: ["Customer and competitor research", "Clear product message", "Homepage and feature pages", "Comparison and use-case pages"] },
        { title: "SEO and content", items: ["Category and problem keywords", "Articles that answer buyers", "Structure for AI answers", "Content updates"] },
        { title: "Paid campaigns", items: ["Google search ads", "LinkedIn and Meta ads", "Remarketing", "Landing page tests"] },
        { title: "Funnel", items: ["Demo and trial pages", "Sign-up form improvements", "Trial emails", "Tracking from visit to payment"] },
      ],
    },
    steps: {
      title: "How does SaaS marketing work?",
      items: [
        { title: "Find the message", text: "We speak to your team, and customers where possible, to learn why people buy." },
        { title: "Fix the path", text: "We improve the pages and forms before sending more people to them." },
        { title: "Bring visitors", text: "We start with searches closest to buying, then widen to problems and comparisons." },
        { title: "Follow the money", text: "We track which channels bring paying customers, and move effort there." },
      ],
    },
    compare: {
      title: "Which SaaS marketing channel should come first?",
      intro: "It depends on whether people already search for a product like yours.",
      head: ["Channel", "Use it first when", "Keep in mind"],
      rows: [
        ["Google Ads", "People search for your category by name", "Popular categories can be expensive"],
        ["SEO and content", "Buyers research and compare before a demo", "Needs months of steady work"],
        ["LinkedIn", "You sell to a specific job role", "Works best with a clear, narrow offer"],
        ["Partners", "Your buyers trust an adviser or dealer", "Partners need training and a margin"],
      ],
    },
    local: {
      title: "SaaS marketing by stage of growth",
      intro: "The right work changes as you grow. Doing it out of order wastes money.",
      items: [
        { title: "First customers", text: "Talk to buyers, write one clear page and test the message with a small budget." },
        { title: "Steady sign-ups", text: "Build search pages for your category, improve the trial and measure who turns into a customer." },
        { title: "Scaling up", text: "Add channels, comparison pages and partners, and watch how long it takes to earn back each customer's cost." },
      ],
    },
    faqs: [
      { q: "How much does a SaaS marketing agency cost in India?", a: "Cost depends on the channels, the amount of content and the size of your ad budget. We recommend a starting scope after a free call and show ad spend separately from our fee." },
      { q: "How is SaaS marketing different from B2B marketing?", a: "SaaS marketing has to win the customer and keep them, because revenue depends on renewals. It pays close attention to trials, product use and cancellations, as well as leads." },
      { q: "Should a SaaS company offer a free trial or a demo?", a: "Offer a trial when people can see the value by themselves in the first session. Offer a demo when the product needs setup, real data or several people to make sense. Some products benefit from both." },
      { q: "How can a SaaS product appear in AI answers?", a: "Publish clear pages on what the product does, who it suits, how it compares and what it costs. AI tools draw on pages they can read and on other sites that describe you consistently." },
      { q: "Which SaaS marketing metrics matter most?", a: "Cost to win a customer, the share of trials that become paid, revenue per customer and how many cancel. Traffic only matters if those improve." },
    ],
    related: [
      { slug: "b2b-lead-generation", why: "Reach named accounts while content builds." },
      { slug: "implementation-onboarding", why: "Turn more sign-ups into active users." },
      { slug: "seo", why: "See how our SEO work runs in detail." },
    ],
    cta: { title: "Find the weak step in your funnel", text: "Share your website and rough sign-up numbers. We'll talk through where more customers are being lost.", button: "Book a Free SaaS Marketing Call" },
  },

  "implementation-onboarding": {
    slug: "implementation-onboarding",
    name: "Software Implementation & Customer Onboarding",
    icon: `${I}/onboarding.svg`,
    metaTitle: "Software Implementation & Onboarding Services | Khayra",
    metaDescription:
      "Software implementation and customer onboarding services for SaaS companies. Khayra handles setup, data import, training and early check-ins.",
    keywords: { primary: "software implementation and customer onboarding services", supporting: ["SaaS customer onboarding", "SaaS implementation partner", "software onboarding checklist", "user training"] },
    title: "Software implementation and customer onboarding services",
    lead: "A customer who never gets started will not renew. We set up your software for new customers, train their team and stay close through the first weeks, so the sale becomes lasting use.",
    artLabel: "Illustration of an onboarding checklist with most steps complete",
    answer: {
      question: "What is software implementation and customer onboarding?",
      paragraphs: [
        "Software implementation is the setup work: creating accounts, adjusting settings, moving data and connecting other tools. Customer onboarding is the wider process of helping people learn the product and reach their first useful result.",
        "Khayra Technologies provides both for SaaS companies, acting as an extension of your team after the sale.",
      ],
      facts: [
        { label: "Best for", value: "SaaS products that need setup, data or training" },
        { label: "Time to complete", value: "Depends on users, data and integrations; planned at the start" },
        { label: "How it is priced", value: "Per customer, per project or monthly" },
        { label: "Based in", value: "Coimbatore, Tamil Nadu, India" },
      ],
    },
    fit: {
      title: "Onboarding support is a good fit if",
      signs: [
        "New customers pay, then take weeks to start.",
        "Your developers spend their days answering setup questions.",
        "Customers use one feature and ignore the rest.",
        "Cancellations often come in the first few months.",
      ],
      notYetTitle: "When to start elsewhere",
      notYet: "If every customer gets stuck on the same screen, change the product first. Training should not have to cover a design problem.",
    },
    includes: {
      title: "What is included in implementation and onboarding?",
      intro: "We follow your onboarding process, or write one with you and improve it customer by customer.",
      groups: [
        { title: "Setup", items: ["Kick-off call", "Account and user setup", "Settings and permissions", "Integration coordination"] },
        { title: "Data", items: ["Data checklist", "Spreadsheet clean-up", "Import and checking", "Sign-off with the customer"] },
        { title: "Training", items: ["Live sessions by role", "Short how-to guides", "Recorded walkthroughs", "Questions after training"] },
        { title: "Adoption", items: ["First-weeks check-ins", "Usage follow-up", "Feedback to your product team", "Handover to support"] },
      ],
    },
    steps: {
      title: "How does SaaS customer onboarding work?",
      items: [
        { title: "Kick off", text: "We confirm the customer's goal, the people involved and the date they want to be live." },
        { title: "Set up", text: "We configure the account, import the data and check it with the customer." },
        { title: "Train", text: "Each role learns the few tasks it will do every day, using the customer's own data." },
        { title: "Follow up", text: "We check in, answer questions and make sure people are really using it before handing over." },
      ],
    },
    compare: {
      title: "Self-service or guided onboarding?",
      intro: "Choose by how hard it is to reach the first useful result, not only by price.",
      head: ["Approach", "Choose it when", "Watch out for"],
      rows: [
        ["Self-service", "A user can succeed alone in one session", "People who get stuck and quietly leave"],
        ["Guided", "Setup needs decisions or some data", "Waiting on the customer for information"],
        ["Full implementation", "Many users, old data or connected systems", "Growing scope, and no clear owner on their side"],
      ],
    },
    local: {
      title: "Onboarding for different kinds of customers",
      intro: "The same software needs a different start in each workplace.",
      items: [
        { title: "Small businesses", text: "One person usually does everything. Keep setup short and offer WhatsApp help for quick questions." },
        { title: "Shop floors and field teams", text: "Training works best on the phone or tablet they will use, in the language they speak at work." },
        { title: "Larger teams", text: "Name one owner on the customer's side, train a few lead users first, then roll out by department." },
      ],
    },
    faqs: [
      { q: "How long does SaaS onboarding take?", a: "A simple tool can be ready in one session. Products with data to move, several teams or connected systems take longer. We agree on a go-live date with the customer at kick-off and plan backwards from it." },
      { q: "What is the difference between implementation and onboarding?", a: "Implementation makes the software ready to use. Onboarding makes people ready to use it. Most business software needs both." },
      { q: "How does onboarding reduce churn?", a: "Customers stay when the product becomes part of their routine. Onboarding helps them reach a useful result early, before doubts or old habits take over." },
      { q: "Can you onboard customers under our brand?", a: "Yes, this can be agreed. We can work as your onboarding team, using your email templates, guides and tone." },
      { q: "What should a software onboarding checklist include?", a: "The customer's goal, a named owner, user accounts, settings, data import, integrations, training by role, a go-live date and a check-in after launch." },
    ],
    related: [
      { slug: "saas-sales-reselling", why: "Have one team sell and set up the product." },
      { slug: "saas-digital-marketing", why: "Bring in customers who suit the product." },
      { slug: "channel-partner-development", why: "Teach partners to onboard customers too." },
    ],
    cta: { title: "Help new customers start well", text: "Tell us what happens between the sale and the first useful result. We'll talk through how to shorten it.", button: "Book a Free Onboarding Call" },
  },
};
