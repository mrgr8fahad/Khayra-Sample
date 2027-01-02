// Carries what a visitor chose or worked out on a page into the enquiry form.
// It stays in this browser tab until the form picks it up.
import type { Interest } from "@/data/content";

type Enquiry = { note?: string; interest: Interest };
const KEY = "khayra-enquiry";
export const ENQUIRY_EVENT = "khayra:enquiry";

export function saveEnquiry(enquiry: Enquiry) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(enquiry));
  } catch {
    // Storage is blocked: the link still opens the form, just without the details.
  }
  window.dispatchEvent(new Event(ENQUIRY_EVENT));
}

export function takeEnquiry(): Enquiry | null {
  try {
    const saved = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}
