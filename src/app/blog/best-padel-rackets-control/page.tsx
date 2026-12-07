import { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { TrackedLink } from '@/components/TrackedLink';
import { GEAR_DISCLOSURE, NOX_ML10_PRO_CUP_ROUGH as ML10, NOX_ML10_OFFER } from '@/lib/retailer-links';
import { StickyPickBar } from '@/components/sticky-pick-bar';

const TITLE = 'Best Control Padel Rackets (2026) — Top 5 for Precision & Comfort';
const DESCRIPTION = 'The 5 best control padel rackets of 2026, ranked by the control and comfort scores from our reviews. Precision-first, arm-friendly picks for every level, from $89 to $260.';
const URL = 'https://www.padelcourtsfinder.com/blog/best-padel-rackets-control';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Padel Courts Finder',
    type: 'article',
    images: [{ url: 'https://www.padelcourtsfinder.com/og/default.png' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const AMZ = {
  optix: 'https://www.amazon.com/dp/B0DX2M3JYY?tag=padel02-20',
  evo: 'https://www.amazon.com/dp/B0CGRV795T?tag=padel02-20',
  contact: 'https://www.amazon.com/dp/B0BBPZLRVP?tag=padel02-20',
  nox18k: 'https://www.amazon.com/dp/B0DHT1DVW1?tag=padel02-20',
  neuron: 'https://www.amazon.com/dp/B0DHZL5ZFF?tag=padel02-20',
};

const articleData = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": TITLE,
  "description": DESCRIPTION,
  "image": "https://www.padelcourtsfinder.com/og/default.png",
  "datePublished": "2026-07-03T00:00:00Z",
  "dateModified": "2026-12-07T00:00:00Z",
  "author": { "@type": "Organization", "name": "Padel Courts Finder", "url": "https://www.padelcourtsfinder.com" },
  "publisher": { "@type": "Organization", "name": "Padel Courts Finder", "logo": { "@type": "ImageObject", "url": "https://www.padelcourtsfinder.com/logo.png" } },
  "mainEntityOfPage": { "@type": "WebPage", "@id": URL }
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the best control padel racket in 2026?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Wilson Optix V1 at $109.00. It scores 9/10 for control and 10/10 for comfort in our review, the only perfect comfort score we have given, and 7.7/10 overall, the highest rating of any racket on this site. Its all-fiberglass face and frame hold the ball a fraction longer for placement and soak up vibration before it reaches the elbow. If you want the same control with more finishing power, the NOX AT10 Genius 18K ($259.99) scores 8/10 for control with 7/10 power; if you want to spend less than $100, the HEAD Extreme Evo ($99.95) scores 8/10 control and 9/10 comfort."
      }
    },
    {
      "@type": "Question",
      "name": "What makes a padel racket a control racket?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Three things working together: a round or round-leaning shape that centers and enlarges the sweet spot, a balance point low toward the handle so the head moves quickly and predictably, and a softer core or face that holds the ball a fraction longer for placement. The trade-off is pace — the racket returns less free energy, so you place shots rather than overpower with them."
      }
    },
    {
      "@type": "Question",
      "name": "Are control rackets better for tennis elbow?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Generally yes, though no racket is a medical fix. Head-light balance means less torque on the forearm with every swing, and softer cores and fiberglass faces absorb vibration instead of passing it to the elbow. If arm pain is a factor, prioritize the comfort score, keep the weight moderate, and see a physio if symptoms persist — equipment helps, it doesn't cure."
      }
    },
    {
      "@type": "Question",
      "name": "Do control rackets have less power?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, and that's by design. With the mass sitting low and the core tuned soft, the racket gives back less free pace — you supply it with your swing. For defensive and all-court players that's a feature: the ball goes where you aim it at the speed you choose, instead of flying long off a trampoline-stiff face."
      }
    },
    {
      "@type": "Question",
      "name": "Should beginners buy a control racket?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes — a round control racket is the standard recommendation for anyone in their first year or two of padel. The big centered sweet spot forgives off-center contact while your technique develops, and the softer build is kinder to an arm that isn't used to the sport yet. Three rackets on this list, the Babolat Contact, the HEAD Extreme Evo and the Wilson Optix V1, come straight from our beginner guide for exactly that reason."
      }
    }
  ]
};

