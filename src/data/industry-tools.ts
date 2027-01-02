import type { Quiz } from "@/components/tools/ChoiceQuiz";
import type { IndustrySlug } from "./industries";

// Content for the interactive part of each industry page.

/** Heading, intro and hero button for each tool. */
export const toolIntros: Record<IndustrySlug, { link: string; title: string; intro: string }> = {
  healthcare: { link: "Test: Can You Post This?", title: "Can a hospital post this?", intro: "Six things hospitals and doctors often want to publish. Which ones are fine?" },
  education: { link: "Check These Ad Claims", title: "Is this a fair claim?", intro: "Five lines seen in education ads. Decide which ones follow the ASCI guidelines." },
  "real-estate": { link: "Test a Property Ad", title: "Would this property ad pass?", intro: "Five ads, one set of rules. See how many you get right." },
  ecommerce: { link: "Check Your Profit per Order", title: "How much do you keep from each order?", intro: "Sales look good until costs, returns and ads are counted. Move the sliders to see what is left." },
  manufacturing: { link: "Score Your Product Page", title: "Is your product page ready for a buyer?", intro: "Tick what you have, and see what the gaps could be costing you." },
  textiles: { link: "See What Buyers Think", title: "See your website through the buyer's eyes", intro: "Choose a visitor to see their first questions, and what to show them." },
  "technology-saas": { link: "See Who Decides", title: "Who has to be convinced?", intro: "Business software is rarely bought by one person. See what each one wants to know." },
  "professional-services": { link: "Test: Safe or Risky?", title: "Safe or risky for your profession?", intro: "Five examples from firms and practices. Which would you publish?" },
  hospitality: { link: "Calculate Direct Bookings", title: "What are direct bookings worth to you?", intro: "See what changes when some of your app guests book with you instead." },
  "home-interiors": { link: "Sort These Enquiries", title: "Who would you call first?", intro: "Five enquiries arrive this morning. Decide who gets a call and who gets a guide." },
};

export const quizzes: Record<"healthcare" | "real-estate" | "education" | "professional-services" | "home-interiors", Quiz> = {
  healthcare: {
    prompt: "A hospital wants to publish",
    yes: "Fine to Post",
    no: "Don't Post",
    missedYes: "That one is fine.",
    missedNo: "That could break the rules.",
    rounds: [
      { q: "Our ENT department is open 9 am to 6 pm, Monday to Saturday", yes: true, why: "Timings, departments and location are factual details patients need." },
      { q: "A video of a patient thanking the doctor for her recovery", yes: false, why: "Patient testimonials should not be used for promotion, even when they are genuine." },
      { q: "Before and after photos of a skin treatment, with written consent", yes: false, why: "Consent does not make promotional before-and-after photos acceptable." },
      { q: "Five early signs of dengue, explained by our physician", yes: true, why: "Health education is welcome. Add the doctor's name, qualifications and registration number." },
      { q: "Coimbatore's No. 1 heart hospital", yes: false, why: "“Best” and “No. 1” claims should be avoided unless they can be objectively verified." },
      { q: "20% off all health check-ups this week", yes: false, why: "Discounts and similar offers count as inducements. You can publish your normal charges." },
    ],
    perfect: "You know the rules well. The harder part is staying useful and visible within them.",
    otherwise: "Many of these look harmless, and that is why clinics get caught out. Check the current NMC text before you post.",
    cta: "Plan Content That Follows the Rules",
    note: "I'd like help with healthcare marketing that follows the advertising rules.",
  },
  "real-estate": {
    prompt: "Would this ad pass in Tamil Nadu?",
    yes: "It Passes",
    no: "It Fails",
    missedYes: "That one passes.",
    missedNo: "That one has a problem.",
    rounds: [
      { q: "Luxury flats with 100+ world-class amenities", yes: false, why: "Vague amenity counts are not accepted. List the actual amenities." },
      { q: "A post with the registration number, QR code, TNRERA website and promoter's details", yes: true, why: "These are the details the rules ask for, on social media too." },
      { q: "Pre-launch price! Registration applied for, book now", yes: false, why: "A project that needs registration should not be advertised before it has it." },
      { q: "Just 10 minutes from the airport", yes: false, why: "Travel-time claims are not allowed. Give the exact location instead." },
      { q: "Third-floor slab completed, photographed today, with the registration details", yes: true, why: "Real progress with the required details builds more trust than a rendered image." },
    ],
    perfect: "Your ads are in safe hands. Now make the project page just as clear.",
    otherwise: "Small omissions can lead to penalties. Check every ad against TNRERA's current directions before it runs.",
    cta: "Review My Project Ads",
    note: "I'd like help with real estate marketing, including ads that carry the details TNRERA requires.",
  },
  education: {
    prompt: "A college wants to say",
    yes: "Fair Claim",
    no: "Change It",
    missedYes: "That claim is fair.",
    missedNo: "That one needs changing.",
    rounds: [
      { q: "100% placement assistance", yes: false, why: "ASCI does not allow 100% claims for things that can't be measured." },
      { q: "142 of 180 students in our latest graduating class were placed", yes: true, why: "It uses the latest completed year and shows the class size. Keep the proof ready." },
      { q: "Ranked No. 2 in Tamil Nadu", yes: false, why: "A ranking must name who published it and when." },
      { q: "Fees, eligibility and start dates for every course", yes: true, why: "This is what families want first, and many colleges still hide it." },
      { q: "Only 2 seats left! Don't risk your child's future", yes: false, why: "False urgency that makes parents or students anxious is not acceptable." },
    ],
    perfect: "Full marks. Honest claims also bring better-suited students.",
    otherwise: "These phrases are common, which doesn't make them safe. Check the ASCI guidelines before your next campaign.",
    cta: "Plan My Admission Campaign",
    note: "I'd like help with an admission campaign for our institution.",
  },
  "professional-services": {
    prompt: "Is this safe to publish?",
    yes: "Usually Fine",
    no: "Risky",
    missedYes: "That one is usually fine.",
    missedNo: "That one is risky.",
    rounds: [
      { q: "A CA firm's article explaining a new GST return deadline", yes: true, why: "Accurate, useful information builds trust without asking for work." },
      { q: "A search ad: “Best divorce lawyer in Coimbatore”", yes: false, why: "Bar Council rules bar advocates from advertising and soliciting work." },
      { q: "An HR consultant running Google Ads for payroll services", yes: true, why: "HR consultants are not under the same professional advertising rules. Ordinary advertising standards still apply." },
      { q: "A CA firm's post: “Limited audit slots, message us today”", yes: false, why: "Soliciting professional work is still restricted under the ICAI Code of Ethics." },
      { q: "An advocate's reel with a happy client's testimonial", yes: false, why: "It promotes the advocate, and may also touch on confidential matters." },
    ],
    perfect: "You know where the lines are. Now show people what you know.",
    otherwise: "The rules differ by profession and have changed recently. Check with your professional body first.",
    cta: "Plan Marketing for My Firm",
    note: "I'd like help marketing a professional firm within the rules of our profession.",
  },
  "home-interiors": {
    prompt: "An enquiry says",
    yes: "Call Now",
    no: "Send a Guide",
    missedYes: "That one was ready to talk.",
    missedNo: "That one needs time first.",
    rounds: [
      { q: "We get possession next month. 3 BHK, floor plan attached", yes: true, why: "A date, a size and a plan. Call before the other two designers do." },
      { q: "Just collecting ideas, we will build in two or three years", yes: false, why: "Send a planning guide and stay in touch. A sales call now would feel pushy." },
      { q: "Kitchen only, around 3 lakh, can you visit on Saturday?", yes: true, why: "A clear job, a budget and a day. Confirm the visit straight away." },
      { q: "What is your lowest price?", yes: false, why: "Reply with a price guide and one question about the project. Serious people will answer it." },
      { q: "Our house plan is approved and we are comparing two builders", yes: true, why: "The decision is close. Call, listen and offer to show a finished project." },
    ],
    perfect: "You would spend your time on the right homes. Now bring in more enquiries like those.",
    otherwise: "Calling everyone in the same way wastes time, and the ready ones don't wait.",
    cta: "Get Better Enquiries",
    note: "I'd like help getting better enquiries for interiors or home building.",
  },
};

