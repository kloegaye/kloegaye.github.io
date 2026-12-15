// Kloe Gaye - UGC / social media management page (ugc.html).
//
// Same light, minimal look as the homepage (src/home.css + src/home/ui.jsx).
// Numbers come from Kloe's Ling analytics (her own on-camera creatives) and
// her CV - keep them factual. Drive videos must stay shared as "Anyone with
// the link".

import './ds/tokens/fonts.css';
import '@fontsource/sorts-mill-goudy/400.css';
import '@fontsource/sorts-mill-goudy/400-italic.css';
import './home.css';
import { WORK, WorkItem, ratioHeight } from './work.jsx';
import { EMAIL, BookCall, SectionHead, TextLink, LinkTile, DriveTile, VideoTile, Masonry, Nav, Footer } from './home/ui.jsx';

/* ------------------------------------------------------------------ */

/* Painted cover, same as the homepage's, with Van Gogh's Irises (1889). */
function Hero() {
  return (
    <section id="top" className="h-cover h-cover--irises">
      <img className="h-cover__art" src="/images/ugc-cover.jpg"
        srcSet="/images/ugc-cover-small.jpg 800w, /images/ugc-cover.jpg 1200w" sizes="100vw"
        alt="" fetchpriority="high" />
      <div className="h-cover__inner">
        <span className="h-chip h-chip--glass">Social Media Manager &bull; UGC Creator</span>
        <h1 className="h-h1 h-cover__title">There&rsquo;s a way your content can drive sales, not just brand awareness. <em className="h-cover__em">Let me help with that.</em></h1>
        <p className="h-cover__lede">
          I&rsquo;m Kloe, a full-service social media manager and on-camera creator. I run your
          socials end to end: strategy, content calendars, scripting, shooting, editing, posting,
          community and paid ads. Native-feeling content that grows your audience and drives real purchases.
        </p>
        <div className="h-cover__ctas">
          <a className="h-pill h-pill--light" href="#reels">See my work</a>
          <BookCall className="h-pill h-pill--glass" />
        </div>
      </div>
      <div className="h-cover__facts">
        <div>
          <div className="h-label">Created for</div>
          <p>Thailand-based businesses like Ling, Monsoon Tea, Matter Makers</p>
        </div>
        <div>
          <div className="h-label">Based in</div>
          <p>Chiang Mai, Thailand (remote)</p>
        </div>
        <div>
          <div className="h-label">Open to</div>
          <p>New clients, based anywhere (Tech, Food and Bev, Motorcycle industries, etc)</p>
        </div>
      </div>
    </section>
  );
}

/* Same sample-work grid as the homepage (all of it), from src/work.jsx. */

function Reels() {
  return (
    <section id="reels" className="h-section h-section--first">
      <Masonry heights={WORK.map(ratioHeight)}>
        {WORK.map((w, i) => <WorkItem key={i} w={w} />)}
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
      <div className="h-table-wrap h-table-wrap--card">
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
            <p>Today I&rsquo;m at Ling, a language-learning app. I joined as a content creator and
              now run our YouTube, Facebook and Instagram, lead a
              team of three social media marketers, and produce the Tagalog Tea Time podcast. The video ads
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

const RECS = [
  {
    name: 'Math Saliva', img: '/images/math-saliva.jpg',
    role: 'Studiolo Books · UGC client',
    quote: <>Kloe is unlike any other UGC creator. She&rsquo;s efficient and creative, but she&rsquo;s also a
      sensitive poet, a woman of passion and principles who knows how to bring her ideas to life. I love her
      poetry and the way she puts so much of herself into everything she does, without ever compromising her
      values. Working with her is like discovering yourself all over again.</>,
  },
  {
    name: 'Shay Davidovich', href: 'https://www.linkedin.com/in/shaydavidovich87/', img: '/images/shay-davidovich.jpg',
    role: 'Managed Kloe at the ICRC · Strategic Communications Specialist',
    quote: <>One of the most creative individuals I&rsquo;ve ever collaborated with. Her ability
      to generate fresh and compelling content ideas is truly exceptional&hellip; Kloe not only stays on
      top of things but excels, showcasing an impressive ability to swiftly conceive and execute ideas
      with efficiency.</>,
  },
];

function Testimonial() {
  return (
    <section className="h-section h-section--tight">
      <div className="h-label">Kind words</div>
      <div className="h-grid h-grid--2 h-recs">
        {RECS.map((r) => (
          <figure key={r.name} className="h-rec">
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption>
              {r.img
                ? <img src={r.img} alt="" loading="lazy" />
                : <span className="h-rec__mono" aria-hidden="true">{r.name.split(' ').map((w) => w[0]).join('')}</span>}
              <span>
                {r.href ? <a href={r.href} target="_blank" rel="noopener noreferrer">{r.name}</a> : <b className="h-rec__name">{r.name}</b>}
                <small>{r.role}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="h-section h-contact h-contact--irises">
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
      <Hero />
      <main className="h-main">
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
