// Carries what a visitor worked out in one of the tools into the enquiry form.
// It stays in this browser tab until the form picks it up.
const KEY = "khayra-enquiry-note";
export const NOTE_EVENT = "khayra:enquiry-note";

export function saveEnquiryNote(note: string) {
  try {
    sessionStorage.setItem(KEY, note);
  } catch {
    // Storage is blocked: the link still opens the form, just without the note.
  }
  window.dispatchEvent(new Event(NOTE_EVENT));
}

export function takeEnquiryNote(): string | null {
  try {
    const note = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return note;
  } catch {
    return null;
  }
}
