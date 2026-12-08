/**
 * Help centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'StreamViewIPTV Help: From Order to First Channel',
    metaDescription: 'StreamViewIPTV help for beginners: pick a plan, get your Xtream, M3U or MAG login, add a player and open 50,000+ channels in 4K. Free trial, 24/7 WhatsApp.',
    intro: 'Your first day, from choosing a plan to the first channel playing on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens after you order',
        body: [
          'Select your screens and plan length on the [pricing page](/pricing/), or use the [order form](/order/). Either route opens WhatsApp with your choice already typed, so you only press send.',
          'A team member replies, agrees the price and payment method with you and switches your line on. No money is taken on this website.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The three kinds of login',
        body: [
          'Your details come in one of three forms: **Xtream Codes** (a server address, a username and a password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players, because the groups, the guide and the VOD shelves all load from it. An M3U link works in nearly every player, VLC included. A MAG portal is only for MAG boxes and is tied to the MAC address printed on the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'StreamViewIPTV plays inside player apps made by other companies, and the best one depends on your screen. The team names a good fit for your exact model when you order.',
          'Install it, then follow the [guide for your device](/installation/). The same player can go on several devices; your plan only limits how many play at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as they were sent. Logins are case-sensitive, and a space left after the password is enough to trigger an error. The first sync pulls down the channel list and the guide, so allow a minute or two.',
          'When it finishes, star the channels you open daily so they stay at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels you care about. WhatsApp opens with those answers ready to send.',
          'Test access arrives in the same chat at no cost. Choose a plan only if the picture convinces you. The [plan guide](/blog/choosing-an-iptv-plan/) lists what to check during the trial.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'StreamViewIPTV Fixes: Buffering, Login, TV Guide',
    metaDescription: 'StreamViewIPTV troubleshooting: quick fixes for buffering, a refused login, an empty TV guide, a dead channel or a crashing app, plus 24/7 WhatsApp help.',
    intro: 'The fixes we hand out most often. If none of them works, the team is on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the screen and the router, and swap Wi-Fi for a network cable if you can. Pause game downloads, cloud backups and any other streams in the house.',
          'Count your screens too: a phone or spare TV left playing uses one of them. The [buffering guide](/blog/fix-iptv-buffering/) goes through every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses the login',
        body: [
          'Enter the details again by hand instead of pasting. Look for capital letters, a zero where a letter O belongs, and a server address that lacks its “http://” or its port number.',
          'Still refused? Photograph the error and send it from the [contact page](/contact/). The team checks your line and resends the details if needed.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings and run “Refresh EPG” or “Update guide” once.',
          'A few players fill the guide only when you sign in with Xtream Codes. On an M3U link, ask the team whether another login type suits your app better.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Try two or three other channels first. If they play, the fault is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router, then work through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player closes on its own',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Fire TV Stick a nearly full drive is the most common cause.',
          'If it keeps closing, reinstall the player or ask the team for another app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'StreamViewIPTV Billing: Renewals, Screens, Refunds',
    metaDescription: 'StreamViewIPTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewing, adding screens, asking for a refund and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'A plan never renews itself, because this website stores no card details. Message the team before your plan ends, then choose the next length in that chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'If you need an extra screen, send your current plan details from the [contact page](/contact/). The team explains how it is added to your existing line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Requesting a refund',
        body: [
          'If a technical fault keeps you from watching and support cannot fix it within 5 days of purchase, you can ask for a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'A login is meant for your own household. Never post it online or pass it to people outside your home: shared lines can be stopped, and every extra viewer takes one of your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