const product = (position: number, name: string, description: string, price: string, offerUrl: string, rating: number) => ({
  "@type": "ListItem",
  "position": position,
  "item": {
    "@type": "Product",
    "image": "https://www.padelcourtsfinder.com/og/default.png",
    "name": name,
    "description": description,
    "offers": { "@type": "Offer", "price": price, "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": offerUrl },
    "review": { "@type": "Review", "reviewRating": { "@type": "Rating", "ratingValue": rating, "bestRating": 10 }, "author": { "@type": "Organization", "name": "Padel Courts Finder" } }
  }
});

const itemListData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    product(1, "Wilson Optix V1", "Best for: Precision players who put comfort first", "109.00", AMZ.optix, 7.7),
    product(2, "HEAD Extreme Evo", "Best for: Arm protection and a big sweet spot for under $100", "99.95", AMZ.evo, 7.3),
    product(3, "Babolat Contact", "Best for: Budget control and easy handling", "89.95", AMZ.contact, 7.0),
    product(4, "NOX AT10 Genius 18K Alum", "Best for: Advanced players who refuse to trade away control", "259.99", AMZ.nox18k, 7.3),
    product(5, "Bullpadel Neuron 2025 (Chingotto)", "Best for: Improving players who want control that scales with them", "236.00", AMZ.neuron, 7.3),
    {
      "@type": "ListItem",
      "position": 6,
      "item": {
        "@type": "Product",
        "image": "https://www.padelcourtsfinder.com/og/default.png",
        "name": "NOX ML10 Pro Cup Rough Surface",
        "description": "Best for: Control plus topspin, if you are willing to import it",
        "offers": NOX_ML10_OFFER,
        "review": { "@type": "Review", "reviewRating": { "@type": "Rating", "ratingValue": 7.3, "bestRating": 10 }, "author": { "@type": "Organization", "name": "Padel Courts Finder" } }
      }
    }
  ]
};

const BUTTON = 'inline-flex items-center justify-center w-full sm:w-auto px-6 py-2.5 bg-padel-green text-white font-medium text-sm rounded-lg hover:bg-padel-green-dark shadow-lg shadow-padel-green/25 transition-all duration-200';
const OUTLINE = 'inline-flex items-center border border-stone-300 text-foreground font-semibold text-sm px-5 py-2.5 rounded-lg hover:border-padel-green hover:text-padel-green transition-colors';

function Bar({ label, score }: { label: string; score: number }) {
  const color = score >= 7 ? 'bg-padel-green' : 'bg-amber-500';
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-stone-500">{label}</span>
        <span className="text-xs text-stone-400">{score}/10</span>
      </div>
      <div className="h-1.5 bg-stone-200 rounded-full">
        <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="px-2.5 py-1 bg-stone-100 text-stone-600 text-xs rounded-full">{children}</span>;
}

