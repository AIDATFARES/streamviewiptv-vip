/** Marketing content blocks. Every claim here must stay accurate for StreamViewIPTV. */

export const categoryTabs = [
  { id: 'all', label: 'All groups' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & box sets' },
  { id: 'live', label: 'News & TV networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Weekend fixtures, midweek cup ties and international windows, with kick-off times visible in the guide well before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'The league networks plus a separate entry for many individual games, so tonight’s fixture is easy to spot even on a crowded schedule.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Race weekends and fight nights', text: 'Formula 1 weekends, boxing bills and MMA cards are collected in their own groups for the days they take place.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library with depth', text: 'New releases and long-time favourites across 200,000+ VOD titles, each with a poster, a score and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets by season', text: 'Series are split into seasons and episodes, so you can start at episode one or pick up from last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K section', text: 'Ultra HD channels and titles live in their own group, with Full HD versions beside them for slower connections and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Domestic and international news channels, from the early bulletin through to late-night breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The big US networks and their local affiliates, sorted by city, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, food and music', text: 'Travel, cooking, reality and music channels for the evenings when there is no game to follow.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoon and children’s networks have their own groups, and many player apps let you lock the grown-up sections with a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for everyone on the sofa', text: 'Animated features and family-friendly titles in the VOD shelves, handy for a rainy Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other homelands', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful in a household that speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a length of 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: 'Your choice opens as a ready-typed message. After payment is agreed, your [login details](/support/getting-started/#login-details) arrive in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and press play', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list loads. If a step trips you up, a person on WhatsApp helps.', href: '/installation/', cta: 'Find your setup guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'sv-01': [1920, 952], 'sv-02': [1920, 968], 'sv-03': [1920, 946], 'sv-04': [1920, 952],
  'sv-05': [1920, 947], 'sv-06': [1920, 946], 'sv-07': [1920, 980], 'sv-08': [1920, 946],
  'sv-09': [1920, 951], 'sv-10': [1920, 971], 'sv-11': [1920, 974], 'sv-12': [1920, 951],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'euro-replay', tag: 'Football', image: S('sv-01'), title: 'Club football replays', text: 'A replay channel showing an evening match, with the list of replay channels in the column on the left.' },
  { id: 'tsn-hockey', tag: 'Hockey', image: S('sv-02'), title: 'Ice hockey with the schedule bar', text: 'A live game in the player window, a group of Canadian sports channels beside it and the programme timeline underneath.' },
  { id: 'nba-final', tag: 'Basketball', image: S('sv-03'), title: 'A channel for each NBA game', text: 'Basketball channels named after the fixture, shown with the player in a full-size view.' },
  { id: 'streaming-4k', tag: '4K series', image: S('sv-04'), title: 'Ultra HD series from streaming services', text: 'A wall of series posters from a 4K category, with the list of groups running down the left.' },
  { id: 'uk-general', tag: 'Networks', image: S('sv-05'), title: 'General entertainment channels', text: 'A group of everyday channels with a news programme playing in the preview window.' },
  { id: 'baseball', tag: 'Baseball', image: S('sv-06'), title: 'Baseball, game by game', text: 'A baseball package where every fixture is its own entry, with the batter at the plate on screen.' },
  { id: 'abc-local', tag: 'Local TV', image: S('sv-07'), title: 'Local stations of a US network', text: 'Affiliates listed by city, a morning show on air and the schedule bar running beneath the picture.' },
  { id: 'sky-studio', tag: 'Sports TV', image: S('sv-08'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, with a studio discussion in the preview.' },
  { id: 'anime-wall', tag: 'Anime', image: S('sv-09'), title: 'The anime shelf', text: 'A grid of anime posters that mixes long-running favourites with recent seasons.' },
  { id: 'cbs-regional', tag: 'Local TV', image: S('sv-10'), title: 'CBS stations across many cities', text: 'A network group with stations from different cities and a regional feature playing in the preview.' },
  { id: 'us-news', tag: 'News', image: S('sv-11'), title: 'US news stations', text: 'A news category listing stations by city, with the programme currently on air shown on the right.' },
  { id: 'cfb', tag: 'American football', image: S('sv-12'), title: 'College football on Saturdays', text: 'A game in progress on a sports network, with the day’s other matchups listed in the same group.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live TV channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'streams' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'programme guide' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp team' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: '4K wherever the source offers it', text: 'Many channels and titles arrive in 4K, the rest in Full HD. The picture you get also depends on your screen and [your internet speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide that loads', text: 'The [EPG](/support/troubleshooting/#blank-guide) fills in inside supported players, so you can see the evening’s schedule at a glance.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Add a player app to a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login guide](/support/getting-started/#login-details) explains which one your app wants.' },
  { icon: 'grid', title: 'Tidy, sensible groups', text: 'Sport, news, films, kids and international TV are arranged by type and country, so the [channel line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: 'Screens that you control', text: 'Put the player on as many devices as you like. The [screen count of your plan](/pricing/) is how many can play at the same moment.' },
  { icon: 'chat', title: 'Real people, not a script', text: 'Message the [help team](/support/) whenever you like and a person looks at your actual setup.' },
  { icon: 'gift', title: 'Test before you commit', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection first.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it free first', text: 'Watch StreamViewIPTV on your own screen through a [free trial](/free-trial/) before paying a cent.' },
  { icon: 'plans', title: 'Straight pricing', text: 'Every [plan card](/pricing/) states the total, the length and the screens. No lock-in and nothing added later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for homes in the USA, Canada and Europe, with channels from every part of the world.' },
];
