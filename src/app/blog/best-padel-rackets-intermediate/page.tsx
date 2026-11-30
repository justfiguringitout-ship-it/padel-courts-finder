import { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { TrackedLink } from '@/components/TrackedLink';
import { GEAR_DISCLOSURE, NOX_ML10_PRO_CUP_ROUGH as ML10, NOX_ML10_OFFER } from '@/lib/retailer-links';
import { RacketCompare } from '@/components/gear/gear-compare';
import { RacketPlate } from '@/components/gear/racket-plate';
import type { GearRacket } from '@/components/gear/types';
import { StickyPickBar } from '@/components/sticky-pick-bar';
import { HeroVideo } from '@/components/hero-video';

const TITLE = 'Best Padel Rackets for Intermediate Players (2026) — 6 Upgrades Ranked';
const DESCRIPTION = 'The 6 best padel rackets for intermediate players in 2026, $149 to $260, ranked with the scores from our reviews and the player each one suits.';
const URL = 'https://www.padelcourtsfinder.com/blog/best-padel-rackets-intermediate';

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
  neuron: 'https://www.amazon.com/dp/B0DHZL5ZFF?tag=padel02-20',
  nox18k: 'https://www.amazon.com/dp/B0DHT1DVW1?tag=padel02-20',
  blade: 'https://www.amazon.com/dp/B09TSWCFHD?tag=padel02-20',
  adipower: 'https://www.amazon.com/dp/B0CNWGJP2N?tag=padel02-20',
  attack: 'https://www.amazon.com/dp/B0DHSVNSRK?tag=padel02-20',
  metalboneHrd: 'https://www.amazon.com/dp/B0CNWHR78K?tag=padel02-20',
};

/** Presentation data for the compare view and racket drawings. Every value is
 *  copied from this page's own cards, which copy it from each racket's review. */
const RACKETS: GearRacket[] = [
  { id: "bullpadel-neuron", rank: 1, name: "Bullpadel Neuron 2025 (Chingotto)", productName: "Bullpadel Neuron", price: "$236.00", href: AMZ.neuron, brand: "bullpadel", shape: "hybrid", shapeLabel: "Hybrid (Teardrop-Round)", weight: "370g", core: "EVA", face: "Xtend Carbon 3K", bestFor: "Most intermediates: forgiving shape, carbon face, grows with you", level: "Intermediate to advanced", score: "7.3/10" },
  { id: "nox-at10-genius-18k", rank: 2, name: "NOX AT10 Genius 18K", productName: "NOX AT10 Genius 18K", price: "$259.99", href: AMZ.nox18k, brand: "nox", shape: "teardrop", shapeLabel: "Teardrop", weight: "360–375g", balance: "Adjustable", core: "MLD Black EVA", face: "18K Aluminized Carbon", bestFor: "Upper-intermediates who want one racket for every shot", level: "Upper-intermediate", score: "7.3/10" },
  { id: "wilson-blade-elite", rank: 3, name: "Wilson Blade Elite V2", productName: "Wilson Blade Elite V2", price: "$208.58", href: AMZ.blade, brand: "wilson", shape: "teardrop", shapeLabel: "Teardrop", weight: "360g", core: "Soft EVA", face: "Carbon/FG Hybrid Textured", bestFor: "All-court players who want balance", level: "Intermediate", score: "7.0/10" },
  { id: "adidas-adipower", rank: 4, name: "Adidas Adipower (CTRL Multiweight 3.3)", productName: "Adidas Adipower", price: "$149.00", href: AMZ.adipower, brand: "adidas", shape: "round", shapeLabel: "Round", weight: "360–365g (Adjustable)", balance: "Adjustable", core: "EVA Soft Performance", face: "FG 3K", bestFor: "Lower-intermediates upgrading on a budget", level: "Beginner to intermediate", score: "7.0/10" },
  { id: "nox-at10-attack", rank: 5, name: "NOX AT10 Genius Attack 12K", productName: "NOX AT10 Genius Attack", price: "$229.99", href: AMZ.attack, brand: "nox", shape: "diamond", shapeLabel: "Diamond", weight: "360–370g", balance: "Head-heavy", core: "MLD Black EVA", face: "12K Carbon Luxury", bestFor: "Aggressive players with clean technique", level: "Upper-intermediate", score: "6.7/10" },
  { id: "adidas-metalbone-hrd", rank: 6, name: "Adidas Metalbone HRD+ 3.3", productName: "Adidas Metalbone HRD+", price: "$259.99", href: AMZ.metalboneHrd, brand: "adidas", shape: "diamond", shapeLabel: "Diamond", weight: "345–360g", balance: "High", core: "High Memory EVA (Hard)", face: "Carbon Aluminized 2:1", bestFor: "Left-side attackers who want firepower", level: "Upper-intermediate", score: "6.3/10" },
  { id: "nox-ml10-pro-cup", rank: 7, name: "NOX ML10 Pro Cup Rough Surface", productName: ML10.productName, price: ML10.price, reviewHref: ML10.reviewHref, brand: "nox", shape: "round", shapeLabel: "Round", weight: "360–375g", balance: "Low", core: "HR3 EVA", face: "FG 3K Rough", bestFor: "Spin and control, if you are willing to import it", level: "Intermediate", score: "7.3/10" },
];

