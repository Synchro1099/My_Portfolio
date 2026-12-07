// Public contact details, shared by the Contact page and case study pages.
export const CONTACT_EMAIL = "peredajanmark@gmail.com";

export const mailtoLink = (subject) =>
  subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
