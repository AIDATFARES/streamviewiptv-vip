import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamViewIPTV Free Trial | Test 4K IPTV Before Paying';
const description =
  'StreamViewIPTV free trial: test the best IPTV subscription, 50,000+ channels and 200,000+ VOD movies and series in 4K, on your own TV before paying. No card.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in a short form', text: 'Your device, your player and the channels you want to test. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Press send', text: 'WhatsApp opens with your answers typed out. You only need to send them.' },
  { icon: 'play', title: 'Watch, then decide', text: 'Test access arrives in the chat. Judge the picture on your own screen and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try StreamViewIPTV for free before paying"
        lead="The test that matters happens in your own living room: your TV, your internet line and the channels you really watch. StreamViewIPTV offers a free trial on request, with no card and no obligation. Choose a [plan](/pricing/) afterwards only if it suits you."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">Your trial in three steps</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> To get more out of the test, skim the <Link href="/blog/choosing-an-iptv-plan/">plan guide</Link> and your device’s <Link href="/installation/">setup guide</Link> first.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial details</span>
            <h2 id="tfaq-title">Answers about the trial</h2>
            <p>Anything else? <Link href="/contact/">Write to the team</Link> at any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
