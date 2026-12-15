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

/* Case study, laid out like the homepage's Services block: the concepts as a
 * numbered list on the left, and a browser-window panel on the right with the
 * ad itself (Drive video) and its numbers. On phones the panel sits under the
 * open item. Numbers: share of the 14,000+ purchases from Kloe's on-camera
 * creatives, Meta Ads, Jan 2025 - Sep 2026. Native Thai = three cuts of the
 * same hook added together (12% + 11% + 8%; 1,650+ + 1,550+ + 1,150+). */
const CASES = [
  { title: 'Leave Duolingo', driveId: '1OZGOSytlmbtSSg_q3ybA12vBHuudvNmj', share: '22%', purchases: '3,150+',
    body: 'A competitor-switch story: why I left Duolingo for Ling. It reframes the category and wins the comparison.',
    points: ['The single biggest earner: more than a fifth of all purchases.', 'Iterated with AI-assisted variations of the winning cut.'] },
  { title: 'Sound Like a Native', driveId: '1zQQ0EpAzYGqExW22Hp7JYx77ZEwxRpIT', share: '15%', purchases: '2,150+',
    body: 'An accent-coaching hook: the promise of sounding like a local, not a textbook.',
    points: ['Re-cut for Filipino and Khmer audiences.', 'Second-highest share of purchases on the account.'] },
  { title: 'Native Thai', driveId: '1-tuUNtnCw1icCsLY2IYs-9dq43p2QICV', share: '31%', purchases: '4,350+',
    body: '“A native reacts to your accent”: one hook, cut three ways and across 8+ languages.',
    points: ['Flagship cut: 12% of purchases, 1,650+.', 'Native Thai × Tagalog remix: 11%, 1,550+.', 'Native Thai EN-TH, the tightest edit with the best sustained ROAS: 8%, 1,150+.'] },
];
const CASE_CROPS = ['30% 20%', '80% 55%', '15% 75%'];

function CasePanel({ c, i }) {
  return (
    <div className="h-win h-win--case" aria-live="polite">
      <div className="h-win__bar" aria-hidden="true">
        <span className="h-win__nav">&lsaquo;</span><span className="h-win__nav">&rsaquo;</span>
        <span className="h-win__crumb"><span>Ling / Meta Ads /</span> {c.title}</span>
        <BookCall className="h-win__btn" subject={`UGC like "${c.title}"`} tabIndex={-1} />
      </div>
      <div className="h-win__body">
        <span className="h-win__side h-win__side--l" aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(CASES.length).padStart(2, '0')}</span>
        <span className="h-win__side h-win__side--r" aria-hidden="true">Case study</span>
        <div className="h-case">
          <div className="h-case__video">
            <DriveTile key={c.driveId} driveId={c.driveId} ratio="9 / 16" label={`the ${c.title} ad`} />
          </div>
          <div className="h-case__info">
            <div className="h-win__art h-win__art--irises" style={{ backgroundPosition: CASE_CROPS[i % CASE_CROPS.length] }}>
              <h3>{c.title}</h3>
            </div>
            <p className="h-win__note">{c.body}</p>
            <div className="h-case__stats">
              <div><div className="h-stat">{c.share}</div><p>Share of purchases</p></div>
              <div><div className="h-stat">{c.purchases}</div><p>Purchases</p></div>
            </div>
            <div className="h-win__card h-win__card--stack">
              <p className="h-win__kicker">What worked</p>
              <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <p className="h-win__credit">Irises, Vincent van Gogh, 1889. Oil on canvas</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseStudy() {
  const [open, setOpen] = React.useState(0);
  return (
    <section id="case-study" className="h-section h-svc">
      <div className="h-svc__head">
        <div className="h-label">Case study &middot; Ling &middot; Meta Ads 2025&ndash;26</div>
        <h2 className="h-h2 h-svc__title">One hook, tested to scale</h2>
        <p className="h-lede">The &ldquo;native speaker reacts to your accent&rdquo; hook became one of the
          account&rsquo;s top earners. I cut it across 8+ languages and ad angles, then let spend follow the
          winners: the three Native Thai cuts alone drove 4,350+ purchases.</p>
      </div>
      <div className="h-svc__grid">
        <ol className="h-svc__list">
          {CASES.map((c, i) => {
            const on = open === i;
            return (
              <li key={c.title} className={`h-svc__item${on ? ' is-open' : ''}`}>
                <button className="h-svc__btn" aria-expanded={on} onClick={() => setOpen(i)}>
                  <span className="h-svc__ix">{String(i + 1).padStart(2, '0')}</span>
                  <span className="h-svc__name">{c.title}</span>
                </button>
                <div className="h-svc__more"><div><p>{c.share} of purchases &middot; {c.purchases} purchases</p></div></div>
                {on && <div className="h-svc__inline"><CasePanel c={c} i={i} /></div>}
              </li>
            );
          })}
        </ol>
        <div className="h-svc__stage"><CasePanel key={open} c={CASES[open]} i={open} /></div>
      </div>
      <p className="h-meta h-meta--after">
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