const articleData = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": TITLE,
  "description": DESCRIPTION,
  "image": "https://www.padelcourtsfinder.com/og/default.png",
  "datePublished": "2026-03-24T00:00:00Z",
  "dateModified": "2026-11-30T00:00:00Z",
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
      "name": "What is the best padel racket for intermediate players in 2026?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Bullpadel Neuron 2025 at $236.00. It scores 7.3/10 in our review, the joint highest of any racket on this page, with 8/10 for control and 7/10 for both power and comfort. Its hybrid shape keeps the sweet spot of a round racket while the Xtend Carbon 3K face and carbon frame add the pace a fiberglass beginner racket cannot, so it is the one pick here that suits most intermediates and still fits an advanced game later. The NOX AT10 Genius 18K ($259.99) matches its score and is the pick for upper-intermediates who want adjustable weight and spin on every shot."
      }
    },
    {
      "@type": "Question",
      "name": "What is the best padel racket for intermediate players under $200?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Adidas Adipower at $149.00, in the CTRL Multiweight 3.3 edition. It is a round racket with a fiberglass face and a carbon frame that scores 7.0/10 in our ratings, and its removable weight inserts let you start lighter and add mass as your technique develops, so it is the only pick here you will not outgrow in a season. Every other racket on this page costs $208 or more; the Wilson Blade Elite V2 at $208.58 is the cheapest teardrop."
      }
    },
    {
      "@type": "Question",
      "name": "How do I know I'm ready to upgrade from a beginner racket?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The usual signs: you've been playing consistently for 6+ months, you're hitting the sweet spot reliably, and your racket feels like it's capping your power or spin. A racket that feels \"dead\" is another signal — EVA cores degrade after 12-18 months of regular play. If two or more of those apply, you're ready."
      }
    },
    {
      "@type": "Question",
      "name": "Can an intermediate player use a pro racket like the NOX AT10 Genius 18K?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, if you are an upper-intermediate with consistent contact. The AT10 Genius 18K is the most forgiving pro racket we have rated: 8/10 for control and 7/10 for comfort, where the other pro frames in our advanced guide score 4/10 or 5/10 for comfort. Its teardrop shape and adjustable Weight Balance system let you set it up softer while you grow into it. A hard diamond like the Adidas Metalbone HRD+ 3.3 is a different case: 5/10 control and 5/10 comfort punish mishits, so it only makes sense if you already finish points overhead on purpose."
      }
    },
    {
      "@type": "Question",
      "name": "What does 12K or 18K carbon actually mean?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The number is how many thousand carbon filaments are bundled into each strand of the weave — 3K is 3,000, 12K is 12,000. Higher counts generally give a stiffer, more responsive face with more power on clean contact, while lower counts flex more and feel softer. It's one factor among several, though — core density and shape change the feel just as much."
      }
    },
    {
      "@type": "Question",
      "name": "Is a teardrop shape harder to play than a round racket?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A little. The sweet spot sits higher and is slightly smaller than on a round racket, so it rewards consistent contact — but for anyone with 6+ months of play, the adjustment usually takes a few sessions, not months. Hybrid shapes like the Bullpadel Neuron split the difference if you want a gentler transition."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I try these rackets before buying?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Many clubs keep demo rackets you can borrow for a session — ask the pro shop at your local club which brands they carry. Use our court finder to locate clubs near you, and call ahead to check demo availability before you commit $150+."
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
    product(1, "Bullpadel Neuron 2025 (Chingotto)", "Best for: Most intermediates, a forgiving hybrid shape with a carbon face", "236.00", AMZ.neuron, 7.3),
    product(2, "NOX AT10 Genius 18K", "Best for: Upper-intermediates who want one racket for every shot", "259.99", AMZ.nox18k, 7.3),
    product(3, "Wilson Blade Elite V2", "Best for: All-court players who want balance", "208.58", AMZ.blade, 7.0),
    product(4, "Adidas Adipower", "Best for: Lower-intermediates upgrading on a budget", "149.00", AMZ.adipower, 7.0),
    product(5, "NOX AT10 Genius Attack 12K", "Best for: Aggressive players with clean technique", "229.99", AMZ.attack, 6.7),
    product(6, "Adidas Metalbone HRD+ 3.3", "Best for: Left-side attackers who want firepower", "259.99", AMZ.metalboneHrd, 6.3),
    {
      "@type": "ListItem",
      "position": 7,
      "item": {
        "@type": "Product",
        "image": "https://www.padelcourtsfinder.com/og/default.png",
        "name": "NOX ML10 Pro Cup Rough Surface",
        "description": "Best for: Spin and control, if you are willing to import it",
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

export default function IntermediateRacketsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <StickyPickBar label="Best overall" productName="Bullpadel Neuron 2025" price="$236.00" href={AMZ.neuron} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListData) }} />

      {/* Accent Stripe */}
      <div className="h-1 bg-padel-green" />

      {/* Dark Hero */}
      <header className="grain bg-court relative overflow-hidden">
        <HeroVideo />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="mb-5">
            <Link href="/blog" className="text-stone-400 hover:text-turf text-sm">&larr; Back to Blog</Link>
          </div>
          <span className="inline-block bg-padel-green text-white text-xs font-semibold px-2.5 py-0.5 rounded-full mb-4">Equipment</span>
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Best Padel Rackets for Intermediate Players (2026)</h1>
          <p className="text-lg text-stone-400 mt-3">Six upgrade picks from $149 to $260, ranked by the scores from our reviews, for when your beginner racket stops keeping up</p>
          <p className="text-stone-500 text-sm mt-1">Every pick is sold by a US store today, with one honourable mention you would have to import</p>
          <div className="text-sm text-stone-500 mt-4 flex items-center gap-3">
            <span>Updated November 30, 2026 &middot; 12 min read</span>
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

            <div className="prose prose-lg prose-stone max-w-none mb-0">
              <p className="text-stone-600 leading-[1.75]">You&apos;ve been playing for six months or more. Your contact is consistent, you&apos;re reading the game better, and the fiberglass racket you learned on is starting to cap your power and spin. That is the point where an intermediate racket earns its price: a <strong className="text-foreground">carbon or hybrid face</strong> for ball speed, a <strong className="text-foreground">teardrop, hybrid or round shape</strong> depending on how clean your contact is, a <strong className="text-foreground">medium EVA core</strong>, and a weight of <strong className="text-foreground">360&ndash;375g</strong>. Budget $150 for a round racket that grows with you, $210&ndash;$260 for a carbon-faced teardrop or hybrid.</p>
              <p className="text-stone-600 leading-[1.75]">This page ranks the six intermediate rackets we have rated that you can buy from a US store today, by the overall score each one already holds in its review, with a tie broken by how forgiving the racket is. Every price, weight and score below is copied from that review; nothing has been re-tested for this page. One racket we still rate highly, the NOX ML10 Pro Cup, is no longer sold by any US store, so it sits at the end as an honourable mention rather than a pick. Ready to test a new racket? <Link href="/search" className="text-padel-green hover:underline">Find a court near you</Link>.</p>
            </div>

            {/* Quick Picks Box */}
            <div className="border-l-4 border-amber-500 bg-amber-50/80 rounded-r-lg p-5 sm:p-6 mt-8">
              <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="text-amber-500">&#9889;</span> Quick Picks
              </h3>
              <div className="space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-sm font-semibold text-stone-700">Best Overall:</span>
                  <span className="text-sm"><TrackedLink href={AMZ.neuron} type="affiliate" productName="Bullpadel Neuron" target="_blank" rel="noopener noreferrer" className="text-padel-green hover:underline font-medium">Bullpadel Neuron 2025</TrackedLink> <span className="text-stone-500">&mdash; 7.3/10, $236.00</span></span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-sm font-semibold text-stone-700">Best Value Upgrade:</span>
                  <span className="text-sm"><TrackedLink href={AMZ.adipower} type="affiliate" productName="Adidas Adipower" target="_blank" rel="noopener noreferrer" className="text-padel-green hover:underline font-medium">Adidas Adipower</TrackedLink> <span className="text-stone-500">&mdash; 7.0/10, $149.00</span></span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-sm font-semibold text-stone-700">Best for Upper-Intermediates:</span>
                  <span className="text-sm"><TrackedLink href={AMZ.nox18k} type="affiliate" productName="NOX AT10 Genius 18K" target="_blank" rel="noopener noreferrer" className="text-padel-green hover:underline font-medium">NOX AT10 Genius 18K</TrackedLink> <span className="text-stone-500">&mdash; 7.3/10, $259.99</span></span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-sm font-semibold text-stone-700">Best All-Around Teardrop:</span>
                  <span className="text-sm"><TrackedLink href={AMZ.blade} type="affiliate" productName="Wilson Blade Elite V2" target="_blank" rel="noopener noreferrer" className="text-padel-green hover:underline font-medium">Wilson Blade Elite V2</TrackedLink> <span className="text-stone-500">&mdash; 7.0/10, $208.58</span></span>
                </div>
              </div>
              <a href="#top-intermediate-rackets" className="text-sm text-stone-500 hover:text-padel-green mt-3 inline-block">Jump to full reviews &darr;</a>
            </div>
          </div>
        </div>

        {/* Stone-50 Section: Compare + How we picked + Who it suits + When to upgrade + Cards */}
        <div className="bg-stone-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-5">Intermediate Padel Rackets Compared</h2>
              <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="w-full text-sm border border-stone-200 rounded-lg bg-white">
                  <thead>
                    <tr className="border-b border-stone-200 text-left">
                      <th className="px-3 py-2.5 font-semibold text-foreground">Racket</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground">Shape</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground">Weight</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground">Face</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground whitespace-nowrap">Score</th>
                      <th className="px-3 py-2.5 font-semibold text-foreground whitespace-nowrap">Price</th>
                    </tr>
                  </thead>
                  <tbody className="text-stone-600">
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground">Bullpadel Neuron 2025</td>
                      <td className="px-3 py-2.5">Hybrid</td>
                      <td className="px-3 py-2.5">370g</td>
                      <td className="px-3 py-2.5">Xtend Carbon 3K</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.3/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$236.00</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground">NOX AT10 Genius 18K</td>
                      <td className="px-3 py-2.5">Teardrop</td>
                      <td className="px-3 py-2.5">360&ndash;375g</td>
                      <td className="px-3 py-2.5">18K Aluminized Carbon</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.3/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$259.99</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground">Wilson Blade Elite V2</td>
                      <td className="px-3 py-2.5">Teardrop</td>
                      <td className="px-3 py-2.5">360g</td>
                      <td className="px-3 py-2.5">Carbon/FG Hybrid</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.0/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$208.58</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground">Adidas Adipower</td>
                      <td className="px-3 py-2.5">Round</td>
                      <td className="px-3 py-2.5">360&ndash;365g (adjustable)</td>
                      <td className="px-3 py-2.5">FG 3K</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.0/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$149.00</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground">NOX AT10 Genius Attack 12K</td>
                      <td className="px-3 py-2.5">Diamond</td>
                      <td className="px-3 py-2.5">360&ndash;370g</td>
                      <td className="px-3 py-2.5">12K Carbon Luxury</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">6.7/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$229.99</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="px-3 py-2.5 font-medium text-foreground">Adidas Metalbone HRD+ 3.3</td>
                      <td className="px-3 py-2.5">Diamond</td>
                      <td className="px-3 py-2.5">345&ndash;360g</td>
                      <td className="px-3 py-2.5">Carbon Aluminized 2:1</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">6.3/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">$259.99</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-medium text-foreground">NOX ML10 Pro Cup Rough <span className="text-stone-400 font-normal">(import only)</span></td>
                      <td className="px-3 py-2.5">Round</td>
                      <td className="px-3 py-2.5">360&ndash;375g</td>
                      <td className="px-3 py-2.5">FG 3K Rough</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">7.3/10</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{ML10.price} at NOX</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone-500 mt-3">Scores are the overall ratings from each racket&apos;s review on this site. Prices are the Amazon prices in those reviews, last checked in October and November 2026, and can change; the NOX ML10 price is NOX&apos;s own store in euros.</p>
              <p className="text-sm text-stone-500 mt-6 mb-5">Each racket is drawn as a simple outline of its shape, not to scale, so the shapes are easy to compare. The green glow shows where our shapes guide places the sweet spot. Tap a racket to jump to its review.</p>
              <RacketCompare rackets={RACKETS} uidPrefix="int" caption="Intermediate padel rackets compared" />
            </section>

            {/* How we picked */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-5">How we picked the best padel racket for intermediate players</h2>
              <div className="prose prose-lg prose-stone max-w-none">
                <p className="text-stone-600 leading-[1.75]">The order on this page is the <strong className="text-foreground">overall score</strong> each racket holds in its review, which averages our power, control and comfort ratings. Where two rackets tie, the more forgiving one ranks higher, because an intermediate still mishits often enough for that to matter: that is why the hybrid-shaped Bullpadel Neuron sits above the NOX AT10 Genius 18K at the same 7.3/10, and the round Adidas Adipower is level with the Wilson Blade Elite V2 at 7.0/10 despite costing $60 less.</p>
                <p className="text-stone-600 leading-[1.75]">Four things decide whether a racket belongs here at all. <strong className="text-foreground">Weight and balance</strong>: 345&ndash;375g, heavy enough to add power on smashes but still quick at the net, and we say where a head-heavy balance demands cleaner technique. <strong className="text-foreground">Shape</strong>: round for forgiveness, teardrop and hybrid for balance, diamond for power, and the right one depends on how consistent your contact already is. <strong className="text-foreground">Face and core</strong>: fiberglass faces are softer and more forgiving, carbon (3K up to 18K) returns energy faster and bites the ball for topspin. <strong className="text-foreground">You can buy it</strong>: every pick is on sale from a US store on the date in the table above. The one racket we would otherwise rank near the top, the NOX ML10 Pro Cup, failed that last test and is an honourable mention instead.</p>
                <p className="text-stone-600 leading-[1.75]">New to the sport? Start with our <Link href="/blog/best-padel-rackets-beginners" className="text-padel-green hover:underline">best padel rackets for beginners</Link> guide, then come back when your beginner racket starts holding you back. Already finishing points overhead on purpose? You may have outgrown this list: see our <Link href="/blog/best-padel-rackets-advanced" className="text-padel-green hover:underline">best padel rackets for advanced players</Link>.</p>
              </div>
            </section>

            {/* Which racket for which player */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-5">Which intermediate racket is right for you</h2>
              <div className="space-y-3">
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">You still frame a few balls a set.</strong> Stay round and forgiving. The <a href="#adidas-adipower" className="text-padel-green hover:underline">Adidas Adipower</a> ($149.00) scores 8/10 for comfort and lets you add weight later; it is the cheapest racket here by $60 and the one we point lower-intermediates to first.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">You want one racket for the next three seasons.</strong> The <a href="#bullpadel-neuron" className="text-padel-green hover:underline">Bullpadel Neuron 2025</a> ($236.00) is a carbon-faced hybrid that is accessible now and still an advanced racket when you get there. That is why it is the first pick.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">You want spin and control on every shot, not only the smash.</strong> The <a href="#nox-at10-genius-18k" className="text-padel-green hover:underline">NOX AT10 Genius 18K</a> ($259.99) is the most forgiving pro racket we have rated, with 8/10 control and a weight you can adjust. It is the pick for upper-intermediates.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">You play the left side and finish points overhead.</strong> A diamond: the <a href="#nox-at10-attack" className="text-padel-green hover:underline">NOX AT10 Genius Attack 12K</a> ($229.99) if you want 8/10 power with some comfort left, the <a href="#adidas-metalbone-hrd" className="text-padel-green hover:underline">Adidas Metalbone HRD+ 3.3</a> ($259.99) if you want 9/10 power and accept 5/10 for control and comfort.</p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-5">When to Upgrade</h2>
              <div className="space-y-3">
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">Your sweet spot feels too small.</strong> If you&apos;re consistently hitting the center and the round shape feels limiting, you&apos;re ready for a teardrop, hybrid or diamond.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">You want more power on smashes.</strong> Fiberglass faces have a power ceiling. Carbon surfaces return energy faster and reward clean contact with more ball speed.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="text-stone-600 text-sm leading-relaxed"><strong className="text-foreground">Your racket feels &quot;dead.&quot;</strong> EVA cores degrade over time. If you&apos;re playing two or three times a week, expect to replace a racket after 12&ndash;18 months. If everything feels flat and unresponsive, the foam has lost its memory and it is time for a fresh one.</p>
                </div>
              </div>
            </section>

            <section className="mb-4">
              <h2 id="top-intermediate-rackets" className="text-2xl font-bold text-foreground mb-5">The 6 Best Padel Rackets for Intermediate Players in 2026</h2>

              {/* 1. Bullpadel Neuron 2025 */}
              <div id="bullpadel-neuron" className="relative bg-white border-2 border-padel-green rounded-xl p-6 md:p-8 mb-8 shadow-sm">
                <div className="absolute -top-3 -left-2 bg-padel-green text-white text-xs font-bold px-3 py-1.5 rounded-md -rotate-3 shadow-md z-10">#1 PICK</div>
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mt-2 mb-1">#1 &mdash; Best Padel Racket for Intermediate Players Overall</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">Bullpadel Neuron 2025 (Chingotto)</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$236.00</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Most intermediates, a forgiving hybrid shape with a carbon face that still fits an advanced game later</p>
                <RacketPlate racket={RACKETS[0]} uidPrefix="int" />
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Hybrid (Teardrop-Round)</Tag><Tag>370g</Tag><Tag>EVA</Tag><Tag>Xtend Carbon 3K</Tag><Tag>100% CarbonTube Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={7} /><Bar label="Control" score={8} /><Bar label="Comfort" score={7} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">Fede Chingotto&apos;s signature racket is the first pick because it scores 7.3/10, the joint highest on this page, and does it with the most forgiving shape of the carbon-faced rackets here. The hybrid head sits between round and teardrop: the sweet spot stays large and central the way a round racket&apos;s does, while the balance point sits high enough to give a teardrop&apos;s angle on the smash. The Xtend Carbon 3K face and 100% CarbonTube frame are advanced-racket construction, so this is a frame you grow into rather than out of, and Bullpadel&apos;s Vibradrive system takes enough sting out of impact to keep comfort at 7/10 through a long session. It is stiffer than the fiberglass racket you are replacing and it carries pro-model pricing, which is the only argument against it. It is also a pick in our <Link href="/blog/best-padel-rackets-advanced" className="text-padel-green hover:underline">advanced guide</Link>. Read our full <Link href="/blog/bullpadel-neuron-review" className="text-padel-green hover:underline">Bullpadel Neuron review</Link>.</p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> 8/10 control, 7/10 power and comfort; hybrid shape keeps the sweet spot big; a racket you will not outgrow</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Stiffer than fiberglass, and $236.00 is pro-model money</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.neuron} type="affiliate" productName="Bullpadel Neuron" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/bullpadel-neuron-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* 2. NOX AT10 Genius 18K */}
              <div id="nox-at10-genius-18k" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#2 &mdash; Best for Upper-Intermediates</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">NOX AT10 Genius 18K</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$259.99</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Upper-intermediates who want one racket for every shot, with weight they can adjust</p>
                <RacketPlate racket={RACKETS[1]} uidPrefix="int" />
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Teardrop</Tag><Tag>360&ndash;375g</Tag><Tag>MLD Black EVA</Tag><Tag>18K Aluminized Carbon</Tag><Tag>Dual Spin surface</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={7} /><Bar label="Control" score={8} /><Bar label="Comfort" score={7} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">Agust&iacute;n Tapia&apos;s flagship is a pro racket, and it is on an intermediate page because it is the most forgiving pro racket we have rated: 8/10 for control, the highest of any pro-tier frame on this site, and 7/10 for comfort where the hard diamonds in our advanced guide score 4/10. The teardrop keeps the sweet spot in reach on defensive slices as well as overheads, the Dual Spin surface grips a cut bandeja and still lets a flat drive come off clean, and the 18K aluminized carbon face holds its stiffness as the court warms up. The adjustable Weight Balance system is what makes it an upgrade you can grow into: set the mass toward the handle for quicker hands now, move it toward the head for heavier smashes when your technique is there. It ties the Neuron on score and ranks second only because it costs $24 more and expects a little more from your contact. It is the first pick in our <Link href="/blog/best-padel-rackets-spin" className="text-padel-green hover:underline">spin guide</Link> and a pick in our <Link href="/blog/best-padel-rackets-control" className="text-padel-green hover:underline">control guide</Link> and our <Link href="/blog/best-nox-padel-rackets" className="text-padel-green hover:underline">NOX guide</Link>. Read our full <Link href="/blog/nox-at10-genius-18k-review" className="text-padel-green hover:underline">NOX AT10 Genius 18K review</Link>.</p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> Highest control score of any pro racket we rate, adjustable weight, spin on every shot</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> $259.99 is the top of the intermediate budget, and it rewards solid technique before it gives anything back</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.nox18k} type="affiliate" productName="NOX AT10 Genius 18K" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/nox-at10-genius-18k-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* 3. Wilson Blade Elite V2 */}
              <div id="wilson-blade-elite" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#3 &mdash; Best All-Around Teardrop</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">Wilson Blade Elite V2</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$208.58</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: All-court players who want balance</p>
                <RacketPlate racket={RACKETS[2]} uidPrefix="int" />
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Teardrop</Tag><Tag>360g</Tag><Tag>Soft EVA</Tag><Tag>Carbon/FG Hybrid Textured</Tag><Tag>Carbon Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={7} /><Bar label="Control" score={7} /><Bar label="Comfort" score={7} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">The Blade Elite V2 scores an even 7/10 for power, control and comfort, and that balance is the whole case for it. Wilson&apos;s carbon and fiberglass hybrid face gives you more ball speed than pure fiberglass while keeping some of its comfort, the textured finish and Sharp Hole Technology drilling add bite for spin, and the Soft EVA core stays forgiving enough for an intermediate who still mishits now and then. It is a 2022 model, which is why it is the cheapest teardrop here, and the buying note matters: the only Amazon listing we found, at $208.58, ships from Amazon Japan as an import, so check the delivery estimate before you order. It is the intermediate pick in our <Link href="/blog/best-wilson-padel-rackets" className="text-padel-green hover:underline">Wilson guide</Link> and our <Link href="/blog/best-padel-rackets-spin" className="text-padel-green hover:underline">spin guide</Link>. Read our full <Link href="/blog/wilson-blade-elite-v2-review" className="text-padel-green hover:underline">Wilson Blade Elite V2 review</Link>.</p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> 7/7/7 balance, proven Wilson build, the cheapest carbon-faced teardrop on this page</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> 2022 model; the one Amazon listing we found ships from Japan</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.blade} type="affiliate" productName="Wilson Blade Elite V2" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/wilson-blade-elite-v2-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* 4. Adidas Adipower */}
              <div id="adidas-adipower" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#4 &mdash; Best Value Upgrade</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">Adidas Adipower (CTRL Multiweight 3.3)</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$149.00</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Lower-intermediates upgrading on a budget, who want a racket they can re-weight as they improve</p>
                <RacketPlate racket={RACKETS[3]} uidPrefix="int" />
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Round</Tag><Tag>360&ndash;365g (adjustable)</Tag><Tag>EVA Soft Performance</Tag><Tag>FG 3K</Tag><Tag>Carbon Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={6} /><Bar label="Control" score={7} /><Bar label="Comfort" score={8} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">The Adipower is the round racket we recommend to anyone who has outgrown a $90 beginner frame but is not ready to spend $230. It keeps the forgiving things, a round shape, an EVA Soft Performance core and a 3K fiberglass face that scores 8/10 for comfort, and adds the two that make it an upgrade: a carbon frame for stability, and Adidas&apos;s Multiweight system, removable inserts that let you play it lighter now and add mass for power as your technique develops. Spin Blade and Smart Holes Curve add some bite. Power is 6/10, the lowest here, so this is a precision and consistency upgrade rather than a pace one; if you already drive the ball hard, start at the Neuron. One buying note: the Amazon listing has several variants, and the $149.00 price is for the CTRL Multiweight 3.3, so check the variant before you check out. It is a pick in our <Link href="/blog/best-lightweight-padel-rackets" className="text-padel-green hover:underline">lightweight guide</Link>, our <Link href="/blog/best-budget-padel-rackets" className="text-padel-green hover:underline">budget guide</Link> and our <Link href="/blog/best-padel-rackets-women" className="text-padel-green hover:underline">women&apos;s guide</Link>.</p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> $149.00, 8/10 comfort, carbon frame, and weight inserts so it grows with you</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> 6/10 power is the lowest on this page; check the Amazon variant</p>
                </div>
                <TrackedLink href={AMZ.adipower} type="affiliate" productName="Adidas Adipower" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
              </div>

              {/* 5. NOX AT10 Genius Attack 12K */}
              <div id="nox-at10-attack" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#5 &mdash; Best for Attackers</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">NOX AT10 Genius Attack 12K</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$229.99</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Aggressive players with clean technique</p>
                <RacketPlate racket={RACKETS[4]} uidPrefix="int" />
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Diamond</Tag><Tag>360&ndash;370g</Tag><Tag>MLD Black EVA</Tag><Tag>12K Carbon Luxury</Tag><Tag>SPIN 3D texture</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={8} /><Bar label="Control" score={6} /><Bar label="Comfort" score={6} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">This is Tapia&apos;s attack model, a diamond with a 12K carbon face that is a lot of racket for $229.99. The SPIN 3D texture loads topspin onto bandejas and viboras, and the MLD Black EVA core balances the 8/10 power with enough comfort for a long match, which the harder diamond below cannot claim. The Pulse System in the handle dampens vibration. The warning is the shape: a head-heavy diamond rewards clean contact and racket-head speed and punishes the rest, which is why control and comfort sit at 6/10 and it ranks below the two 7.3 rackets. If your technique is clean and your game runs through the smash, this is the most rewarding racket here under $250. If you still mishit, stay with the Neuron or the Blade Elite. It is a pick in our <Link href="/blog/best-padel-rackets-spin" className="text-padel-green hover:underline">spin guide</Link> and our <Link href="/blog/best-diamond-padel-rackets" className="text-padel-green hover:underline">diamond guide</Link>. Read our full <Link href="/blog/nox-at10-genius-attack-review" className="text-padel-green hover:underline">NOX AT10 Genius Attack review</Link>.</p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> 12K carbon face and 8/10 power at $229.99; SPIN 3D texture</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Diamond shape and head-heavy balance are demanding; not for lower-intermediates</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.attack} type="affiliate" productName="NOX AT10 Genius Attack" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/nox-at10-genius-attack-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* 6. Adidas Metalbone HRD+ 3.3 */}
              <div id="adidas-metalbone-hrd" className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">#6 &mdash; Most Power Under $300</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">Adidas Metalbone HRD+ 3.3</h3>
                  <span className="bg-stone-900 text-white px-3 py-1.5 rounded-lg text-lg font-bold whitespace-nowrap">$259.99</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Left-side attackers who want firepower</p>
                <RacketPlate racket={RACKETS[5]} uidPrefix="int" />
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Diamond</Tag><Tag>345&ndash;360g</Tag><Tag>High Memory EVA (Hard)</Tag><Tag>Carbon Aluminized 2:1</Tag><Tag>Carbon Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={9} /><Bar label="Control" score={5} /><Bar label="Comfort" score={5} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">Ale Gal&aacute;n&apos;s Metalbone HRD+ 3.3 is here for one reason: 9/10 power, the highest on this page, from a Carbon Aluminized 2:1 face, a hard High Memory EVA core and a diamond shape that concentrates the weight in the head. It is the last pick because the trade is real. Control and comfort are both 5/10, the hard core punishes mishits, and the head-heavy balance demands precise technique, so a pure intermediate will frame more balls with it than with anything above. If you are an upper-intermediate who plays the left side and finishes points overhead, it delivers; if you are not sure, you are not there yet. 3M protection tape comes pre-applied. It is a pick in our <Link href="/blog/best-padel-rackets-power" className="text-padel-green hover:underline">power guide</Link>. Read our full <Link href="/blog/adidas-metalbone-hrd-review" className="text-padel-green hover:underline">Adidas Metalbone HRD+ review</Link>.</p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> 9/10 power, one of the most explosive faces under $300, tape pre-applied</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> 5/10 control and comfort; the hard core punishes mishits</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <TrackedLink href={AMZ.metalboneHrd} type="affiliate" productName="Adidas Metalbone HRD+" target="_blank" rel="noopener noreferrer" className={BUTTON}>Check Price on Amazon &rarr;</TrackedLink>
                  <Link href="/blog/adidas-metalbone-hrd-review" className={OUTLINE}>Read our full review</Link>
                </div>
              </div>

              {/* Honourable mention: NOX ML10 Pro Cup */}
              <div id="nox-ml10-pro-cup" className="bg-white border border-dashed border-stone-300 rounded-xl p-6 md:p-8 mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-1">Honourable mention &mdash; the racket we can no longer link</span>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-xl font-bold text-foreground">NOX ML10 Pro Cup Rough Surface</h3>
                  <span className="bg-stone-200 text-stone-600 px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap">{ML10.price} at NOX</span>
                </div>
                <p className="text-sm italic text-stone-500 mb-4">Best for: Spin and control, if you are willing to import it from Spain</p>
                <RacketPlate racket={RACKETS[6]} uidPrefix="int" />
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <Tag>Round</Tag><Tag>360&ndash;375g</Tag><Tag>HR3 EVA</Tag><Tag>FG 3K Rough</Tag><Tag>Carbon Frame</Tag>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5 py-3 px-4 bg-stone-100/50 rounded-lg">
                  <Bar label="Power" score={5} /><Bar label="Control" score={9} /><Bar label="Comfort" score={8} />
                </div>
                <p className="text-stone-600 leading-[1.75] mb-5">This was our first intermediate pick for most of 2026, and on the court nothing has changed: a round shape with a rough sand-finish face that bites the ball for topspin, a low balance point that makes it quick at the net, and 9/10 for control, the joint highest score we have given. What changed is where you can buy it. Amazon no longer sells it and no US store we work with carries it; NOX sells the 2027 edition on its own store for {ML10.price}, shipped from Spain with shipping and import duties added at checkout. Our scores are for the earlier edition we tested. If you are happy to import, it is still the spin-and-control racket on this page. If you want it delivered this week, the Neuron is the closest thing you can buy here. Read our full <Link href={ML10.reviewHref} className="text-padel-green hover:underline">NOX ML10 Pro Cup review</Link>.</p>
                <div className="space-y-2 mb-5">
                  <p className="text-sm text-stone-700"><span className="text-padel-green mr-1.5">&#10003;</span> 9/10 control and 8/10 comfort; rough face for topspin</p>
                  <p className="text-sm text-stone-700"><span className="text-stone-400 mr-1.5">&#10007;</span> Not sold by any US store; 5/10 power from the fiberglass face</p>
                </div>
                <Link href={ML10.reviewHref} className={OUTLINE}>Read our ML10 review &rarr;</Link>
              </div>
            </section>
          </div>
        </div>

        {/* White Section: Quick Comparison */}
        <div className="bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-5">Quick Comparison</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-stone-200">
                      <th className="text-left py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-stone-500">Category</th>
                      <th className="text-left py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-stone-500">Pick</th>
                      <th className="text-left py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-stone-500">Score</th>
                      <th className="text-left py-3 text-xs font-semibold uppercase tracking-wider text-stone-500">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-stone-100">
                      <td className="py-3 pr-4 font-medium text-stone-700">Best Overall</td>
                      <td className="py-3 pr-4"><TrackedLink href={AMZ.neuron} type="affiliate" productName="Bullpadel Neuron" className="text-padel-green hover:underline" target="_blank" rel="noopener noreferrer">Bullpadel Neuron 2025</TrackedLink></td>
                      <td className="py-3 pr-4 text-stone-600">7.3/10</td>
                      <td className="py-3 text-stone-600">$236.00</td>
                    </tr>
                    <tr className="border-b border-stone-100 bg-stone-50/50">
                      <td className="py-3 pr-4 font-medium text-stone-700">Best for Upper-Intermediates</td>
                      <td className="py-3 pr-4"><TrackedLink href={AMZ.nox18k} type="affiliate" productName="NOX AT10 Genius 18K" className="text-padel-green hover:underline" target="_blank" rel="noopener noreferrer">NOX AT10 Genius 18K</TrackedLink></td>
                      <td className="py-3 pr-4 text-stone-600">7.3/10</td>
                      <td className="py-3 text-stone-600">$259.99</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="py-3 pr-4 font-medium text-stone-700">Best All-Around Teardrop</td>
                      <td className="py-3 pr-4"><TrackedLink href={AMZ.blade} type="affiliate" productName="Wilson Blade Elite V2" className="text-padel-green hover:underline" target="_blank" rel="noopener noreferrer">Wilson Blade Elite V2</TrackedLink></td>
                      <td className="py-3 pr-4 text-stone-600">7.0/10</td>
                      <td className="py-3 text-stone-600">$208.58</td>
                    </tr>
                    <tr className="border-b border-stone-100 bg-stone-50/50">
                      <td className="py-3 pr-4 font-medium text-stone-700">Best Value Upgrade</td>
                      <td className="py-3 pr-4"><TrackedLink href={AMZ.adipower} type="affiliate" productName="Adidas Adipower" className="text-padel-green hover:underline" target="_blank" rel="noopener noreferrer">Adidas Adipower</TrackedLink></td>
                      <td className="py-3 pr-4 text-stone-600">7.0/10</td>
                      <td className="py-3 text-stone-600">$149.00</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="py-3 pr-4 font-medium text-stone-700">Best for Attackers</td>
                      <td className="py-3 pr-4"><TrackedLink href={AMZ.attack} type="affiliate" productName="NOX AT10 Genius Attack" className="text-padel-green hover:underline" target="_blank" rel="noopener noreferrer">NOX AT10 Genius Attack 12K</TrackedLink></td>
                      <td className="py-3 pr-4 text-stone-600">6.7/10</td>
                      <td className="py-3 text-stone-600">$229.99</td>
                    </tr>
                    <tr className="border-b border-stone-100 bg-stone-50/50">
                      <td className="py-3 pr-4 font-medium text-stone-700">Most Power Under $300</td>
                      <td className="py-3 pr-4"><TrackedLink href={AMZ.metalboneHrd} type="affiliate" productName="Adidas Metalbone HRD+" className="text-padel-green hover:underline" target="_blank" rel="noopener noreferrer">Adidas Metalbone HRD+ 3.3</TrackedLink></td>
                      <td className="py-3 pr-4 text-stone-600">6.3/10</td>
                      <td className="py-3 text-stone-600">$259.99</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="py-3 pr-4 font-medium text-stone-700">Honourable Mention (import only)</td>
                      <td className="py-3 pr-4"><Link href={ML10.reviewHref} className="text-padel-green hover:underline">NOX ML10 Pro Cup (2027)</Link></td>
                      <td className="py-3 pr-4 text-stone-600">7.3/10</td>
                      <td className="py-3 text-stone-600">{ML10.price} at NOX</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>

        {/* Stone-50 Section: FAQ */}
        <div className="bg-stone-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-5">Frequently Asked Questions</h2>
              <div className="space-y-4">
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">What is the best padel racket for intermediate players in 2026?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">The <a href="#bullpadel-neuron" className="text-padel-green hover:underline">Bullpadel Neuron 2025</a> at $236.00. It scores 7.3/10 in our review, the joint highest of any racket on this page, with 8/10 for control and 7/10 for both power and comfort. Its hybrid shape keeps the sweet spot of a round racket while the Xtend Carbon 3K face and carbon frame add the pace a fiberglass beginner racket cannot, so it is the one pick here that suits most intermediates and still fits an advanced game later. The <a href="#nox-at10-genius-18k" className="text-padel-green hover:underline">NOX AT10 Genius 18K</a> ($259.99) matches its score and is the pick for upper-intermediates who want adjustable weight and spin on every shot.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">What is the best padel racket for intermediate players under $200?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">The <a href="#adidas-adipower" className="text-padel-green hover:underline">Adidas Adipower</a> at $149.00, in the CTRL Multiweight 3.3 edition. It is a round racket with a fiberglass face and a carbon frame that scores 7.0/10 in our ratings, and its removable weight inserts let you start lighter and add mass as your technique develops, so it is the only pick here you will not outgrow in a season. Every other racket on this page costs $208 or more; the Wilson Blade Elite V2 at $208.58 is the cheapest teardrop. Our <Link href="/blog/best-budget-padel-rackets" className="text-padel-green hover:underline">budget guide</Link> has more under $150.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">How do I know I&apos;m ready to upgrade from a beginner racket?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">The usual signs: you&apos;ve been playing consistently for 6+ months, you&apos;re hitting the sweet spot reliably, and your racket feels like it&apos;s capping your power or spin. A racket that feels &quot;dead&quot; is another signal &mdash; EVA cores degrade after 12&ndash;18 months of regular play. If two or more of those apply, you&apos;re ready.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">Can an intermediate player use a pro racket like the NOX AT10 Genius 18K?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">Yes, if you are an upper-intermediate with consistent contact. The AT10 Genius 18K is the most forgiving pro racket we have rated: 8/10 for control and 7/10 for comfort, where the other pro frames in our <Link href="/blog/best-padel-rackets-advanced" className="text-padel-green hover:underline">advanced guide</Link> score 4/10 or 5/10 for comfort. Its teardrop shape and adjustable Weight Balance system let you set it up softer while you grow into it. A hard diamond like the Adidas Metalbone HRD+ 3.3 is a different case: 5/10 control and 5/10 comfort punish mishits, so it only makes sense if you already finish points overhead on purpose.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">What does 12K or 18K carbon actually mean?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">The number is how many thousand carbon filaments are bundled into each strand of the weave &mdash; 3K is 3,000, 12K is 12,000. Higher counts generally give a stiffer, more responsive face with more power on clean contact, while lower counts flex more and feel softer. It&apos;s one factor among several, though &mdash; core density and shape change the feel just as much.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">Is a teardrop shape harder to play than a round racket?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">A little. The sweet spot sits higher and is slightly smaller than on a round racket, so it rewards consistent contact &mdash; but for anyone with 6+ months of play, the adjustment usually takes a few sessions, not months. Hybrid shapes like the Bullpadel Neuron split the difference if you want a gentler transition. Our <Link href="/blog/padel-racket-shapes-explained" className="text-padel-green hover:underline">racket shapes guide</Link> goes deeper.</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-2">Where can I try these rackets before buying?</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">Many clubs keep demo rackets you can borrow for a session &mdash; ask the pro shop at your local club which brands they carry. Use our <Link href="/search" className="text-padel-green hover:underline">court finder</Link> to locate clubs near you, and call ahead to check demo availability before you commit $150+.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </article>

      {/* Keep Reading — Dark Section (outside article) */}
      <div className="grain bg-court">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="text-lg font-bold text-white mb-4">Keep Reading</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/blog/best-padel-rackets-beginners" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Beginner Rackets (2026)</h3>
              <p className="text-sm text-stone-400 mt-1">Just starting out? 5 rackets from $90&ndash;$150 &rarr;</p>
            </Link>
            <Link href="/blog/best-padel-rackets-advanced" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Advanced Rackets (2026)</h3>
              <p className="text-sm text-stone-400 mt-1">Outgrown forgiveness? 5 frames from $230&ndash;$399 &rarr;</p>
            </Link>
            <Link href="/blog/best-padel-rackets-spin" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Padel Rackets for Spin</h3>
              <p className="text-sm text-stone-400 mt-1">Eight textured faces ranked, from the AT10 Genius 18K down &rarr;</p>
            </Link>
            <Link href="/blog/best-padel-rackets-control" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Best Control Padel Rackets</h3>
              <p className="text-sm text-stone-400 mt-1">The rackets that score 8/10 or better for control &rarr;</p>
            </Link>
            <Link href="/blog/padel-racket-shapes-explained" className="block border border-stone-700 rounded-lg p-4 hover:border-turf/50 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider text-turf">EQUIPMENT</span>
              <h3 className="font-semibold text-white mt-1">Racket Shapes Explained</h3>
              <p className="text-sm text-stone-400 mt-1">Round vs teardrop vs diamond &mdash; what shape does to your game &rarr;</p>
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
