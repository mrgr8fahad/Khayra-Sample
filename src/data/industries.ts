import type { AnySlug } from "./service-pages";

// Copy for /industries and the page for each industry.
// Layout lives in src/app/industries/IndustryPage.tsx.

export type IndustrySlug =
  | "healthcare"
  | "education"
  | "real-estate"
  | "ecommerce"
  | "manufacturing"
  | "textiles"
  | "technology-saas"
  | "professional-services"
  | "hospitality"
  | "home-interiors";

/** How customers buy. Used by the filter on /industries. */
export type Buyer = "nearby" | "online" | "business";

export type Industry = {
  slug: IndustrySlug;
  name: string;
  icon: string;
  /** One or two lines for cards and the homepage. */
  short: string;
  buyers: Buyer[];
  start: AnySlug[];
  metaTitle: string;
  metaDescription: string;
  keywords: { primary: string; supporting: string[] };
  title: string;
  lead: string;
  art: { search: string; chips: string[] };
  answer: { question: string; paragraphs: string[]; facts: { label: string; value: string }[] };
  searches: { title: string; intro: string; rows: [search: string, means: string, page: string][] };
  help: { title: string; items: { slug: AnySlug; text: string }[] };
  /** Advertising rules for regulated fields. General information with links to the official text. */
  rules?: { title: string; intro: string; points: string[]; note: string; links: { label: string; href: string }[] };
  local: { title: string; items: { title: string; text: string }[] };
  faqs: { q: string; a: string }[];
  related: IndustrySlug[];
  cta: { title: string; text: string; button: string };
};

const I = "/icons/dm/industries";

export const industriesHub = {
  metaTitle: "Industries We Serve in Coimbatore | Khayra Tech",
  metaDescription:
    "Digital marketing by industry from Khayra in Coimbatore: healthcare, education, real estate, e-commerce, manufacturing, textiles, IT, hospitality and more.",
  title: "Digital marketing for your industry",
  lead: "A patient choosing a clinic and a factory buying pumps don't search, compare or decide in the same way. Khayra plans marketing around how your customers buy.",
  answer: {
    question: "Which industries does Khayra work with?",
    paragraphs: [
      "Khayra Technologies offers digital marketing for ten industries: healthcare, education, real estate, e-commerce and retail, manufacturing, textiles and apparel, technology and SaaS, professional services, hospitality and food, and home building and interiors.",
      "The services are similar across industries. What changes is the order, the message, the timing and, in some fields, what you are allowed to say in an ad.",
    ],
  },
  differences: {
    title: "What changes from one industry to another?",
    items: [
      { title: "How long people take to decide", text: "Lunch is chosen in minutes. An apartment or a machine can take months, so follow-up matters more than the first click." },
      { title: "Who makes the decision", text: "A shopper decides alone. A hospital, school or factory often has several people to convince, each with different questions." },
      { title: "When demand arrives", text: "Admissions, festivals, weddings and budgets all have seasons. Planning starts well before the rush." },
      { title: "What you can say", text: "Doctors, property developers, schools, accountants and lawyers all have advertising rules. Good marketing starts by knowing them." },
    ],
  },
  faqs: [
    { q: "Do you need a marketing agency that knows your industry?", a: "It helps, because buyers, seasons and rules differ. What matters most is whether the agency asks good questions about your customers before it suggests a channel." },
    { q: "Which digital marketing channel works best for my industry?", a: "Start with how customers find you. If they search when they need you, begin with SEO and Google Ads. If they need to see your work first, begin with social media. If they buy after long research, invest in clear pages and follow-up." },
    { q: "My industry is not listed. Can you still help?", a: "Yes. Tell us who your customers are and how they choose today. If we don't think we can help, we will say so." },
    { q: "Do you work with companies outside Coimbatore?", a: "We are based in Coimbatore, and the work can be done online. Tell us where your customers are and we will plan around that." },
  ],
  cta: { title: "Tell us what you do", text: "Share your industry, your area and what you want more of. We'll talk through where to start.", button: "Book a Free Call" },
};