export type Person = { label: string; asks: string[]; show: string };

export const people: Record<"textiles" | "technology-saas", { legend: string; list: Person[]; cta: string; note: string }> = {
  textiles: {
    legend: "Who is looking at your website?",
    list: [
      { label: "Overseas importer", asks: ["Can they handle our volume?", "Which certificates are current?", "How long from sample to shipment?"], show: "Capacity, certificates, sampling steps and lead time, before any photos of the office." },
      { label: "New clothing brand", asks: ["Will they take a small order?", "Can they help with fabric and patterns?", "What will a sample cost?"], show: "Your smallest order, how sampling works and a few price examples." },
      { label: "Shop or wholesaler", asks: ["What is in stock now?", "What is the trade price?", "How soon can it reach me?"], show: "A current catalogue, a WhatsApp button and dispatch days." },
      { label: "Online shopper", asks: ["How will it look on me?", "Will the colour last?", "Can I return it?"], show: "Real photos, a size guide, care details and a simple returns promise." },
    ],
    cta: "Plan Pages for This Buyer",
    note: "I'd like help marketing a textile business.\nThe buyer we want most:",
  },
  "technology-saas": {
    legend: "Who has to say yes?",
    list: [
      { label: "The daily user", asks: ["Will it make my day easier?", "Is it hard to learn?", "What happens to my old data?"], show: "A short demo of one daily task, and how data moves across." },
      { label: "The IT head", asks: ["Is it secure?", "What does it connect to?", "Who supports it at 9 pm?"], show: "Security notes, integrations, hosting details and support hours." },
      { label: "The finance head", asks: ["What is the full cost?", "When does it pay back?", "What if we stop?"], show: "Clear pricing, a cost comparison and plain contract terms." },
      { label: "The owner", asks: ["Will it fix the problem?", "Have they understood our business?", "What is the risk?"], show: "A page for their industry, and a small first step that limits the risk." },
    ],
    cta: "Plan Pages for This Person",
    note: "I'd like help marketing a technology company.\nThe person we most need to convince:",
  },
};

export const productPage = {
  items: [
    { label: "Product name with model number", without: "Buyers searching by model won't find you." },
    { label: "Full specification table", without: "An engineer can't tell if it fits, so they move on." },
    { label: "Materials and standards", without: "Purchase teams can't approve what they can't check." },
    { label: "Real photos, including close-ups", without: "It looks like a trader's page, not a maker's." },
    { label: "Applications and industries", without: "Buyers won't connect the product with their own job." },
    { label: "Drawing or data sheet to download", without: "The project file will carry a competitor's sheet." },
    { label: "Minimum order and lead time", without: "Your team spends calls answering the same two questions." },
    { label: "Short quote form with quantity", without: "Interest has nowhere to go." },
  ],
};
