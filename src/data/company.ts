/**
 * Single source of truth for business (NAP) data, hours, and social profiles.
 * Used by UI components AND by structured-data (JSON-LD) so everything stays
 * consistent — critical for local SEO / citation consistency.
 *
 * TODO(owner inputs): confirm the values marked `PLACEHOLDER`.
 */

export const company = {
  name: 'Paramount Design & Build',
  // legalName — CONFIRM with Jay: the file said "Paramount Renovations" but his
  // documents may read "Paramount Home Renovations". Not rendered anywhere on
  // the site, so left as-is until confirmed.
  legalName: 'Paramount Renovations',
  // Company founded 2018 (per your live site: "Since 2018"). NOTE: elsewhere you
  // mention 15+ years of trade experience and 20 years — pick which to feature.
  yearFounded: 2018,
  yearsExperience: 20,
  tagline: 'Outdoor Living & Construction',
  description:
    'Paramount Design & Build designs and builds outdoor living spaces, additions and remodels for homeowners across Knoxville and East Tennessee — one company for the plans, the permits and the build.',

  // NAP — must match Google Business Profile + every citation exactly.
  phone: '(865) 237-9770',
  phoneHref: 'tel:+18652379770',
  email: 'j.paramountservices@gmail.com',
  address: {
    street: '1201 Bob Kirby Rd',
    city: 'Knoxville',
    state: 'TN',
    zip: '37931', // matches Google Business Profile
    country: 'US',
  },
  // Approx. geo for LocalBusiness schema (Knox County). Refine to exact if desired.
  geo: {
    latitude: 35.937228,
    longitude: -84.1180275,
  },

  url: 'https://paramountknox.com',
  logo: '/images/logo.png', // PLACEHOLDER — drop real logo in public/images/
  sisterSite: 'https://phrenovation.com',

  // Lead-form submission endpoint. Self-hosted options (see docs/deployment):
  //  - Formspree/Basin/FormSubmit URL (zero backend), OR
  //  - your own handler, e.g. '/api/quote' proxied to a small mailer service.
  // Leave '' to fall back to a mailto: link so the form always does *something*.
  formEndpoint: '', // PLACEHOLDER — set to your form/handler URL

  // Business hours (edit to real hours).
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
    { days: ['Saturday'], opens: '09:00', closes: '14:00' },
  ],
  hoursHuman: [
    { label: 'Mon–Fri', value: '8:00 AM – 5:00 PM' },
    { label: 'Saturday', value: '9:00 AM – 2:00 PM' },
    { label: 'Sunday', value: 'Closed' },
  ],

  priceRange: '$$',
  // Aggregate rating for schema — update to real GBP/Facebook numbers.
  rating: { value: '4.9', count: 37 }, // Google Business Profile, Nov 2026

  // Social profiles → used for UI links AND schema `sameAs` (entity/trust signal).
  social: {
    facebook: 'https://www.facebook.com/paramountknox/',
    instagram: 'https://www.instagram.com/parmounthomerenovations/',
    tiktok: '', // not used
    google: 'https://www.google.com/maps?cid=17529004164000047395',
  },

  // Analytics & search-engine verification. Leave blank to render nothing.
  // Fill these in to start measuring traffic and to verify ownership:
  //  - ga4Id: Google Analytics 4 "Measurement ID" (looks like G-XXXXXXXXXX)
  //  - gscVerification: token from Google Search Console "HTML tag" method
  //  - bingVerification: token from Bing Webmaster Tools "meta tag" method
  //  - clarityId: Microsoft Clarity project ID (free heatmaps/session replay)
  // See docs/deployment/analytics-search-console.md for step-by-step setup.
  analytics: {
    ga4Id: 'G-MZX1VJWX26',
    gscVerification: 'mYEyHh_YfW-GWmw47TV0jb-jmU_YF4r3knNAa1-sN50',
    bingVerification: '',
    clarityId: '',
  },

  // Google Ads conversion tracking. Everything stays INERT until these are set.
  //  - conversionId: account-wide ID starting with "AW-" (e.g. AW-123456789)
  //  - formLabel:    conversion label for the consultation-form submit action
  //  - callLabel:    conversion label for the phone-call-click action
  // Find them in Google Ads → Goals → Conversions → (action) → Tag setup.
  // The full send_to is `${conversionId}/${label}`.
  googleAds: {
    conversionId: 'AW-801552793',
    formLabel: 'C83aCLab-90cEJnzmv4C',
    callLabel: '',
  },

  // Meta (Facebook) Pixel ID from Events Manager (15–16 digits). Leave '' to
  // disable. When set, PageView fires on every page and a Lead event fires on
  // the thank-you pages (form submitted) — see components/MetaPixel.astro.
  metaPixelId: '895992603541824',

  // Instagram handle shown in the "Follow us" section.
  instagramHandle: 'parmounthomerenovations',
  // OPTIONAL live-feed embed. Paste the HTML snippet from a no-code widget
  // (Behold.so, SnapWidget, LightWidget, EmbedSocial) to show real IG posts.
  // Left blank = the section renders a "Follow us" grid linking to Instagram.
  // See docs/deployment/instagram-feed.md.
  instagramWidget: '',

  // OPTIONAL live Google-reviews embed. Paste the HTML/script snippet from a
  // free Google-reviews widget (Featurable, Elfsight, Trustindex, EmbedSocial)
  // — set it to show only 4–5★ reviews and it auto-updates as people post on
  // Google. When set, it renders on /reviews/ in place of the manual carousel.
  reviewsWidget: '',

  // Trust signals shown in the trust bar / hero.
  trust: {
    licensed: true,
    insured: true,
    freeEstimates: true,
    projectsCompleted: '500+', // PLACEHOLDER
  },
} as const;

/** Everything social as an array of {name, url, handle} (skips blanks). */
export const socialLinks = [
  { name: 'Facebook', url: company.social.facebook, key: 'facebook' },
  { name: 'Instagram', url: company.social.instagram, key: 'instagram' },
  { name: 'TikTok', url: company.social.tiktok, key: 'tiktok' },
  { name: 'Google', url: company.social.google, key: 'google' },
].filter((s) => s.url);

/** Array of social URLs for schema `sameAs`. */
export const sameAs = socialLinks.map((s) => s.url);
