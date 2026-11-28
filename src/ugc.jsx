// Kloe Gaye - UGC / social media management page (ugc.html).
//
// Same light, minimal look as the homepage (src/home.css + src/home/ui.jsx).
// Numbers come from Kloe's Ling analytics (her own on-camera creatives) and
// her CV - keep them factual. Drive videos must stay shared as "Anyone with
// the link".

import './ds/tokens/fonts.css';
import '@fontsource/libre-baskerville/400.css';
import './home.css';
import { HIGHLIGHTS, VERTICALS, REELS, ORGANIC_VIDEOS } from './data.jsx';
import { EMAIL, SectionHead, TextLink, LinkTile, DriveTile, VideoTile, Masonry, Nav, Footer } from './home/ui.jsx';

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="top" className="h-hero">
      <h1 className="h-h1">Social that actually feels social.</h1>
      <p className="h-lede h-lede--hero">
        I&rsquo;m Kloe, a full-service social media manager and on-camera creator. I run your
        socials end to end: strategy, content calendars, scripting, shooting, editing, posting,
        community and paid ads. Native-feeling content that grows your audience and drives real purchases.
      </p>
      <div className="h-facts">
        <div>
          <div className="h-label">Currently creating for</div>
          <p>Ling, the language-learning app,{' '}<br />10M+ downloads</p>
        </div>
        <div>
          <div className="h-label">Based in</div>
          <p>Chiang Mai, Thailand,{' '}<br />working remotely</p>
        </div>
        <div>
          <div className="h-label">Open to</div>
          <p>New clients</p>
        </div>
      </div>
    </section>
  );
}

/* All the reels in one two-column grid, no headings. */
const UGC_WORK = [
  { kind: 'image', image: '/images/ugc-hero.png', title: 'Kloe on camera', detail: 'Ling UGC ad', ratio: '4 / 5' },
  ...HIGHLIGHTS.map((h) => ({ kind: 'drive', driveId: h.driveId, title: h.brand, detail: 'UGC', ratio: '4 / 3' })),
  ...REELS.map((r) => (r.driveId
    ? { kind: 'drive', driveId: r.driveId, title: r.title, detail: r.stat || 'Meta Ads', ratio: '4 / 5', label: 'UGC ad' }
    : { kind: 'video', slug: r.slug, title: r.title, detail: r.stat || 'Meta Ads', ratio: '4 / 5', label: 'UGC ad' })),
  ...VERTICALS.map((h) => ({ kind: 'drive', driveId: h.driveId, title: h.brand, detail: 'UGC', ratio: '4 / 5' })),
  ...ORGANIC_VIDEOS.map((h, i) => ({ kind: 'drive', driveId: h.driveId, title: 'Organic', detail: 'Short-form video', ratio: '4 / 5', label: `Organic video ${i + 1}` })),
];
// Interleave the groups so the grid mixes formats (UGC, ads, organic).
const mixed = (() => {
  const [first, ...rest] = UGC_WORK;
  const groups = [rest.filter((w) => w.detail === 'UGC'), rest.filter((w) => w.label === 'UGC ad'), rest.filter((w) => w.title === 'Organic')];
  const out = [first];
  while (groups.some((g) => g.length)) groups.forEach((g) => { if (g.length) out.push(g.shift()); });
  return out;
})();
const ratioHeight = (w) => { const [a, b] = w.ratio.split('/').map(Number); return b / a; };

function WorkItem({ w }) {
  if (w.kind === 'image') {
    return (
      <div className="h-tile">
        <div className="h-media" style={{ aspectRatio: w.ratio, cursor: 'default' }}>
          <img src={w.image} alt="Kloe Gaye on camera in a Ling UGC ad" />
        </div>
        <div className="h-cap"><span className="h-cap__title">{w.title}</span><span className="h-cap__sep">/</span><span className="h-cap__detail">{w.detail}</span></div>
      </div>
    );
  }
  if (w.kind === 'video') return <VideoTile src={`/reels/${w.slug}.mp4`} poster={`/reels/${w.slug}.jpg`} ratio={w.ratio} title={w.title} detail={w.detail} label={w.label} />;
  return <DriveTile driveId={w.driveId} ratio={w.ratio} title={w.title} detail={w.detail} label={w.label || w.title} />;
}

