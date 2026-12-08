import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“StreamViewIPTV”, “we”, “us”)` : 'StreamViewIPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'StreamViewIPTV Terms of Service: Plans & Screens',
    metaDescription: 'StreamViewIPTV terms of service in plain English: how ordering and activation work, screen limits, household use, refunds and support.',
    description: 'The ground rules for browsing this website and for buying a StreamViewIPTV plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to anyone who uses ${domain} and to every subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service you receive', p: ['StreamViewIPTV provides access to an internet television service. After your order is confirmed we send login details that you enter in a compatible player app made by a third party. We do not build or control those apps.', 'Channels and VOD titles change over time. If one channel is essential to you, ask the [team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['Orders are placed by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website never takes payments.', facts.paymentMethods.length ? `Payment options: ${facts.paymentMethods.join(', ')}.` : 'In the chat, the team tells you which payment options are open to you at the time of your order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to play at the same time. You can install the player on more devices, but no more than that number can stream together.', 'Your login belongs to your household. Sharing it outside your home, selling it on or posting it publicly is not allowed, and lines used that way can be suspended. Resale is possible only through the official [reseller programme](/reseller/).'] },
      { h: '5. Fair use', p: ['Do not use the service for anything illegal, do not interfere with it, do not record or redistribute streams and do not work around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service stable, but what you experience also depends on your internet line, your device and third-party apps outside our control. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the owners of content. The way to raise a concern is described in our [DMCA & Copyright Policy](/dmca/).'] },
      { h: '9. Liability', p: ['To the extent the law permits, StreamViewIPTV is not liable for indirect or consequential loss arising from use of the service. Your statutory consumer rights are not affected.'] },
      { h: '10. Updates to the terms', p: ['These terms may be revised from time to time. The date shown on this page marks the version in force.'] },
      { h: '11. Applicable law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Applicable law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'StreamViewIPTV Privacy Policy: Your Data, Simply',
    metaDescription: 'StreamViewIPTV privacy policy: no accounts, no tracking cookies, forms that merely open WhatsApp, the small amount of subscription data we keep and your rights.',
    description: 'What this website and the StreamViewIPTV team collect, the reason for it and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} treats personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts, and the site does not save what you type into its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a ready-made message. Nothing leaves your device until you press send inside WhatsApp.', 'Our hosting provider may process ordinary technical data, such as your IP address, browser type and the pages you request, so that the site can be delivered securely.'] },
      { h: '3. Cookies and browser storage', p: ['We do not use advertising or analytics cookies. The site stores a single session flag in your browser so that the WhatsApp tip stays closed once you dismiss it. If that ever changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, your profile name and your message, and we use them to reply, process your order and provide support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy governs how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are retained while they are needed to run the service and to meet legal obligations, then deleted.'] },
      { h: '7. Sharing data', p: ['We never sell personal data. It is shared only with the providers needed to operate the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, message us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you additional rights.`] },
      { h: '9. Changes', p: ['This policy may be updated. The “last updated” date shows which version applies.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'StreamViewIPTV Refund Policy: 5 Days to Report a Fault',
    metaDescription: 'StreamViewIPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Clear steps.',
    description: 'When a StreamViewIPTV plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and clears up most doubts.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be fixed in that time, you can request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support is unable to solve. They normally do not apply when the cause is a connection slower than the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us help first', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please give the team a chance to help before a refund is processed.'] },
      { h: '5. How the money is returned', p: ['Approved refunds go back through the original payment method where possible. How long that takes depends on the method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'StreamViewIPTV DMCA & Copyright Notice Policy',
    metaDescription: 'StreamViewIPTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and what repeat infringers face.',
    description: 'How rights holders can raise a copyright concern with StreamViewIPTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['StreamViewIPTV respects the people who own content and expects customers to do the same. We read each copyright notice and act on valid ones, which can include removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to locate it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscription of any user who infringes copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this site belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not mean they endorse us.'] },
    ],
  },
};
