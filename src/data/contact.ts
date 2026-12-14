export const NAME = "Aurélien Gabry";
// Accent-free spelling: people (and search engines) often type the name
// without the "é", so it's declared as an alternate name for SEO.
export const NAME_ASCII = "Aurelien Gabry";
export const ROLE = "Embedded Linux Software Engineer";

// The address never appears as-is in the generated HTML, so scrapers
// harvesting `x@y.z` patterns don't pick it up. Both halves are stored
// reversed; Contact.astro's script reassembles them only when a visitor
// clicks "show address" or sends a booking request.
export const EMAIL_PARTS = {
  user: "yrbagneilerua",
  domain: "moc.liamg",
};

// Booking requests are posted straight from the page to Web3Forms, which
// forwards them by e-mail to the address the access key was created for
// (https://web3forms.com, free plan). The key is meant
// to be public: it can only send to that one address. While it's empty the
// widget falls back to opening the visitor's mail app (mailto).
export const BOOKING_FORM = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "e3f1e7e1-4277-4625-89bc-abe05f0d9b5e",
};

// Slots offered by the booking widget in the Contact section. Times are
// wall-clock times in BOOKING.timeZone; visitors see them converted to
// their own zone. Nothing is reserved until the slot is confirmed by reply.
export const BOOKING = {
  timeZone: "Europe/Paris",
  durationMinutes: 30,
  // ISO weekdays: 1 = Monday … 7 = Sunday.
  weekdays: [1, 2, 3, 4, 5],
  slots: ["09:30", "11:00", "13:30", "16:00", "17:30"],
  // No slot sooner than this, and none further out than horizonDays.
  minNoticeHours: 24,
  horizonDays: 45,
};

export const TWITTER_HANDLE = "@aureliengabry";

export const LINKS = {
  azeliaPhotographie: "https://azelia-photographie.cloud/",
  formeCoach: "https://coaching-website.aureliengabry.workers.dev/",
  github: "https://github.com/aureliengabry",
  linkedin: "https://www.linkedin.com/in/aurelien-gabry",
};