function Reels() {
  return (
    <section id="reels" className="h-section h-section--first">
      <Masonry heights={mixed.map(ratioHeight)}>
        {mixed.map((w, i) => <WorkItem key={i} w={w} />)}
      </Masonry>
      <p className="h-meta h-meta--after">A selection from 170+ creatives.</p>
    </section>
  );
}

function Results() {
  const stats = [
    ['6-figure', 'USD revenue driven via Meta Ads creatives'],
    ['3x+', 'Account-average ROAS, beaten by top creatives'],
    ['14,000+', 'App purchases driven by my UGC ads'],
    ['170+', 'UGC creatives written, shot & tested'],
  ];
  return (
    <section id="results" className="h-section">
      <div className="h-label">The numbers</div>
      <p className="h-statement">There&rsquo;s no guessing here. I ship, test, and scale what converts.</p>
      <div className="h-stats">
        {stats.map(([v, l]) => <div key={l}><div className="h-stat">{v}</div><p>{l}</p></div>)}
      </div>
      <div className="h-meta">
        Thai <span>/</span> Tagalog <span>/</span> Khmer <span>/</span> Cebuano <span>/</span> Filipino <span>/</span> and more: native accents that convert
      </div>
    </section>
  );
}

const CASE_ROWS = [
  { concept: 'Leave Duolingo', variants: 'Competitor-switch narrative, AI iteration', share: '22%', purchases: '3,150+' },
  { concept: 'Sound Like a Native', variants: 'Accent-coaching hook, Filipino & Khmer cuts', share: '15%', purchases: '2,150+' },
  { concept: 'Native Thai (flagship)', variants: '“A native reacts to your accent”, 8+ language cuts', share: '12%', purchases: '1,650+' },
  { concept: 'Native Thai × Tagalog', variants: 'Cross-language remix of the winning hook', share: '11%', purchases: '1,550+' },
  { concept: 'Native Thai EN-TH', variants: 'Tightest edit, best sustained ROAS', share: '8%', purchases: '1,150+' },
];

