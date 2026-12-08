export const faqCategories = [
  {
    id: 'basics',
    title: 'About StreamViewIPTV',
    items: [
      { q: 'What is StreamViewIPTV?', a: 'StreamViewIPTV is an internet TV subscription: live channels plus a library of films and series that reach you through your home broadband, with no dish and no cable box. You install a player app on a TV, stick, phone or computer, enter one login and the channels load. Each common device has its own [setup guide](/installation/).' },
      { q: 'Is it StreamViewIPTV, StreamView IPTV or StreamViewTV?', a: 'All of those names lead here. We write it StreamViewIPTV, and people search for StreamView IPTV, Stream View IPTV, StreamViewTV or StreamView TV as well. The website address is streamviewiptv.vip.' },
      { q: 'What does a subscription include?', a: 'Every plan opens 50,000+ live channels and 200,000+ VOD movies and series, arranged by country and category, in 4K and Full HD with a TV guide. The [channels page](/channels/) shows how the line-up is laid out.' },
      { q: 'Do I still need an aerial, dish or set-top box?', a: 'No. Everything travels over your internet connection. You need a [compatible device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture at home first.' },
      { q: 'Which countries is it made for?', a: 'It is designed for homes in the USA, Canada and Europe, and the line-up carries channels from all over the world. Live somewhere else? [Ask the team](/contact/) and you will get a plain answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can I subscribe for?', a: 'Plans run for 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists every total next to its monthly equivalent.' },
      { q: 'What is a screen?', a: 'One screen is one device playing at a given moment. You can install the app on as many devices as you like; the plan decides how many may watch together.' },
      { q: 'Is a 2-screen plan better value than two separate plans?', a: 'Yes. It costs 10% less than two 1-screen plans of the same length, which suits a shared household.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Message the team](/contact/) with your current plan and they explain how to add a screen or renew.' },
      { q: 'Will I be charged again automatically?', a: 'No. This website stores no card details, so nothing renews by itself. You decide when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/) for the full list.' },
      { q: 'Which player app should I install?', a: 'It depends on the device. When you order, the team names an app that suits your exact model, and the [login guide](/support/getting-started/#login-details) explains what each type of app needs.' },
      { q: 'Does it work outside my home?', a: 'Yes. The login works on any internet connection, provided you stay within the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How will I receive my login?', a: 'After the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in WhatsApp. [This article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is setup complicated?', a: 'Not really. Install an app, type your details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG is part of the service and shows in players that support it. If it looks empty, try the [blank guide fix](/support/troubleshooting/#blank-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line inside WhatsApp. Nothing is charged on this website.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you can ask for a refund. Details are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Allow about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check.' },
      { q: 'One channel refuses to start. What now?', a: 'Try two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More fixes live on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'All day and all night. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. It needs no card, and the team sends your test access in WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'The live channels you actually watch, the TV guide, and how the picture holds up on your own device and connection. Write your must-have channels in the form, and read the [plan guide](/blog/choosing-an-iptv-plan/) for more ideas.' },
  { q: 'What happens once the trial is over?', a: 'You are not charged. If you like it, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form, then send the MAC address from the sticker under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit is one month of service for one client connection. A 12-month one-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick idea of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first point of contact. The StreamViewIPTV team backs you up 24/7 on WhatsApp, and your clients can read the free [setup guides](/installation/).' },
];
