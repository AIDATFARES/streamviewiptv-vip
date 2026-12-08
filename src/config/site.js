/**
 * StreamViewIPTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'StreamViewIPTV',
  shortName: 'StreamViewIPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['StreamView IPTV', 'Stream View IPTV', 'StreamViewTV', 'StreamView TV', 'Stream View TV', 'streamviewiptv.vip'],
  contentUpdated: '2026-12-08',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.streamviewiptv.vip',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live sport, new releases and box sets, one login for every screen at home.',
  description:
    'StreamViewIPTV is a 4K IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, an on-screen TV guide, up to 3 screens and a 24/7 WhatsApp team.',
  ogImage: '/og/streamview-share.png',
  themeColor: '#1c1410',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'StreamViewIPTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B} team, which plan would suit a household like mine?`,
  header: `Hi ${B}, I have a quick question before ordering.`,
  support: `Hi ${B}, something is not working on my setup. Can someone look at it?`,
  help: (topic) => `Hi ${B}, I read "${topic}" in the help centre but I am still stuck.`,
  installation: (device) => `Hi ${B}, I am setting up on a ${device}. Which player app do you recommend for it?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I would like to order the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. How do we proceed?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I would like to order the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} (${price}). How do we proceed?`,
  channels: `Hi ${B}, can you confirm that the channel I watch is in your line-up?`,
  category: (name) => `Hi ${B}, what is inside your ${name} group?`,
  freeTrial: `Hi ${B}, could I get a free trial to test the picture on my own TV?`,
  reseller: (credits, price) =>
    credits
      ? `Hi ${B}, I am interested in the ${credits}-credit reseller pack (${price}).`
      : `Hi ${B}, could you explain how the reseller programme works?`,
  resellerDemo: `Hi ${B}, can I see the reseller panel in action before buying credits?`,
  footer: `Hi ${B}, I would like to ask the team something.`,
};