function CaseStudy() {
  return (
    <section className="h-section">
      <SectionHead label="Case study · Ling · Meta Ads 2025–26" title="One hook, tested to scale"
        lede="The “native speaker reacts to your accent” hook became one of the account’s top earners. I cut it across 8+ languages and ad angles, then let spend follow the winners: the Native Thai cuts alone drove 4,400+ purchases." />
      <div className="h-table-wrap">
        <table className="h-table">
          <thead>
            <tr><th>Creative concept</th><th>Share of purchases</th><th>Purchases</th></tr>
          </thead>
          <tbody>
            {CASE_ROWS.map((r) => (
              <tr key={r.concept}>
                <td><span className="h-table__name">{r.concept}</span><small>{r.variants}</small></td>
                <td className="h-table__accent">{r.share}</td>
                <td>{r.purchases}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="h-meta">
        Share of the 14,000+ purchases from my on-camera creatives, Meta Ads, Jan 2025 &ndash; Sep 2026
        (92M+ impressions). Top creatives peaked at 3x the account&rsquo;s average ROAS. Exact revenue
        and ROAS figures available on request.
      </p>
    </section>
  );
}

const FORMATS = [
  ['Native-speaker hooks', 'Authority-led openers, like “a native reacts to your accent,” that earn trust in the first second.'],
  ['Before & after', 'Transformation arcs that show the product working, from day one to fluent-enough-to-flex.'],
  ['Competitor switch', '“Why I left [competitor]” narratives that reframe the category and win the comparison.'],
  ['App & product demos', 'Screen-in-hand walkthroughs and minigame clips that make the feature the hero.'],
  ['Phrase & testimonial', 'Quick-teach and word-of-mouth formats: the everyday UGC that feels like a friend’s rec.'],
  ['Multilingual cuts', 'The same winning hook re-shot for Thai, Tagalog, Khmer, Cebuano, Filipino and more.'],
];

function Formats() {
  return (
    <section className="h-section">
      <SectionHead label="What I make" title="Formats that earn the scroll"
        lede="Every brief gets the format that fits it. Scripted, shot-listed, shot and edited paid-ready." />
      <div className="h-list2">
        {FORMATS.map(([t, b], i) => (
          <div key={t}>
            <span className="h-list2__ix">{String(i + 1).padStart(2, '0')}</span>
            <h3>{t}</h3>
            <p>{b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="h-section">
      <div className="h-split">
        <div className="h-media h-media--photo">
          <img src="/images/kloe-portrait.jpg" alt="Headshot of Kloe Gaye smiling" loading="lazy" />
        </div>
        <div>
          <div className="h-label">About</div>
          <h2 className="h-h2">Creator and the strategist reading the dashboard.</h2>
          <div className="h-prose">
            <p>Hi, I&rsquo;m Kloe! I&rsquo;ve spent seven years making content for all kinds of
              brands, from the ICRC&rsquo;s global channels to small businesses in Australia and
              consumer brands in Singapore. It started with broadcast training at CNN Philippines,
              and I&rsquo;ve loved telling stories on camera ever since.</p>
            <p>Today I&rsquo;m at Ling, a language-learning app. I joined as a content creator, was
              promoted twice in two years, and now run our YouTube, Facebook and Instagram, lead a
              team of three creators, and produce the Tagalog Tea Time podcast. The video ads
              I&rsquo;ve made have brought in multiple six figures in revenue.</p>
          </div>
          <div className="h-label h-label--gap">What makes my UGC work</div>
          <ul className="h-bullets">
            <li><b>I&rsquo;m on camera and in the analytics.</b> I know why a hook lands, what a good
              ROAS looks like, and how to iterate a concept until it scales.</li>
            <li><b>Broadcast-trained delivery.</b> Natural, trustworthy presenting that feels like a
              friend&rsquo;s recommendation, not an ad.</li>
            <li><b>One person, brief to final cut.</b> I write, shoot and edit myself, so ideas become
              paid-ready creatives fast.</li>
            <li><b>Built for many markets.</b> One winning hook, re-cut across 8+ languages.</li>
          </ul>
          <div className="h-meta">7 yrs in social <span>/</span> On-camera + editor <span>/</span> Analytics-led <span>/</span> Multilingual</div>
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="h-section h-section--tight">
      <div className="h-label">Kind words</div>
      <figure className="h-rec h-rec--single">
        <blockquote>&ldquo;One of the most creative individuals I&rsquo;ve ever collaborated with. Her ability
          to generate fresh and compelling content ideas is truly exceptional&hellip; Kloe not only stays on
          top of things but excels, showcasing an impressive ability to swiftly conceive and execute ideas
          with efficiency.&rdquo;</blockquote>
        <figcaption>
          <img src="/images/shay-davidovich.jpg" alt="" loading="lazy" />
          <span>
            <a href="https://www.linkedin.com/in/shaydavidovich87/" target="_blank" rel="noopener noreferrer">Shay Davidovich</a>
            <small>Managed Kloe at the ICRC · Strategic Communications Specialist</small>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="h-section h-contact">
      <div className="h-label">Let&rsquo;s work</div>
      <h2 className="h-h1 h-h1--contact">Got a product that deserves better UGC?</h2>
      <p className="h-lede">Send me the brief. I&rsquo;ll come back with hooks, formats and a shoot plan built to convert.</p>
      <a className="h-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <div className="h-after"><TextLink href="https://www.linkedin.com/in/kloegaye/" external>LinkedIn</TextLink></div>
    </section>
  );
}

function UGC() {
  return (
    <div className="h-page">
      <Nav page="/ugc.html" />
      <main className="h-main">
        <Hero />
        <Reels />
        <Results />
        <CaseStudy />
        <Formats />
        <About />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<UGC />);
