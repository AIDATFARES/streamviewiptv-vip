import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamViewIPTV | About Our 4K IPTV Service and Team';
const description =
  'StreamViewIPTV: meet the team behind the best IPTV subscription for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD in 4K, 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you choose with every fact in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'The service plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) deals with a single device, so you read only the steps that matter to you.' },
  { icon: 'chat', title: 'Humans on the other end', text: 'Your message reaches a team member who looks at your real setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="The team behind StreamViewIPTV"
        lead="StreamViewIPTV, which some people write as StreamView IPTV or StreamViewTV, is a [4K IPTV service](/features/) for viewers who want live TV, sport and films without a cable contract, a satellite dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/sv-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe to channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What you get</h2>
            <p>
              Live channels and a VOD library arrive in your home over the internet, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, enter the login we send, and the line-up shows up sorted by type and country.
            </p>
            <h2>About the name</h2>
            <p>
              The name is about seeing more: stream plus view. We write it StreamViewIPTV, while visitors also search for Stream View IPTV, StreamView IPTV or StreamViewTV, and each spelling brings them here. We keep <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and explain every step in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="StreamViewIPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we operate" title="Four commitments to customers" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for three home regions</h2>
          <p>
            Most of our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. Looking for something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For anyone who wants to resell</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller programme</Link>, which brings a personal panel and credit packs that cost less per credit as they get bigger.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View pricing <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Say hello to the StreamViewIPTV team" text="Message us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