const area = { label: "Area served", value: "Coimbatore, Tamil Nadu" };

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: `${I}/healthcare.svg`,
    short: "Patients look for a clinic nearby, check timings and doctors, then call. Being easy to find and accurate matters most.",
    buyers: ["nearby"],
    start: ["seo", "website-development"],
    metaTitle: "Healthcare Digital Marketing in Coimbatore | Khayra Tech",
    metaDescription:
      "Healthcare digital marketing in Coimbatore for hospitals and clinics: local SEO, clear websites and patient education that respects NMC advertising rules.",
    keywords: { primary: "healthcare digital marketing in Coimbatore", supporting: ["hospital digital marketing", "SEO for hospitals and clinics", "doctor digital marketing", "NMC advertising guidelines"] },
    title: "Healthcare digital marketing in Coimbatore",
    lead: "Patients need accurate information quickly: who you are, what you treat, when you are open and how to reach you. We help hospitals and clinics provide it, within the rules for medical advertising.",
    art: { search: "skin clinic open now", chips: ["Timings", "Doctors", "Directions"] },
    answer: {
      question: "What is healthcare digital marketing?",
      paragraphs: [
        "Healthcare digital marketing helps patients find and understand a hospital, clinic or diagnostic centre online. It includes local SEO, an accurate Google Business Profile, a clear website and health education content.",
        "Khayra Technologies provides healthcare digital marketing in Coimbatore. We focus on information and access, because Indian rules limit how medical services can be promoted.",
      ],
      facts: [
        { label: "Best for", value: "Hospitals, clinics, diagnostic centres and wellness providers" },
        { label: "Good first step", value: "Correct listings, timings and doctor details" },
        { label: "How it is priced", value: "A fixed fee for the work, never linked to patient numbers" },
        area,
      ],
    },
    searches: {
      title: "What do patients search for?",
      intro: "The same person may search three times before calling. Each search needs a different page.",
      rows: [
        ["skin clinic near me", "To go soon, somewhere close", "Google Business Profile with correct timings"],
        ["knee replacement recovery time", "To understand before deciding", "A health article reviewed by your doctor"],
        ["paediatrician in Saibaba Colony", "A specific specialist, in an area", "A doctor or department page"],
        ["MRI scan cost in Coimbatore", "The price before booking", "A clear page of charges"],
      ],
    },
    help: {
      title: "How can we help a hospital or clinic?",
      items: [
        { slug: "seo", text: "Local SEO so nearby patients find the right department, with accurate details everywhere." },
        { slug: "website-development", text: "Fast pages for departments, doctors, charges and appointments that work well on a phone." },
        { slug: "social-media-marketing", text: "Health education posts checked by your doctors, with the details the rules ask for." },
        { slug: "branding", text: "Signs, forms, reports and screens that look like one trusted place." },
      ],
    },
    rules: {
      title: "What are the advertising rules for doctors and hospitals?",
      intro: "The National Medical Commission (NMC) issued guidelines by public notice on 6 October 2026. They apply to websites, social media and ads.",
      points: [
        "Doctors should not ask for or share patient testimonials and reviews for promotion on social media.",
        "Promotional before-and-after photos are not allowed, even with the patient's consent.",
        "Claims such as “best” or “No. 1”, guaranteed cures and discount offers should be avoided.",
        "Posts by doctors should carry their name, qualifications and registration number.",
        "Hospitals can share factual details such as location, departments, facilities and charges.",
        "Payments to an agency or platform must not be linked to individual patients.",
      ],
      note: "This is general information, not legal advice. Other councils cover dentistry and Indian systems of medicine. Please check the current text or ask your adviser.",
      links: [{ label: "NMC public notice (PDF)", href: "https://www.nmc.org.in/whats-new/download/1874" }],
    },
    local: {
      title: "Healthcare marketing for patients around Coimbatore",
      items: [
        { title: "Patients travel in", text: "People come from nearby towns for specialist care. Explain parking, bus routes, stay options and what to bring." },
        { title: "Families decide together", text: "An adult child often searches for a parent. Write so that the person searching can explain it to the patient." },
        { title: "Language matters", text: "Offer key pages in Tamil as well as English. Malayalam can help if you see patients from Kerala." },
      ],
    },
    faqs: [
      { q: "Can doctors advertise in India?", a: "Doctors can share factual information and health education, and can announce things such as a new practice or a change of address. They should not solicit patients, use testimonials for promotion or make claims they can't support. Check the current NMC guidelines before publishing." },
      { q: "Can a clinic ask patients for Google reviews?", a: "The NMC guidelines say doctors should not request or share reviews for promotion on social media. Where your case is unclear, the careful choice is not to ask, and to keep your listing accurate instead." },
      { q: "How can a hospital get more patients online without breaking the rules?", a: "Make accurate information easy to find. Correct timings, department pages, doctor qualifications, published charges and useful health articles all help patients choose, without promotional claims." },
      { q: "How much does healthcare digital marketing cost?", a: "It depends on the number of departments, locations and pages. Khayra quotes a fixed fee for the work after a free call. We don't charge per patient." },
      { q: "Is SEO or social media better for a clinic?", a: "Start with local SEO, because patients usually search when they need care. Social media supports it by teaching people about common conditions." },
    ],
    related: ["education", "professional-services", "technology-saas"],
    cta: { title: "Make it easy for patients to find you", text: "Share your website or Google listing. We'll talk through what patients see today and what is missing.", button: "Book a Free Healthcare Call" },
  },
  {
    slug: "education",
    name: "Education",
    icon: `${I}/education.svg`,
    short: "Parents and students compare courses, fees and results, mostly around admission season. Timing matters as much as budget.",
    buyers: ["nearby", "online"],
    start: ["sem", "social-media-marketing"],
    metaTitle: "Education Digital Marketing in Coimbatore | Khayra Tech",
    metaDescription:
      "Digital marketing for schools, colleges and training centres in Coimbatore: admission enquiries, course pages and ads that follow ASCI guidelines.",
    keywords: { primary: "education digital marketing in Coimbatore", supporting: ["admission lead generation", "digital marketing for schools", "digital marketing for colleges", "coaching centre marketing", "ASCI education guidelines"] },
    title: "Digital marketing for schools, colleges and training centres",
    lead: "Choosing a school or course is a big decision, often made by a whole family. We help education providers in Coimbatore answer their questions early and bring in admission enquiries at the right time.",
    art: { search: "BCA colleges in Coimbatore fees", chips: ["Courses", "Fees", "Campus visit"] },
    answer: {
      question: "What is education digital marketing?",
      paragraphs: [
        "Education digital marketing helps schools, colleges, coaching centres and online courses reach students and parents, answer their questions and bring in admission enquiries. It usually combines course pages, search ads, social media and quick follow-up.",
        "Khayra Technologies offers education digital marketing in Coimbatore, planned around your admission calendar.",
      ],
      facts: [
        { label: "Best for", value: "Schools, colleges, coaching centres, training institutes and online courses" },
        { label: "Good first step", value: "One clear page for each course, with fees and eligibility" },
        { label: "When to start", value: "Well before admissions open" },
        area,
      ],
    },
    searches: {
      title: "What do students and parents search for?",
      intro: "Early searches compare options. Later ones are about fees, dates and trust.",
      rows: [
        ["best course after 12th commerce", "To explore options", "A guide that compares courses fairly"],
        ["BCA colleges in Coimbatore fees", "To build a shortlist", "A course page that shows the fees"],
        ["CBSE schools near Vadavalli", "A school close to home", "Google Business Profile and an admissions page"],
        ["Python course weekend batch", "To join soon", "A landing page with dates and timings"],
      ],
    },
    help: {
      title: "How can we help your institution?",
      items: [
        { slug: "sem", text: "Search ads for the courses you need to fill, with the budget raised only during admission months." },
        { slug: "website-development", text: "Course pages with fees, eligibility, timings and a short enquiry form." },
        { slug: "social-media-marketing", text: "Campus life, teachers and student work, shown honestly for parents and students." },
        { slug: "seo", text: "Useful guides and course pages that keep bringing enquiries between seasons." },
      ],
    },
    rules: {
      title: "What are the advertising rules for education in India?",
      intro: "The Advertising Standards Council of India (ASCI) has guidelines for schools, colleges, coaching centres and education platforms.",
      points: [
        "Do not promise a job, rank, marks or admission unless you can prove it.",
        "“100% placement assistance” and similar claims are not allowed.",
        "Placement figures must come from the latest completed year and show the total number of students in the class.",
        "Rankings must name who published them and when.",
        "Name the authority that approves a degree when approval is required by law.",
        "Avoid false urgency, and do not show low scorers as failures.",
      ],
      note: "This is a short summary, not legal advice. Please read the full guidelines before running a campaign.",
      links: [{ label: "ASCI education guidelines (PDF)", href: "https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf" }],
    },
    local: {
      title: "Education marketing in a city of colleges",
      items: [
        { title: "Many similar choices", text: "Coimbatore has a large number of colleges, so “quality education” tells nobody anything. Say what a student will do differently with you." },
        { title: "Students from other districts", text: "Families outside the city worry about hostel, safety and travel. Answer that on the course page, not in a phone call." },
        { title: "Parents and students differ", text: "Students look at campus life and careers. Parents look at fees, approvals and discipline. Plan content for both." },
      ],
    },
    faqs: [
      { q: "How do I get more admission enquiries online?", a: "Give each course its own page with fees, eligibility and dates, run search ads in the months people decide, and call back quickly. Slow replies lose more admissions than small budgets do." },
      { q: "When should a college start its admission campaign?", a: "Start before the season, so pages and tracking are ready and families have time to compare. Raise the ad budget when applications open and lower it afterwards." },
      { q: "Can we advertise our placement record?", a: "Yes, if it is accurate and supported. ASCI asks for figures from the latest completed academic year, along with the total number of students in the class." },
      { q: "Which social media platform suits education?", a: "Instagram and YouTube suit students. Facebook and WhatsApp often reach parents. LinkedIn helps with professional and postgraduate courses." },
      { q: "How much does education marketing cost?", a: "It depends on the number of courses, the season and the competition for each search. Khayra quotes after a free call and shows ad spend separately from the fee." },
    ],
    related: ["healthcare", "technology-saas", "professional-services"],
    cta: { title: "Plan the next admission season", text: "Tell us which courses you need to fill and when admissions open. We'll work backwards from there.", button: "Book a Free Education Call" },
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: `${I}/real-estate.svg`,
    short: "Buyers enquire about many projects at once. Fast follow-up and honest project pages separate serious leads from the rest.",
    buyers: ["nearby", "online"],
    start: ["performance-marketing", "website-development"],
    metaTitle: "Real Estate Digital Marketing in Coimbatore | Khayra Tech",
    metaDescription:
      "Real estate digital marketing in Coimbatore for builders and agents: project pages, lead generation and site visits, with TNRERA ad rules in mind.",
    keywords: { primary: "real estate digital marketing in Coimbatore", supporting: ["real estate lead generation", "digital marketing for builders", "TNRERA advertisement rules", "site visit campaigns"] },
    title: "Real estate digital marketing in Coimbatore",
    lead: "A form fill is not a buyer. We help builders, developers and agents bring in people who visit the site, with project pages and ads that carry the details Tamil Nadu requires.",
    art: { search: "2 BHK flats in Saravanampatti", chips: ["Price", "Floor plan", "Site visit"] },
    answer: {
      question: "What is real estate digital marketing?",
      paragraphs: [
        "Real estate digital marketing promotes projects and properties online to bring enquiries, site visits and bookings. It uses project landing pages, Google and Meta ads, local SEO, video and steady follow-up.",
        "Khayra Technologies provides real estate digital marketing in Coimbatore for builders, plot developers and agents. We judge campaigns by site visits as well as leads.",
      ],
      facts: [
        { label: "Best for", value: "Builders, plot promoters, agents and rental businesses" },
        { label: "Good first step", value: "One complete page for each project" },
        { label: "What to measure", value: "Cost per site visit, not only cost per lead" },
        area,
      ],
    },
    searches: {
      title: "What do property buyers search for?",
      intro: "Buyers narrow down by area, budget and trust. Your pages should follow the same path.",
      rows: [
        ["2 BHK flats in Saravanampatti", "A home near work", "A project page with price range and floor plans"],
        ["DTCP approved plots in Coimbatore", "Land with clear approval", "A plot page with approval details"],
        ["is this project RERA registered", "To check before trusting", "Registration number and a link to TNRERA"],
        ["home loan eligibility 60 lakh flat", "To see if they can afford it", "A simple guide, then a call back"],
      ],
    },
    help: {
      title: "How can we help you sell or rent property?",
      items: [
        { slug: "performance-marketing", text: "Google and Meta campaigns tracked from the first enquiry to the site visit." },
        { slug: "website-development", text: "Project pages with plans, location, approvals, progress photos and a visit form." },
        { slug: "social-media-marketing", text: "Walkthroughs and construction updates that show real progress." },
        { slug: "seo", text: "Area and project pages that keep bringing buyers after the launch is over." },
      ],
    },
    rules: {
      title: "What must a property ad show in Tamil Nadu?",
      intro: "The Tamil Nadu Real Estate Regulatory Authority (TNRERA) sets rules for project advertisements, including websites, property portals and social media. They were updated in 2026.",
      points: [
        "The project's TNRERA registration number.",
        "A QR code linked to the project's registration certificate (Form C).",
        "The TNRERA website address.",
        "The promoter's name, office address and contact details, and the project's exact location.",
        "No vague claims, such as “100+ amenities” or “terms apply” without the terms.",
        "No advertising of a project that needs registration and does not have it.",
      ],
      note: "This is general information, not legal advice. Penalties apply, and the directions have changed more than once, so please check the current version with TNRERA.",
      links: [{ label: "TNRERA official website", href: "https://rera.tn.gov.in/" }],
    },
    local: {
      title: "Marketing property in and around Coimbatore",
      items: [
        { title: "Buyers who work in IT", text: "Areas near tech parks attract people who compare online first. Show commute, possession date and resale points clearly." },
        { title: "Families looking for plots", text: "Approvals, water and road access decide the sale. Put the documents and photos on the page." },
        { title: "Buyers living abroad", text: "Many buy for parents or for later. Offer video visits, a named contact and calls at their time of day." },
      ],
    },
    faqs: [
      { q: "How do builders get quality leads online?", a: "Show the price range, location and approvals up front, so people who don't fit leave early. Ask one or two useful questions in the form, call back quickly and tell your marketing team which leads visited." },
      { q: "Do social media property ads need a RERA number in Tamil Nadu?", a: "Yes, for registered projects. TNRERA's directions cover social media, and ask for the registration number, a QR code and the authority's website. Check the current directions before publishing." },
      { q: "Is Google Ads or Facebook better for real estate?", a: "Google Ads reaches people already searching for property in an area. Facebook and Instagram help show a new project to people who fit. Many launches use both and compare the cost of a site visit." },
      { q: "Why are my real estate leads poor quality?", a: "Common reasons are hidden prices, forms that fill in details automatically, targeting that is too wide and slow calls. Start by checking how many leads were called within the same day." },
      { q: "How much does real estate marketing cost?", a: "It depends on the project, the area and how many site visits you need. Khayra quotes the fee after a free call and shows ad spend separately." },
    ],
    related: ["home-interiors", "professional-services", "hospitality"],
    cta: { title: "Fill your site visit calendar", text: "Tell us about the project, price range and stage of construction. We'll talk through how to reach the right buyers.", button: "Book a Free Real Estate Call" },
  },
  {
    slug: "ecommerce",
    name: "E-Commerce & Retail",
    icon: `${I}/ecommerce.svg`,
    short: "Shoppers decide on photos, price and delivery. Small gains at checkout can matter more than extra visitors.",
    buyers: ["online", "nearby"],
    start: ["performance-marketing", "social-media-marketing"],
    metaTitle: "Ecommerce Marketing Agency in Coimbatore | Khayra Tech",
    metaDescription:
      "Khayra is an ecommerce marketing agency in Coimbatore. We help online stores and retailers with ads, product pages, SEO and repeat orders.",
    keywords: { primary: "ecommerce marketing agency in Coimbatore", supporting: ["ecommerce digital marketing", "online store marketing", "D2C marketing", "Google Shopping ads", "reduce cart abandonment"] },
    title: "E-commerce marketing that leaves you a profit",
    lead: "Sales can rise while profit falls. Khayra is an ecommerce marketing agency in Coimbatore that plans ads, product pages and repeat orders around what you keep from each sale.",
    art: { search: "handloom cotton saree online", chips: ["Photos", "Price", "Delivery"] },
    answer: {
      question: "What is ecommerce marketing?",
      paragraphs: [
        "Ecommerce marketing brings shoppers to an online store, helps them buy and encourages them to come back. It covers product ads, search, social media, product pages, checkout improvements and messages after the sale.",
        "Khayra Technologies works with online stores, consumer brands and local retailers in Coimbatore that want to sell online.",
      ],
      facts: [
        { label: "Best for", value: "Online stores, consumer brands and shops going online" },
        { label: "Good first step", value: "Know your profit on each order" },
        { label: "What to measure", value: "Profit per order and repeat purchases" },
        area,
      ],
    },
    searches: {
      title: "What do online shoppers search for?",
      intro: "Shoppers often start broad and end very specific. The specific searches are closer to an order.",
      rows: [
        ["gift ideas for housewarming", "Ideas, with no product in mind", "A gift collection or guide"],
        ["cotton sarees under 2000", "To compare within a budget", "A category page with filters"],
        ["table top wet grinder 2 litre", "A specific product", "A product page with full details"],
        ["brand name return policy", "To feel safe before paying", "A clear returns and delivery page"],
      ],
    },
    help: {
      title: "How can we help your store?",
      items: [
        { slug: "performance-marketing", text: "Google and Meta product ads managed against your profit, not only your sales." },
        { slug: "website-development", text: "Product pages and a short checkout with UPI, clear delivery charges and easy returns." },
        { slug: "seo", text: "Category and product pages that bring buyers without paying for each click." },
        { slug: "social-media-marketing", text: "Reels and customer questions that show the product in real use." },
      ],
    },
    local: {
      title: "Selling online from Coimbatore",
      items: [
        { title: "Products with a story", text: "The Coimbatore wet grinder and Kovai Cora cotton both have Geographical Indication status. If you sell genuine local products, explain what makes them so." },
        { title: "Shop and online together", text: "Let people check stock, reserve and collect. Many local buyers want to see online and decide in the shop." },
        { title: "Festival demand", text: "Plan stock, ads and delivery promises early for Pongal, Onam, Deepavali and the wedding months." },
      ],
    },
    faqs: [
      { q: "How much should an online store spend on ads?", a: "Start from your profit on an order before advertising. If you keep ₹400 after product, packing, delivery and returns, an ad cost of ₹400 per order only breaks even. Use the calculator on this page to find your limit." },
      { q: "What is a good return on ad spend?", a: "It depends on your margin. A store with thin margins may lose money at a return that makes another store rich. Work out your own break-even point first." },
      { q: "Should I sell on my own website or on a marketplace?", a: "Marketplaces bring ready buyers and charge fees. Your own site keeps the customer relationship and needs its own marketing. Many sellers use both, and encourage repeat buyers to order direct." },
      { q: "How do I reduce abandoned carts?", a: "Show delivery charges early, offer UPI and cash on delivery where it makes sense, keep the form short and send a reminder. Surprise costs at the last step are a common reason people leave." },
      { q: "Can a local shop benefit from ecommerce marketing?", a: "Yes. Even a small catalogue with prices, WhatsApp ordering and local delivery can bring in people who would never have walked past." },
    ],
    related: ["textiles", "hospitality", "manufacturing"],
    cta: { title: "Find out what you can afford per order", text: "Share your store and your average order value. We'll talk through margins, ads and the weakest step.", button: "Book a Free E-Commerce Call" },
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Engineering",
    icon: `${I}/manufacturing.svg`,
    short: "Buyers search by product, size and standard. Detailed pages and quick quotes win more than slogans do.",
    buyers: ["business"],
    start: ["seo", "b2b-lead-generation"],
    metaTitle: "Digital Marketing for Manufacturers, Coimbatore | Khayra",
    metaDescription:
      "Digital marketing for manufacturing companies in Coimbatore: product pages, SEO, Google Ads and B2B leads for pumps, motors, castings and components.",
    keywords: { primary: "digital marketing for manufacturing companies in Coimbatore", supporting: ["industrial marketing", "B2B marketing for manufacturers", "export marketing", "SEO for pump manufacturers"] },
    title: "Digital marketing for manufacturers and exporters",
    lead: "Your buyer may be an engineer comparing specifications or an importer who has never heard of you. We help manufacturing companies in Coimbatore get found for their products and turn visits into quote requests.",
    art: { search: "submersible pump manufacturer India", chips: ["Specifications", "Certificates", "Get a quote"] },
    answer: {
      question: "What is digital marketing for manufacturing companies?",
      paragraphs: [
        "Digital marketing for manufacturing companies helps dealers, project buyers and importers find your products, check that you can supply them and ask for a quote. The main tools are detailed product pages, SEO, search ads, LinkedIn and careful follow-up.",
        "Khayra Technologies offers digital marketing for manufacturers in Coimbatore, including pump, motor, casting, component and machinery makers.",
      ],
      facts: [
        { label: "Best for", value: "Manufacturers, suppliers, component makers and exporters" },
        { label: "Good first step", value: "A full page for each product family" },
        { label: "What to measure", value: "Qualified quote requests and dealer enquiries" },
        area,
      ],
    },
    searches: {
      title: "What do industrial buyers search for?",
      intro: "Industrial searches are precise. A page that repeats the buyer's exact words, sizes and standards has an advantage.",
      rows: [
        ["submersible pump manufacturer India", "To build a supplier list", "A product family page with range and markets"],
        ["5 HP monoblock pump specification", "To check if it fits", "A product page with a full data table"],
        ["CNC machining job work Coimbatore", "Capacity close by", "A capability page with machines and tolerances"],
        ["become a pump dealer Tamil Nadu", "To sell your product", "A dealer page with terms and a form"],
      ],
    },
    help: {
      title: "How can we help a manufacturing company?",
      items: [
        { slug: "seo", text: "Product and capability pages that match how engineers and importers search." },
        { slug: "sem", text: "Search ads by country or state, with job seekers and retail buyers blocked." },
        { slug: "b2b-lead-generation", text: "Research and outreach to purchase heads, project companies and dealers." },
        { slug: "website-development", text: "A catalogue that is easy to search, compare and request a quote from." },
      ],
    },
    local: {
      title: "Marketing from India's Pump City",
      items: [
        { title: "Many suppliers, one city", text: "Coimbatore is known for pumps, motors, wet grinders and auto components, so buyers have choices. Show your testing, capacity and delivery record in detail." },
        { title: "Beyond listing sites", text: "Trade portals bring enquiries and also show your rivals beside you. Your own pages let buyers judge you without that comparison." },
        { title: "Show the shop floor", text: "Short videos of machining, testing and packing help a distant buyer trust you before a visit." },
      ],
    },
    faqs: [
      { q: "Does digital marketing work for manufacturing companies?", a: "It can, because buyers research suppliers online before they ask for a quote. It works best when pages carry real specifications, certificates and capacity, and someone replies to enquiries the same day." },
      { q: "How can a manufacturer get export enquiries online?", a: "Publish product pages in clear English with specifications, standards, packing and minimum order. Then target searches in the countries you can supply, and state your delivery terms." },
      { q: "Is IndiaMART enough for a manufacturer?", a: "It can bring enquiries, but buyers see many sellers together and often compare on price. Your own website helps you explain quality, and the enquiries come only to you." },
      { q: "What should a product page for industrial buyers include?", a: "Product name and model, a data table, materials, standards and certificates, drawings, applications, photos, minimum order, lead time and a way to request a quote." },
      { q: "Is LinkedIn useful for manufacturers?", a: "Yes, for reaching purchase heads, project engineers and dealers, and for showing your people and process. It supports search, and rarely replaces it." },
    ],
    related: ["textiles", "technology-saas", "ecommerce"],
    cta: { title: "Get more of the right quote requests", text: "Tell us what you make, your capacity and where you can supply. We'll talk through how buyers look for it.", button: "Book a Free Manufacturing Call" },
  },
  {
    slug: "textiles",
    name: "Textiles & Apparel",
    icon: `${I}/textiles.svg`,
    short: "An importer, a wholesaler and a shopper want different proof. Good marketing speaks to each one separately.",
    buyers: ["business", "online"],
    start: ["website-development", "b2b-lead-generation"],
    metaTitle: "Textile & Garment Digital Marketing | Khayra Coimbatore",
    metaDescription:
      "Digital marketing for textile and garment companies in Coimbatore and Tiruppur: export buyer leads, wholesale catalogues and online clothing brands.",
    keywords: { primary: "digital marketing for textile companies", supporting: ["garment export marketing", "apparel marketing Coimbatore", "textile SEO", "clothing brand marketing"] },
    title: "Digital marketing for textile and garment companies",
    lead: "Some textile businesses sell containers, others sell one saree at a time. We help mills, garment makers and clothing brands reach the buyers they want, with the proof those buyers ask for.",
    art: { search: "organic cotton t-shirt manufacturer", chips: ["Minimum order", "Certificates", "Samples"] },
    answer: {
      question: "What is digital marketing for textile companies?",
      paragraphs: [
        "Digital marketing for textile companies promotes fabrics, garments and textile services to importers, brands, wholesalers or shoppers. It uses product catalogues, SEO, LinkedIn, social media and ads, chosen by the type of buyer.",
        "Khayra Technologies is based in Coimbatore and offers digital marketing for spinning mills, fabric suppliers, garment exporters and clothing brands.",
      ],
      facts: [
        { label: "Best for", value: "Mills, fabric suppliers, garment exporters and clothing brands" },
        { label: "Good first step", value: "Decide which buyer your website is for" },
        { label: "What to measure", value: "Sample requests, wholesale enquiries or online orders" },
        { label: "Based in", value: "Coimbatore, Tamil Nadu" },
      ],
    },
    searches: {
      title: "What do textile buyers search for?",
      intro: "The words change completely with the buyer. Mixing them on one page confuses everyone.",
      rows: [
        ["organic cotton t-shirt manufacturer", "A brand or importer choosing a supplier", "An export page with certificates and minimum order"],
        ["cotton fabric wholesale Coimbatore", "A shop or boutique restocking", "A wholesale catalogue with a WhatsApp option"],
        ["private label clothing low minimum order", "A new brand starting small", "A page on small runs, sampling and timelines"],
        ["Kovai Cora cotton saree", "A shopper who knows the product", "A product page with care, origin and price"],
      ],
    },
    help: {
      title: "How can we help a textile business?",
      items: [
        { slug: "website-development", text: "Separate paths for export, wholesale and retail, each with its own proof and next step." },
        { slug: "b2b-lead-generation", text: "Research and outreach to buying houses, brands and importers." },
        { slug: "social-media-marketing", text: "Fabric, colour and making shown on video, for shoppers and for buyers." },
        { slug: "seo", text: "Pages for each fabric, garment type and service, in the words buyers use." },
      ],
    },
    local: {
      title: "Textile marketing across Coimbatore and Tiruppur",
      items: [
        { title: "Known for the trade", text: "Coimbatore has long been called the Manchester of South India, and Tiruppur is known for knitwear. The region opens doors, and your own proof closes the order." },
        { title: "Local names worth protecting", text: "Kovai Cora cotton has Geographical Indication status. If you make the genuine product, say so clearly and show the source." },
        { title: "Compliance sells", text: "Overseas buyers ask about certification, labour practice and traceability early. Keep current documents ready to share." },
      ],
    },
    faqs: [
      { q: "How can a garment exporter find buyers online?", a: "Build an export page with product types, minimum order, certificates, capacity and lead time. Support it with search visibility, LinkedIn outreach to sourcing managers and a quick reply to sample requests." },
      { q: "Should one website serve both export and retail customers?", a: "It can, if each has a separate section from the first screen. An importer wants capacity and compliance. A shopper wants photos, sizes and delivery." },
      { q: "Which social media works for textiles?", a: "Instagram suits clothing brands and boutiques. LinkedIn suits exporters and mills. YouTube is useful for showing process and quality checks to both." },
      { q: "How do I start an online clothing brand from Coimbatore?", a: "Begin with a small range, strong photos, a size guide and a simple returns policy. Test which products sell with a modest ad budget before adding more stock." },
      { q: "How much does marketing for a textile company cost?", a: "It depends on whether you need export leads, wholesale enquiries or online sales, since the work differs. Khayra gives you a quote after a free call." },
    ],
    related: ["manufacturing", "ecommerce", "home-interiors"],
    cta: { title: "Choose the buyer you want more of", text: "Tell us what you make and who buys it today. We'll talk through how to reach more of them.", button: "Book a Free Textile Call" },
  },
  {
    slug: "technology-saas",
    name: "Technology & SaaS",
    icon: `${I}/technology-saas.svg`,
    short: "Buyers research quietly and involve several people. Clear pages and useful answers get you on the shortlist.",
    buyers: ["business", "online"],
    start: ["saas-partner-services", "seo"],
    metaTitle: "Digital Marketing for IT Companies, Coimbatore | Khayra",
    metaDescription:
      "Digital marketing for IT companies and software firms in Coimbatore: clear positioning, SEO, LinkedIn, B2B leads and SaaS partner services.",
    keywords: { primary: "digital marketing for IT companies in Coimbatore", supporting: ["IT services marketing", "software company marketing", "B2B tech marketing", "SaaS go-to-market"] },
    title: "Digital marketing for IT and software companies",
    lead: "“End-to-end digital solutions” could describe a thousand companies. We help IT and software firms in Coimbatore say what they are good at, and reach the people who need exactly that.",
    art: { search: "ERP software for small factories", chips: ["What it fixes", "Integrations", "Book a demo"] },
    answer: {
      question: "What is digital marketing for IT companies?",
      paragraphs: [
        "Digital marketing for IT companies explains technical services or software in plain language, reaches business buyers and brings in demo or project enquiries. It relies on clear positioning, SEO, LinkedIn, useful content and targeted outreach.",
        "Khayra Technologies works with IT service firms, software developers and SaaS companies. For software products, we can also sell and support them through our SaaS partner services.",
      ],
      facts: [
        { label: "Best for", value: "IT services, software developers, SaaS and hardware firms" },
        { label: "Good first step", value: "Choose one customer type and one problem to lead with" },
        { label: "What to measure", value: "Qualified demos and project enquiries" },
        { label: "Based in", value: "Coimbatore, Tamil Nadu" },
      ],
    },
    searches: {
      title: "What do technology buyers search for?",
      intro: "People search for their problem long before they search for your product category.",
      rows: [
        ["how to track stock across branches", "To understand a problem", "An article that solves part of it"],
        ["ERP software for small factories", "To compare options", "A page for that industry"],
        ["ERP vs Excel for inventory", "To decide if it is worth changing", "A fair comparison page"],
        ["custom software company Coimbatore", "A local team to speak to", "A service page with process and contact details"],
      ],
    },
    help: {
      title: "How can we help a technology company?",
      items: [
        { slug: "saas-partner-services", text: "Sales, reselling, leads and onboarding for software products." },
        { slug: "saas-digital-marketing", text: "Positioning, content and campaigns that bring demos and trials." },
        { slug: "b2b-lead-generation", text: "Conversations with the person who owns the problem, not a bought list." },
        { slug: "seo", text: "Industry, problem and comparison pages that search engines and AI tools can understand." },
      ],
    },
    local: {
      title: "Selling technology from Coimbatore",
      items: [
        { title: "Factories next door", text: "The region's engineering and textile firms need stock, production and HR systems. Speak their language, not software language." },
        { title: "Clients overseas", text: "Buyers abroad look for clear communication, time-zone overlap and security practice. Put these on the page." },
        { title: "Hiring and selling", text: "Your website speaks to engineers as well as clients. Give each a separate path, so neither gets lost." },
      ],
    },
    faqs: [
      { q: "How do IT companies get clients online?", a: "Focus on one type of customer, publish pages about their problems, stay visible to them on LinkedIn and follow up personally. Broad messages to everyone rarely bring good projects." },
      { q: "Is SEO useful for a software company?", a: "Yes. Buyers search for problems, comparisons and industry-specific tools. It takes months to build, so many firms pair it with search ads or outreach." },
      { q: "Should we target one industry or several?", a: "Start with one where you understand the work. A page written for textile mills will usually persuade a textile mill better than a general one. Add others after the first is working." },
      { q: "How can our company appear in AI answers?", a: "Explain clearly what you do, for whom, where and how it compares. Keep your name and details consistent across your site, directories and profiles, so AI tools find the same facts everywhere." },
      { q: "What is the difference between this and SaaS partner services?", a: "Digital marketing brings interested buyers to you. SaaS partner services go further: we can also run demos, resell the product and help new customers get started." },
    ],
    related: ["manufacturing", "education", "professional-services"],
    cta: { title: "Explain it so buyers get it", text: "Tell us what you build and who it helps most. We'll talk through the clearest way to say it.", button: "Book a Free Technology Call" },
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: `${I}/professional-services.svg`,
    short: "Clients choose people they believe know the subject. Show your knowledge, within the rules of your profession.",
    buyers: ["business", "nearby"],
    start: ["seo", "branding"],
    metaTitle: "Professional Services Marketing in Coimbatore | Khayra",
    metaDescription:
      "Digital marketing for consultants, accountants, law firms and agencies in Coimbatore, with clear guidance on ICAI and Bar Council advertising rules.",
    keywords: { primary: "professional services marketing in Coimbatore", supporting: ["digital marketing for consultants", "digital marketing for CA firms", "lawyer website rules India", "marketing for architects"] },
    title: "Marketing for consultants, firms and practices",
    lead: "People hire a professional they trust to be right. We help consultants, firms and practices in Coimbatore show what they know, without crossing the lines their profession has set.",
    art: { search: "GST consultant for small business", chips: ["Expertise", "People", "First meeting"] },
    answer: {
      question: "What is professional services marketing?",
      paragraphs: [
        "Professional services marketing helps consultants, accountants, architects, agencies and similar firms become known and trusted for their knowledge. It relies on a clear website, useful articles, local search and a professional profile, more than on heavy advertising.",
        "Khayra Technologies provides professional services marketing in Coimbatore. We check what your profession allows before suggesting a channel.",
      ],
      facts: [
        { label: "Best for", value: "Consultants, accountants, architects, HR firms and agencies" },
        { label: "Good first step", value: "A page for each problem you solve" },
        { label: "Check first", value: "Your professional body's advertising rules" },
        area,
      ],
    },
    searches: {
      title: "What do clients search for?",
      intro: "They search for their worry, then for a person. Be useful at the first step to be remembered at the second.",
      rows: [
        ["GST notice reply time limit", "An answer, quickly", "A short, accurate article"],
        ["company registration consultant Coimbatore", "Someone to do it", "A service page with steps and documents"],
        ["architect for 1200 sq ft house", "A specialist for their size of project", "A page on that kind of project"],
        ["your name or firm name", "To check you after a referral", "A complete profile and an accurate listing"],
      ],
    },
    help: {
      title: "How can we help your firm?",
      items: [
        { slug: "seo", text: "Articles and service pages that answer the questions clients ask first." },
        { slug: "website-development", text: "A calm, clear site that shows people, areas of work and how to begin." },
        { slug: "branding", text: "A name, look and documents that suit the seriousness of the work." },
        { slug: "social-media-marketing", text: "LinkedIn posts that share knowledge in your own voice." },
      ],
    },
    rules: {
      title: "Can accountants and lawyers advertise in India?",
      intro: "Each profession has its own rules, and two of them changed in 2026.",
      points: [
        "Chartered accountants: the revised ICAI Code of Ethics applies from 1 April 2026. It is reported to allow more promotion of services that are not reserved for the profession, while limits on soliciting remain.",
        "Advocates: Bar Council of India rules bar advertising and soliciting work, directly or indirectly.",
        "Advocates may publish limited factual details and share neutral legal information that is not promotional.",
        "Other professions, such as architects and company secretaries, have their own codes.",
      ],
      note: "This is general information, not legal advice. Please confirm the current rules with your professional body.",
      links: [{ label: "ICAI revised Code of Ethics", href: "https://www.icai.org/post/revised-code-of-ethics-13th-edition" }],
    },
    local: {
      title: "Winning trust in a close business community",
      items: [
        { title: "Referrals check you online", text: "Someone recommends you, then the client searches your name. An outdated page can undo a good word." },
        { title: "Industry knowledge stands out", text: "A firm that writes about textile exports or foundry compliance will mean more to those owners than a general one." },
        { title: "Meetings still matter", text: "Make the first conversation easy to book, and say what to bring and what it costs." },
      ],
    },
    faqs: [
      { q: "Can a CA firm do digital marketing in India?", a: "Within limits. The revised ICAI Code of Ethics, in force from 1 April 2026, is reported to be more flexible for services not reserved to the profession, but soliciting work is still restricted. Check the current Code before publishing." },
      { q: "Can lawyers advertise online in India?", a: "No. Bar Council of India rules bar advocates from advertising or soliciting work. A website with permitted factual details and neutral legal information is treated differently, so check with your State Bar Council." },
      { q: "How do consultants get clients online?", a: "Answer real client questions in writing, keep a complete LinkedIn profile, appear in local search and make the first meeting simple to book. Consistency counts for more than volume." },
      { q: "Is blogging worth it for a small firm?", a: "Yes, if each article answers a question clients actually ask. A few accurate, updated pages are better than many thin ones." },
      { q: "How much does it cost to market a professional firm?", a: "It depends on the number of services, the content needed and what your rules allow. Khayra gives you a quote after a free call." },
    ],
    related: ["healthcare", "real-estate", "technology-saas"],
    cta: { title: "Be known for what you know", text: "Tell us your profession and the clients you want. We'll start with what you are allowed to do.", button: "Book a Free Professional Services Call" },
  },
  {
    slug: "hospitality",
    name: "Hospitality & Food",
    icon: `${I}/hospitality-food.svg`,
    short: "People choose with their eyes and a map. Good photos, correct timings and direct booking make the difference.",
    buyers: ["nearby", "online"],
    start: ["social-media-marketing", "seo"],
    metaTitle: "Hotel & Restaurant Marketing in Coimbatore | Khayra Tech",
    metaDescription:
      "Digital marketing for hotels, restaurants, cafés and caterers in Coimbatore: local search, Instagram, direct bookings and quieter-day offers.",
    keywords: { primary: "restaurant and hotel marketing in Coimbatore", supporting: ["restaurant digital marketing", "hotel digital marketing", "increase direct hotel bookings", "café marketing"] },
    title: "Digital marketing for hotels, restaurants and cafés",
    lead: "Someone nearby is hungry, or planning a trip, right now. We help hotels, restaurants and cafés in Coimbatore look their best at that moment, and get more bookings direct.",
    art: { search: "family restaurant near RS Puram", chips: ["Menu", "Photos", "Book a table"] },
    answer: {
      question: "What is hospitality digital marketing?",
      paragraphs: [
        "Hospitality digital marketing brings guests to hotels, restaurants, cafés and event venues through local search, maps, social media, photos, reviews and direct booking. Much of it happens on a phone, minutes before the decision.",
        "Khayra Technologies provides hotel and restaurant marketing in Coimbatore, for single outlets and small groups.",
      ],
      facts: [
        { label: "Best for", value: "Hotels, restaurants, cafés, caterers and event venues" },
        { label: "Good first step", value: "Correct timings, menu and fresh photos on Google" },
        { label: "What to measure", value: "Calls, directions, table bookings and direct room bookings" },
        area,
      ],
    },
    searches: {
      title: "What do guests search for?",
      intro: "Most searches include a place, a time or an occasion. Your listing should answer all three.",
      rows: [
        ["restaurants open now near me", "To eat within the hour", "Google Business Profile with correct hours"],
        ["birthday party hall for 50 people", "A venue for an event", "An events page with capacity and packages"],
        ["hotels near Coimbatore airport", "A convenient room", "A location page with distance and pickup"],
        ["hotel name phone number", "To book without an app", "A direct booking page with a reason to use it"],
      ],
    },
    help: {
      title: "How can we help your hotel or restaurant?",
      items: [
        { slug: "social-media-marketing", text: "Reels of food, rooms and people that make someone want to come this week." },
        { slug: "seo", text: "Local search and maps, so you appear for your area, cuisine and occasion." },
        { slug: "website-development", text: "A quick menu, event enquiries and direct room booking." },
        { slug: "performance-marketing", text: "Ads for quiet days, events and seasons, switched off when you are full." },
      ],
    },
    local: {
      title: "Bringing in guests around Coimbatore",
      items: [
        { title: "Business travellers", text: "They come for factories, tech parks and hospitals. Early breakfast, reliable Wi-Fi and GST invoices are worth mentioning." },
        { title: "Travellers to the hills", text: "Many pass through on the way to Ooty, Valparai or Kerala. Be easy to find for a meal or one night's stay." },
        { title: "Weddings and functions", text: "Show the hall full, the parking and the menu choices. Families want to picture the day." },
      ],
    },
    faqs: [
      { q: "How can a restaurant attract more customers online?", a: "Keep your Google listing accurate, add new photos often, reply to reviews, post short videos and make the menu readable on a phone. Then advertise only the days and hours you need to fill." },
      { q: "How can a hotel get more direct bookings?", a: "Give guests a reason to book direct, such as early check-in or a better cancellation policy. Make the booking page quick, show your phone number and ask returning guests to contact you directly." },
      { q: "Should a restaurant reply to bad reviews?", a: "Yes, calmly and briefly. Thank the guest, say what you will check and invite them to contact you. Future guests read the reply as much as the complaint." },
      { q: "Is Instagram or Google more important for a café?", a: "You need both. Instagram makes people want to visit. Google Maps helps them find you, check the hours and arrive." },
      { q: "How much does restaurant marketing cost?", a: "It depends on the number of outlets, how much content you need and whether you run ads. Khayra quotes after a free call, with ad spend shown separately." },
    ],
    related: ["ecommerce", "real-estate", "home-interiors"],
    cta: { title: "Fill the quiet days", text: "Tell us when you are busy, when you are not and what you are known for. We'll talk through how to bring people in.", button: "Book a Free Hospitality Call" },
  },
  {
    slug: "home-interiors",
    name: "Home Building & Interiors",
    icon: `${I}/home-interiors.svg`,
    short: "People save ideas for months, then ask three firms for a quote. Be the one they already trust.",
    buyers: ["nearby"],
    start: ["social-media-marketing", "sem"],
    metaTitle: "Interior Design & Construction Marketing | Khayra",
    metaDescription:
      "Digital marketing for interior designers, home builders and contractors in Coimbatore: portfolio, local search and enquiries that match your budget range.",
    keywords: { primary: "digital marketing for interior designers in Coimbatore", supporting: ["construction company marketing", "modular kitchen leads", "marketing for architects and builders", "home renovation leads"] },
    title: "Marketing for interior designers and home builders",
    lead: "You don't need more people asking for the lowest price. We help interior designers, builders and contractors in Coimbatore show their work well and attract homeowners whose plans fit.",
    art: { search: "modular kitchen cost Coimbatore", chips: ["Designs", "Budget", "Home visit"] },
    answer: {
      question: "How does digital marketing help interior designers and builders?",
      paragraphs: [
        "Digital marketing helps interior designers and home builders show finished work, explain prices and process, and receive enquiries from homeowners in their area. Instagram, Google search, a strong project gallery and quick replies do most of the work.",
        "Khayra Technologies offers digital marketing in Coimbatore for interior designers, home builders, contractors, and modular kitchen and furniture makers.",
      ],
      facts: [
        { label: "Best for", value: "Interior designers, builders, contractors and furniture makers" },
        { label: "Good first step", value: "A gallery that gives size, area and budget range" },
        { label: "What to measure", value: "Home visits and signed projects" },
        area,
      ],
    },
    searches: {
      title: "What do homeowners search for?",
      intro: "They collect ideas first and worry about cost second. Answer both, and they will remember you.",
      rows: [
        ["small living room ideas", "Inspiration, no hurry", "Instagram or a project gallery"],
        ["modular kitchen cost Coimbatore", "A budget before calling", "A price guide with honest ranges"],
        ["interior designers in Peelamedu", "Someone close to home", "A local page and Google listing"],
        ["house construction cost per sq ft", "To plan a build", "A guide on what changes the cost"],
      ],
    },
    help: {
      title: "How can we help you win better projects?",
      items: [
        { slug: "social-media-marketing", text: "Before, during and after stories from your sites, planned and edited for you." },
        { slug: "sem", text: "Search ads for the work you want, with courses, jobs and DIY searches blocked." },
        { slug: "website-development", text: "A project gallery and an enquiry form that asks for size, area and budget." },
        { slug: "branding", text: "Boards, quotations and site signs that look as careful as your work." },
      ],
    },
    local: {
      title: "Reaching homeowners in Coimbatore",
      items: [
        { title: "New flats and villas", text: "Possession dates bring a wave of interior work. Be visible in those areas a few months before handover." },
        { title: "Independent houses", text: "Owners building their own home have many questions on plans, approvals and stages. Answer them, and they call you first." },
        { title: "Muhurtham and festivals", text: "Many families want to move in by a set date. Say clearly how long each kind of job takes." },
      ],
    },
    faqs: [
      { q: "How do interior designers get clients online?", a: "Show finished projects with the area, size and a budget range, post work in progress on Instagram, appear in local search and reply within the day. People hire the designer whose work they have been watching." },
      { q: "Should I show prices on my website?", a: "Show ranges and explain what changes them. It reduces unsuitable enquiries, and it builds trust with people who can afford the work." },
      { q: "Which is better for interior designers, Instagram or Google Ads?", a: "Instagram builds interest over months. Google Ads reaches people who are ready to ask for a quote. Use ads for quick enquiries and Instagram so people trust you when they find you." },
      { q: "How can I avoid low-budget enquiries?", a: "State your minimum project size, ask for a budget range in the form and show work at the level you want. Block searches that include words such as “cheap”, “course” and “DIY” in your ads." },
      { q: "Do home builders need RERA details in ads?", a: "If you promote a project that requires registration, Tamil Nadu's rules for property ads apply. Building a house on a customer's own land is a different matter. Check with TNRERA if you are unsure." },
    ],
    related: ["real-estate", "textiles", "hospitality"],
    cta: { title: "Attract projects you want to build", text: "Share your best work and the kind of project you want more of. We'll talk through how to reach those homeowners.", button: "Book a Free Interiors Call" },
  },
];

export const getIndustry = (slug: IndustrySlug) => industries.find((i) => i.slug === slug)!;
export const industryHref = (slug: IndustrySlug) => `/industries/${slug}`;