export default function ControlRacketsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <StickyPickBar label="Best control" productName="Wilson Optix V1" price="$109.00" href={AMZ.optix} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListData) }} />

      {/* Accent Stripe */}
      <div className="h-1 bg-padel-green" />

      {/* Dark Hero */}
      <header className="grain bg-court">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="mb-5">
            <Link href="/blog" className="text-stone-400 hover:text-turf text-sm">&larr; Back to Blog</Link>
          </div>
          <span className="inline-block bg-padel-green text-white text-xs font-semibold px-2.5 py-0.5 rounded-full mb-4">Equipment</span>
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Best Control Padel Rackets (2026) &mdash; Top 5 for Precision &amp; Comfort
          </h1>
          <p className="text-lg text-stone-400 mt-3">Five precision-first rackets from $89 to $260, ranked by the control and comfort scores in our reviews</p>
          <p className="text-stone-500 text-sm mt-1">Every pick is sold by a US store today, with one honourable mention you would have to import</p>
          <div className="text-sm text-stone-500 mt-4">
            <span>Updated December 7, 2026 &middot; 10 min read</span>
          </div>
          <div className="text-sm text-stone-500 mt-1">By the Padel Courts Finder editorial team</div>
        </div>
      </header>

      <article>
        {/* White Section: Disclosure + Intro + Quick Picks */}
        <div className="bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 mb-10 flex items-start gap-2">
              <span className="text-stone-400 mt-0.5 text-sm">&#8505;</span>
              <p className="text-xs text-stone-500 italic leading-relaxed">
                {GEAR_DISCLOSURE}
              </p>
            </div>

            {/* Intro */}
            <div className="prose prose-lg prose-stone max-w-none">
              <p className="text-stone-600 leading-[1.75]">
                Not everyone wins points with the smash. If your game is built on placement &mdash; steering lobs into corners, absorbing pace at the net, making one more ball than your opponent &mdash; you want a control racket: precision over raw speed, a predictable face, and a build that&apos;s gentle on the elbow. Defensive and all-court players live here, and so does anyone whose arm has ever complained after a long session. Most of these picks use the round shape we break down in our <Link href="/blog/padel-racket-shapes-explained" className="text-padel-green hover:underline">racket shapes guide</Link>.
              </p>
              <p className="text-stone-600 leading-[1.75]">
                This page ranks the five control rackets we have rated that you can buy from a US store today, by the <strong>control score</strong> each one holds in its review, with ties broken by its comfort score. Every price, weight and score below is copied from that review; nothing has been re-tested for this page. That is also why control rackets turn out to span every level and price point: the list runs from <strong>$89 to $260</strong>, from a first-year racket to a World Padel Tour signature frame. One racket we still rate highly, the NOX ML10 Pro Cup, is no longer sold by any US store, so it sits at the end as an honourable mention rather than a pick.
              </p>
            </div>

            {/* Quick Picks Box */}
            <div className="border-l-4 border-amber-500 bg-amber-50/80 rounded-r-lg p-5 sm:p-6 mt-8">
              <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="text-amber-500">&#9889;</span> Quick Picks
              </h3>
              <div className="space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-sm font-semibold text-stone-700">Best Overall:</span>
                  <span className="text-sm"><TrackedLink href={AMZ.optix} type="affiliate" productName="Wilson Optix V1" target="_blank" rel="noopener noreferrer" className="text-padel-green hover:underline font-medium">Wilson Optix V1</TrackedLink> <span className="text-stone-500">&mdash; 9/10 control, $109.00</span></span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-sm font-semibold text-stone-700">Best for Arm Protection:</span>
                  <span className="text-sm"><TrackedLink href={AMZ.evo} type="affiliate" productName="HEAD Extreme Evo" target="_blank" rel="noopener noreferrer" className="text-padel-green hover:underline font-medium">HEAD Extreme Evo</TrackedLink> <span className="text-stone-500">&mdash; 8/10 control, $99.95</span></span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-sm font-semibold text-stone-700">Best on a Budget:</span>
                  <span className="text-sm"><TrackedLink href={AMZ.contact} type="affiliate" productName="Babolat Contact" target="_blank" rel="noopener noreferrer" className="text-padel-green hover:underline font-medium">Babolat Contact</TrackedLink> <span className="text-stone-500">&mdash; 8/10 control, $89.95</span></span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-sm font-semibold text-stone-700">Best Advanced Option:</span>
                  <span className="text-sm"><TrackedLink href={AMZ.nox18k} type="affiliate" productName="NOX AT10 Genius 18K" target="_blank" rel="noopener noreferrer" className="text-padel-green hover:underline font-medium">NOX AT10 Genius 18K</TrackedLink> <span className="text-stone-500">&mdash; 8/10 control, $259.99</span></span>
                </div>
              </div>
              <a href="#top-5-control" className="text-sm text-stone-500 hover:text-padel-green mt-3 inline-block">Jump to full reviews &darr;</a>
            </div>
          </div>
        </div>

        {/* Stone-50 Section: Compare + How we ranked + Who it suits + Cards */}
        <div className="bg-stone-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-5">Control Padel Rackets Compared</h2>
              <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="w-full text-sm border border-stone-200 rounded-lg bg-white">
                  <thead>
                    <tr className="border-b border-stone-200 text-left">
                      <th className="px-3 py-2.5 font-semibold text-foreground">Racket</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground">Shape</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground">Weight</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground">Face</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground whitespace-nowrap">Control</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground whitespace-nowrap">Comfort</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground whitespace-nowrap">Score</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground whitespace-nowrap">Price</th>
                    </tr>
                  </thead>
                  <tbody className="text-stone-600">
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground"><a href="#wilson-optix-v1" className="hover:text-padel-green">Wilson Optix V1</a></td>
                      <td className="px-3 py-2.5">Round</td>
                      <td className="px-3 py-2.5">355&ndash;360g</td>
                      <td className="px-3 py-2.5">Fiberglass Weave</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">9/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">10/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.7/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$109.00</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground"><a href="#head-extreme-evo" className="hover:text-padel-green">HEAD Extreme Evo</a></td>
                      <td className="px-3 py-2.5">Round (511cm&sup2;)</td>
                      <td className="px-3 py-2.5">355&ndash;365g</td>
                      <td className="px-3 py-2.5">FG/Carbon Hybrid</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">8/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">9/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.3/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$99.95</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground"><a href="#babolat-contact" className="hover:text-padel-green">Babolat Contact</a></td>
                      <td className="px-3 py-2.5">Round</td>
                      <td className="px-3 py-2.5">340g</td>
                      <td className="px-3 py-2.5">Fiberglass</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">8/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">9/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.0/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$89.95</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground"><a href="#nox-at10-18k" className="hover:text-padel-green">NOX AT10 Genius 18K</a></td>
                      <td className="px-3 py-2.5">Teardrop</td>
                      <td className="px-3 py-2.5">360&ndash;375g</td>
                      <td className="px-3 py-2.5">18K Aluminized Carbon</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">8/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.3/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$259.99</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground"><a href="#bullpadel-neuron" className="hover:text-padel-green">Bullpadel Neuron 2025</a></td>
                      <td className="px-3 py-2.5">Hybrid</td>
                      <td className="px-3 py-2.5">370g</td>
                      <td className="px-3 py-2.5">Xtend Carbon 3K</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">8/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.3/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$236.00</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-medium text-foreground"><a href="#nox-ml10-pro-cup" className="hover:text-padel-green">NOX ML10 Pro Cup Rough</a> <span className="text-stone-400 font-normal">(import only)</span></td>
                      <td className="px-3 py-2.5">Round</td>
                      <td className="px-3 py-2.5">360&ndash;375g</td>
                      <td className="px-3 py-2.5">FG 3K Rough</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">9/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">8/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.3/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{ML10.price} at NOX</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone-500 mt-3">Control, comfort and overall scores are the ratings from each racket&apos;s review on this site. Prices are the Amazon prices in those reviews, last checked between October and December 2026, and can change; the NOX ML10 price is NOX&apos;s own store in euros.</p>
            </section>

            {/* How we ranked */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-5">How we ranked the best control padel rackets</h2>
              <div className="prose prose-lg prose-stone max-w-none">
                <p className="text-stone-600 leading-[1.75]">The order on this page is the <strong className="text-foreground">control score</strong> each racket holds in its review. Where two rackets tie, the higher <strong className="text-foreground">comfort score</strong> ranks first, because the softer build that makes a racket comfortable is the same one that holds the ball for placement; where comfort ties too, the higher overall score wins. That puts the Wilson Optix V1 alone at the top on 9/10 control, the HEAD Extreme Evo above the Babolat Contact at 8/10 and 9/10 because it scores 7.3 overall to the Contact&apos;s 7.0, and the NOX AT10 Genius 18K above the Bullpadel Neuron on identical 8/10, 7/10 and 7.3/10 because its adjustable weight system can be set toward a control balance.</p>
                <p className="text-stone-600 leading-[1.75]">Three things decide whether a racket belongs here at all. <strong className="text-foreground">Shape and balance</strong>: round or round-leaning heads with the mass low toward the handle, which is where a large, centered sweet spot and a quick, predictable head come from; the one teardrop and the one hybrid on the list earn their place with control scores that match the round frames. <strong className="text-foreground">Face and core</strong>: fiberglass faces and soft EVA cores hold the ball longer and pass less vibration to the arm; the carbon-faced picks trade some of that softness for feedback and finishing power. <strong className="text-foreground">You can buy it</strong>: every pick is on sale from a US store on the date in the table above. The NOX ML10 Pro Cup, which matches the Optix on control, failed that last test and is an honourable mention instead.</p>
                <p className="text-stone-600 leading-[1.75]">Shopping for power instead? That is a different list: see our <Link href="/blog/best-padel-rackets-power" className="text-padel-green hover:underline">best power padel rackets</Link>. If elbow pain is the reason you are here, our <Link href="/blog/best-padel-rackets-tennis-elbow" className="text-padel-green hover:underline">tennis elbow guide</Link> ranks the same soft frames by comfort first.</p>
              </div>
            </section>

            {/* Which racket for which player */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-5">Which control racket is right for you</h2>
              <div className="space-y-3">
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">You want the most control and the softest feel, full stop.</strong> The <a href="#wilson-optix-v1" className="text-padel-green hover:underline">Wilson Optix V1</a> ($109.00): 9/10 control and the only 10/10 comfort score we have given. Its 4/10 power is the price, and for a placement game it is a price worth paying.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">Your elbow already has opinions and you play several times a week.</strong> The <a href="#head-extreme-evo" className="text-padel-green hover:underline">HEAD Extreme Evo</a> ($99.95): Innegra in the frame takes the shock out of off-center hits, and the oversized 511cm&sup2; head gives the largest sweet spot on this page.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">You are in your first season and want to spend as little as possible.</strong> The <a href="#babolat-contact" className="text-padel-green hover:underline">Babolat Contact</a> ($89.95): the lightest racket here at 340g, 8/10 control and 9/10 comfort, and the cheapest ticket to precise, arm-friendly padel.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">You already place the ball well and want to finish points too.</strong> A carbon face: the <a href="#nox-at10-18k" className="text-padel-green hover:underline">NOX AT10 Genius 18K</a> ($259.99) if you want adjustable weight and spin on every shot, the <a href="#bullpadel-neuron" className="text-padel-green hover:underline">Bullpadel Neuron 2025</a> ($236.00) if you want a hybrid head that keeps a round racket&apos;s forgiveness with 7/10 power.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 id="top-5-control" className="text-2xl font-bold text-foreground mb-5">Top 5 Control Padel Rackets</h2>

              {/* 1. Wilson Optix V1 */}
              <div id="wilson-optix-v1" className="relative bg-white border-2 border-padel-green rounded-xl p-6 md:p-8 mb-8 shadow-sm">
                <div className="absolute -top-3 -left-2 bg-padel-green text-white text-xs font-bold px-3 py-1.5 rounded-md -rotate-3 shadow-md z-10">
                  #1 PICK
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mt-2 mb-1">#1 &mdash; Best Overall Control</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">Wilson Optix V1</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$109.00</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Precision players who put comfort first</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Round</Tag><Tag>355&ndash;360g</Tag><Tag>Soft EVA</Tag><Tag>Fiberglass Weave</Tag><Tag>FG Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={4} /><Bar label="Control" score={9} /><Bar label="Comfort" score={10} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">
                  No racket we&apos;ve scored matches the Optix V1&apos;s combination of a 9 for control and a perfect 10 for comfort &mdash; which is why it tops this list. Wilson builds it entirely from fiberglass, face and frame alike, and that all-soft construction is the whole story: the ball sits on the face a beat longer, the frame soaks up vibration before it reaches your elbow, and every block and chiquita lands where you pointed it. The round shape keeps a large, centered sweet spot, and Wilson&apos;s Sharp Hole Technology tweaks the drilling pattern so you can add bite to slices and lobs. It won&apos;t win you points on pace &mdash; the power score is an honest 4 &mdash; but for a control-first game at $109, nothing else comes close. It is also the first pick in our <Link href="/blog/best-padel-rackets-tennis-elbow" className="text-padel-green hover:underline">tennis elbow guide</Link> and the second in our <Link href="/blog/best-padel-rackets-women" className="text-padel-green hover:underline">women&apos;s guide</Link>.
                </p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Only racket in our testing with a perfect 10/10 comfort score</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> All-fiberglass face and frame gives the softest, most forgiving feel</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Sharp Hole Technology adds spin grip for placement shots</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Power ceiling is low &mdash; hard drives are all on your swing</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Fast improvers chasing pace may outgrow it within a season or two</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.optix} type="affiliate" productName="Wilson Optix V1" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/wilson-optix-v1-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* 2. HEAD Extreme Evo */}
              <div id="head-extreme-evo" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#2 &mdash; Best Control for Arm Protection</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">HEAD Extreme Evo</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$99.95</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Arm protection and the biggest sweet spot on this list, for under $100</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Round (511cm&sup2;)</Tag><Tag>355&ndash;365g</Tag><Tag>Power Foam</Tag><Tag>FG/Carbon Hybrid</Tag><Tag>Innegra Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={5} /><Bar label="Control" score={8} /><Bar label="Comfort" score={9} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">
                  Five cents under $100 and the second-best control-and-comfort pairing on this page: 8/10 and 9/10. The oversized 511cm&sup2; round head gives the largest sweet spot of any racket here, so off-center contact still goes roughly where you aimed it, and HEAD weaves Innegra into the frame, which takes a meaningful amount of shock and vibration out of each hit. If you have gone from playing once a week to three times a week, or you are coming to padel from tennis with an elbow that already complains, that Innegra frame is the reason to pick it over the Babolat Contact below. The Power Foam core recovers its shape quickly for a consistent feel, and the fiberglass-and-carbon hybrid face gives it one more point of power than the Optix. At 355&ndash;365g it is the heaviest of the three budget frames here, and that weight is what makes it steadier at the net. It outscores the Contact 7.3 to 7.0 overall, which is why it ranks above it on the same control and comfort numbers. It is also a pick in our <Link href="/blog/best-padel-rackets-beginners" className="text-padel-green hover:underline">beginner guide</Link> and the third pick in our <Link href="/blog/best-padel-rackets-tennis-elbow" className="text-padel-green hover:underline">tennis elbow guide</Link>.
                </p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Largest sweet spot on this list &mdash; a 511cm&sup2; round head</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Innegra in the frame cuts shock and vibration on off-center hits</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> 9/10 comfort and a 7.3/10 overall score for under $100</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> 5/10 power &mdash; a player with clean technique will outgrow it</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Up to 365g, heavier than the Optix and the Contact</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.evo} type="affiliate" productName="HEAD Extreme Evo" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/head-extreme-evo-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* 3. Babolat Contact */}
              <div id="babolat-contact" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#3 &mdash; Best Budget Control</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">Babolat Contact</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$89.95</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Budget control and easy handling</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Round</Tag><Tag>340g</Tag><Tag>Soft EVA</Tag><Tag>Fiberglass</Tag><Tag>Carbon/FG Hybrid Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={4} /><Bar label="Control" score={8} /><Bar label="Comfort" score={9} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">
                  Proof that control doesn&apos;t require a big budget. At 340g the Contact is the lightest racket here by a clear margin, and that low swingweight is its own form of control &mdash; the head gets to fast volleys in time and stays easy to steer deep into a third set when heavier frames start wandering. The round face centers a generous sweet spot, the soft EVA core and fiberglass face cushion the arm (9/10 comfort), and Babolat&apos;s Dynamic Stability System puts tungsten in the neck to resist twisting when contact isn&apos;t perfect. Power is minimal at 4/10, and the light head can get pushed around by heavy pace &mdash; but at $89.95 it&apos;s the cheapest ticket to genuinely precise, arm-friendly padel. It is the first pick in our <Link href="/blog/best-padel-rackets-beginners" className="text-padel-green hover:underline">beginner guide</Link> and our <Link href="/blog/best-padel-rackets-women" className="text-padel-green hover:underline">women&apos;s guide</Link>.
                </p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Lightest pick at 340g &mdash; quick to position and easy on the arm</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Tungsten-reinforced neck steadies the face on off-center contact</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Under $90 &mdash; the most affordable racket on this list</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Low mass can feel unstable against hard-hit returns</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> The least powerful pick here &mdash; every put-away is on you</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.contact} type="affiliate" productName="Babolat Contact" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/babolat-contact-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* 4. NOX AT10 Genius 18K Alum */}
              <div id="nox-at10-18k" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#4 &mdash; Best Advanced Control</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">NOX AT10 Genius 18K Alum</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$259.99</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Advanced players who refuse to trade away control</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Teardrop</Tag><Tag>360&ndash;375g</Tag><Tag>MLD Black EVA</Tag><Tag>18K Aluminized Carbon</Tag><Tag>100% Carbon Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={7} /><Bar label="Control" score={8} /><Bar label="Comfort" score={7} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">
                  The one non-budget-friendly entry earns its place: Agust&iacute;n Tapia&apos;s flagship posts the highest control score of any pro-tier racket we&apos;ve tested. The 18K aluminized carbon face is the key &mdash; its response doesn&apos;t drift with temperature, so the touch you calibrate in a cold morning match is the same touch you have on a hot afternoon. Consistency is control. The teardrop shape and MLD Black EVA core keep enough pop for finishing (7/10 power), while the adjustable Weight Balance system lets you shift mass toward the handle for a lighter, more control-oriented setup &mdash; the reason it ranks above the Neuron on otherwise identical scores. The Dual Spin texture covers both flat pushes and heavy cut. For an advanced all-courter who wants precision without giving up the ability to end points, this is the ceiling. It is the first pick in our <Link href="/blog/best-padel-rackets-spin" className="text-padel-green hover:underline">spin guide</Link> and the second in our <Link href="/blog/best-padel-rackets-intermediate" className="text-padel-green hover:underline">intermediate guide</Link>.
                </p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Temperature-stable 18K face keeps feel consistent year-round</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Adjustable weight system can be tuned toward a control balance</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Best control-to-power ratio of any flagship we&apos;ve scored</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> At $259.99, a serious investment for a control racket</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Firmer than the fiberglass picks &mdash; comfort is good, not plush</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.nox18k} type="affiliate" productName="NOX AT10 Genius 18K" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/nox-at10-genius-18k-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* 5. Bullpadel Neuron 2025 */}
              <div id="bullpadel-neuron" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#5 &mdash; Best Control That Grows With You</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">Bullpadel Neuron 2025 (Chingotto)</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$236.00</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Improving players who want control that scales with them</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Hybrid (Teardrop-Round)</Tag><Tag>370g</Tag><Tag>EVA</Tag><Tag>Xtend Carbon 3K</Tag><Tag>100% CarbonTube Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={7} /><Bar label="Control" score={8} /><Bar label="Comfort" score={7} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">
                  Fede Chingotto is one of the tour&apos;s great precision players, and his signature racket reflects that. The head splits the difference between round and teardrop, so you keep most of a round racket&apos;s centered sweet spot while gaining a real 7/10 of power for put-aways. The construction is fully carbon &mdash; Xtend Carbon 3K face over a 100% CarbonTube frame &mdash; which gives the face a crisp, connected feel: you know exactly where the ball met the racket on every touch shot. Bullpadel&apos;s Vibradrive system filters vibration to protect the arm over long matches. It&apos;s stiffer than the fiberglass rackets above it, but that stiffness buys feedback and stability that upper-level control players will value. It is the first pick in our <Link href="/blog/best-padel-rackets-intermediate" className="text-padel-green hover:underline">intermediate guide</Link>.
                </p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Hybrid head keeps round-shape forgiveness with real finishing power</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Full-carbon build gives precise, connected feedback on touch shots</p>
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Vibradrive damping protects the arm through long match days</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Noticeably firmer feel than the fiberglass options on this list</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Pro-signature price for what is still a control-oriented racket</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.neuron} type="affiliate" productName="Bullpadel Neuron" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/bullpadel-neuron-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* Honourable mention: NOX ML10 Pro Cup Rough Surface */}
              <div id="nox-ml10-pro-cup" className="bg-white border border-dashed border-stone-300 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">Honourable mention &mdash; Control + Spin, Import Only</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">NOX ML10 Pro Cup Rough Surface</h3>
                  <span className="bg-stone-200 text-stone-600 px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap">{ML10.price} at NOX</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Control players who want spin on top of placement, and are willing to import</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Round</Tag><Tag>360&ndash;375g</Tag><Tag>HR3 EVA</Tag><Tag>FG 3K Rough</Tag><Tag>Carbon Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={5} /><Bar label="Control" score={9} /><Bar label="Comfort" score={8} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">
                  The ML10 matches the Optix&apos;s 9/10 control score while adding two things the Wilson can&apos;t: a gritty sand-textured face that grabs the ball for topspin, and a carbon frame that keeps the head steady when you&apos;re blocking hard drives. The balance point sits low, which makes it one of the quickest rackets through the hands at the net. It would rank second on this page on scores alone. It is not a pick because no US store sells it: Amazon has dropped it, and NOX sells the 2027 edition on its own store, shipped from Spain with shipping and import duties added at checkout. Our scores are for the earlier edition we tested. If you are set on a rough-surface round racket and will import, read the review first; if not, the NOX AT10 Genius 18K above is the spin-and-control racket that is easy to buy.
                </p>
                <Link href={ML10.reviewHref} className={OUTLINE}>Read our ML10 review &rarr;</Link>
              </div>
            </section>
          </div>
        </div>

        {/* Stone-50 Section: FAQ */}
        <div className="bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-5">Frequently Asked Questions</h2>
              <div className="space-y-4">
                <div className="bg-stone-50 border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">What is the best control padel racket in 2026?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">The <a href="#wilson-optix-v1" className="text-padel-green hover:underline">Wilson Optix V1</a> at $109.00. It scores 9/10 for control and 10/10 for comfort in our review, the only perfect comfort score we have given, and 7.7/10 overall, the highest rating of any racket on this site. Its all-fiberglass face and frame hold the ball a fraction longer for placement and soak up vibration before it reaches the elbow. If you want the same control with more finishing power, the <a href="#nox-at10-18k" className="text-padel-green hover:underline">NOX AT10 Genius 18K</a> ($259.99) scores 8/10 for control with 7/10 power; if you want to spend less than $100, the <a href="#head-extreme-evo" className="text-padel-green hover:underline">HEAD Extreme Evo</a> ($99.95) scores 8/10 control and 9/10 comfort.</p>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">What makes a padel racket a control racket?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">Three things working together: a round or round-leaning shape that centers and enlarges the sweet spot, a balance point low toward the handle so the head moves quickly and predictably, and a softer core or face that holds the ball a fraction longer for placement. The trade-off is pace &mdash; the racket returns less free energy, so you place shots rather than overpower with them.</p>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">Are control rackets better for tennis elbow?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">Generally yes, though no racket is a medical fix. Head-light balance means less torque on the forearm with every swing, and softer cores and fiberglass faces absorb vibration instead of passing it to the elbow. If arm pain is a factor, prioritize the comfort score, keep the weight moderate, and see a physio if symptoms persist &mdash; equipment helps, it doesn&apos;t cure. Our <Link href="/blog/best-padel-rackets-tennis-elbow" className="text-padel-green hover:underline">tennis elbow guide</Link> ranks the softest frames by comfort first.</p>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">Do control rackets have less power?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">Yes, and that&apos;s by design. With the mass sitting low and the core tuned soft, the racket gives back less free pace &mdash; you supply it with your swing. For defensive and all-court players that&apos;s a feature: the ball goes where you aim it at the speed you choose, instead of flying long off a trampoline-stiff face.</p>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">Should beginners buy a control racket?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">Yes &mdash; a round control racket is the standard recommendation for anyone in their first year or two of padel. The big centered sweet spot forgives off-center contact while your technique develops, and the softer build is kinder to an arm that isn&apos;t used to the sport yet. Three rackets on this list &mdash; the Babolat Contact, the HEAD Extreme Evo and the Wilson Optix V1 &mdash; come straight from our <Link href="/blog/best-padel-rackets-beginners" className="text-padel-green hover:underline">beginner rackets guide</Link> for exactly that reason.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </article>

      {/* Dark Keep Reading Section */}
      <div className="grain bg-court">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="text-lg font-bold text-white mb-4">Keep Reading</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/blog/best-padel-rackets-tennis-elbow" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Padel Rackets for Tennis Elbow</h3>
              <p className="text-sm text-stone-400 mt-1">The softest frames we rate, ranked by comfort first &rarr;</p>
            </Link>
            <Link href="/blog/best-budget-padel-rackets" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Budget Padel Rackets (2026)</h3>
              <p className="text-sm text-stone-400 mt-1">6 picks under $170, ranked by value &rarr;</p>
            </Link>
            <Link href="/blog/padel-racket-shapes-explained" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Racket Shapes Explained</h3>
              <p className="text-sm text-stone-400 mt-1">Round vs teardrop vs diamond &mdash; what shape does to your game &rarr;</p>
            </Link>
            <Link href="/blog/best-padel-rackets-power" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Power Rackets</h3>
              <p className="text-sm text-stone-400 mt-1">The other side of the spectrum &mdash; top picks for smash-first players &rarr;</p>
            </Link>
            <Link href="/blog/best-padel-rackets-beginners" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Beginner Rackets (2026)</h3>
              <p className="text-sm text-stone-400 mt-1">Just starting out? 5 rackets from $90&ndash;$150 &rarr;</p>
            </Link>
            <Link href="/blog/best-padel-rackets-intermediate" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Intermediate Rackets (2026)</h3>
              <p className="text-sm text-stone-400 mt-1">6 upgrade picks from $149&ndash;$260, every one sold by a US store &rarr;</p>
            </Link>
            <Link href="/blog/best-padel-rackets-spin" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Padel Rackets for Spin (2026)</h3>
              <p className="text-sm text-stone-400 mt-1">Eight textured faces, ranked by surface and level &rarr;</p>
            </Link>
            <Link href="/search" className="block border border-stone-700 rounded-lg p-4 hover:border-padel-green/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-stone-500">DIRECTORY</span>
              <h3 className="font-semibold text-white mt-1">Find a Court Near You</h3>
              <p className="text-sm text-stone-400 mt-1">Search 320+ padel clubs across the US &rarr;</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
