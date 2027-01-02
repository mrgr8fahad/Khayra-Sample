"use client";

import ChoiceQuiz, { type Quiz } from "./ChoiceQuiz";

const quiz: Quiz = {
  prompt: "Someone searches for",
  yes: "Pay for This Click",
  no: "Block It",
  missedYes: "You would have missed a customer.",
  missedNo: "That click would have been wasted.",
  rounds: [
    { q: "interior designers in coimbatore", yes: true, why: "They want a designer, in your city. This is the search to win." },
    { q: "interior design course fees", yes: false, why: "A student looking for a course. Add “course” and “fees” as negative keywords." },
    { q: "modular kitchen cost coimbatore", yes: true, why: "Asking about cost usually means a project is planned. Send them to a page that talks about price." },
    { q: "interior designer salary", yes: false, why: "A job seeker. Block “salary” and “jobs”." },
    { q: "3bhk home interior quotation", yes: true, why: "They are asking for a quote. Few searches are closer to a sale." },
    { q: "free interior design app", yes: false, why: "They want to do it themselves, for nothing. Block “free” and “app”." },
  ],
  perfect: "Every click well spent. Real accounts get hundreds of searches like these, and new ones keep appearing.",
  otherwise: "Each wrong call would have cost you a click or a customer. Real accounts get hundreds of searches like these.",
  cta: "Get Help With My Searches",
  note: "I'd like help with Google Ads, including a look at which searches I should and shouldn't pay for.",
};

export default function SearchSorter() {
  return <ChoiceQuiz quiz={quiz} />;
}
