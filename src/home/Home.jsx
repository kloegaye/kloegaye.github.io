// Kloe Gaye portfolio - homepage.
//
// Minimal, light editorial layout: grainy off-white page, large serif
// headline, quiet side navigation, and work shown as plain tiles with a
// "Title / detail" caption underneath. Self-contained: no design-system
// components, so the dark design-system styles used by the other pages
// don't apply here. Styles live in src/home.css (all scoped to .h-*).

import { WORK, WorkItem, ratioHeight } from '../work.jsx';

import { EMAIL, SPOTIFY_URL, POLITIS_YT_URL, PlayIcon, Caption, TextLink, SectionHead, LinkTile, DriveTile, VideoTile, YouTubeTile, ReelTile, Masonry, Nav, Footer } from './ui.jsx';

const { useState } = React;

/* ------------------------------------------------------------------ *
 * Sections
 * ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="top" className="h-cover">
      <img className="h-cover__art" src="/images/cover.jpg"
        srcSet="/images/cover-small.jpg 1000w, /images/cover.jpg 2000w" sizes="100vw"
        alt="" fetchpriority="high" />
      <div className="h-cover__inner">
        <span className="h-chip h-chip--glass">Social Media Team Lead &bull; UGC Content Creator</span>
        <h1 className="h-h1 h-cover__title">I see you&rsquo;re looking for someone to lead your content strategy. <em className="h-cover__em">Let me help with that.</em></h1>
        <div className="h-cover__ctas">
          <a className="h-pill h-pill--light" href="#work">See my work</a>
          <a className="h-pill h-pill--glass" href={`mailto:${EMAIL}?subject=Book%20a%20call`}>Book a call</a>
        </div>
      </div>
      <div className="h-cover__facts">
        <div>
          <div className="h-label">Currently</div>
          <p>Leading a team of three for the Social Media strategy at Ling</p>
        </div>
        <div>
          <div className="h-label">Previously</div>
          <p>Creating social media for the International Committee of the Red Cross</p>
        </div>
        <div>
          <div className="h-label">Open to</div>
          <p>Lead roles in 2027, freelance clients</p>
        </div>
      </div>
    </section>
  );
}

// Homepage shows the first 10 pieces of the shared grid (Kloe removed
// "The UGC program that converts" and the "I'm not an AI" ad here);
// the UGC page shows all of it.
const HOME_WORK = WORK.slice(0, 10);

function Work() {
  return (
    <section id="work" className="h-section h-section--first">
      <Masonry heights={HOME_WORK.map(ratioHeight)}>
        {HOME_WORK.map((w, i) => <WorkItem key={i} w={w} />)}
      </Masonry>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="h-section">
      <div className="h-split">
        <div className="h-media h-media--photo">
          <img src="/images/kloe-portrait.jpg" alt="Headshot of Kloe Gaye smiling" />
        </div>
        <div>
          <div className="h-label">About</div>
          <h2 className="h-h2">I&rsquo;ve been the whole content team, so I know how to build one.</h2>
          <div className="h-prose">
            <p>Hi, I&rsquo;m Kloe! I&rsquo;ve spent the last seven years making content for all
              kinds of brands, from the ICRC&rsquo;s global channels to small B2B enterprises in
              Australia and consumer brands in Singapore. It all started with broadcast training at
              CNN Philippines, and I&rsquo;ve loved telling stories on camera ever since.</p>
            <p>These days I work at a tech start-up in the language learning sector. I joined as a
              content creator and now I look after our YouTube, Facebook and Instagram channels, run a
              team of three social media marketers, and produce our Tagalog Tea Time podcast. Along the way, the video ads
              I&rsquo;ve made have brought in multiple six-figures in revenue.</p>
            <p>I&rsquo;m happiest when I get to do the whole thing: dream up the strategy, film it,
              edit it, then dig into the numbers to see what worked. And when I&rsquo;m off the clock,
              you&rsquo;ll find me writing poetry and hosting POLITIS, my podcast about the language of
              politics and the politics of language.</p>
          </div>
          <div className="h-meta">7 yrs in social <span>/</span> On camera + behind it <span>/</span> Remote / hybrid</div>
        </div>
      </div>
    </section>
  );
}

function Podcast() {
  return (
    <section id="podcast" className="h-section">
      <SectionHead label="The podcast" title="My own show, Politis"
        lede="The show where we talk about the language of politics and the politics of language. Booked, recorded, edited and shipped by me." />
      <div className="h-grid h-grid--2">
        <LinkTile href={SPOTIFY_URL} external image="/images/politis-cover.jpg" alt="Politis podcast cover art"
          ratio="1 / 1" title="Politis" detail="Listen on Spotify" />
        <VideoTile src="/reels/politis-intro.mp4" poster="/reels/politis-intro.jpg" ratio="1 / 1"
          title="Politis" detail="Podcast intro" label="the Politis podcast intro" />
      </div>
      <div className="h-after h-after--row">
        <TextLink href={SPOTIFY_URL} external>Listen on Spotify</TextLink>
        <TextLink href={POLITIS_YT_URL} external>Watch on YouTube</TextLink>
      </div>
    </section>
  );
}

const RECS = [
  {
    name: 'Shay Davidovich', href: 'https://www.linkedin.com/in/shaydavidovich87/', img: '/images/shay-davidovich.jpg',
    role: 'Managed Kloe at the ICRC · Strategic Communications Specialist',
    quote: <>One of the most creative individuals I&rsquo;ve ever collaborated with&hellip; she went beyond merely
      leading; she dedicated herself to training, guiding, and ensuring a rich tapestry of content. Her
      contributions, especially in the dynamic world of social media, have been instrumental in our team&rsquo;s success.</>,
  },
  {
    name: 'Nat Dávila Merlo', href: 'https://www.linkedin.com/in/davilanat/', img: '/images/nat-davila-merlo.jpg',
    role: 'Senior to Kloe at Ling · Content Marketing Manager',
    quote: <>Kloe is incredibly curious and always looking for ways to improve. I really appreciated how open she
      was to exploring new ideas, whether it was social media, AI search, or collaborating across teams.
      She&rsquo;s a fast learner, highly organized, and someone who genuinely enjoys growing her skills.</>,
  },
];

function Recommendations() {
  return (
    <section className="h-section h-section--tight">
      <div className="h-label">Kind words</div>
      <div className="h-grid h-grid--2 h-recs">
        {RECS.map((r) => (
          <figure key={r.name} className="h-rec">
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption>
              <img src={r.img} alt="" loading="lazy" />
              <span>
                <a href={r.href} target="_blank" rel="noopener noreferrer">{r.name}</a>
                <small>{r.role}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

// `wins` and `tools` come from Kloe's CV - keep them factual.
const SERVICES = [
  { title: 'Social Media Strategy',
    body: 'Channel plans, positioning, hooks, posting calendars and weekly reporting.',
    wins: [
      'Owned the organic strategy for Ling across Facebook, Instagram, YouTube, Threads and Spotify, covering 6+ brand profiles.',
      'Grew Ling’s main Instagram (@ling_app) by 200% in market share through organic content.',
      'Wrote the ICRC’s global social media branding guidelines and led the redesign of its global Instagram (@icrc).',
      'Ran the social pages of seven Australian small and medium businesses on Facebook and LinkedIn.',
    ],
    tools: ['Hootsuite', 'Vista Social', 'Canva', 'Claude'] },
  { title: 'Video Content',
    body: 'Reels, shorts and YouTube videos: scripted, shot, edited and scheduled.',
    wins: [
      'Generated multiple six-figure revenue in USD from Meta Ads video creatives.',
      'Ran Ling’s YouTube and Facebook channels end to end: strategy, production, video SEO and reporting.',
      'Led the creator team behind the ICRC’s TikTok (@icrc) and YouTube channels.',
      'Presented on camera, and wrote scripts and edited behind it.',
    ],
    tools: ['CapCut', 'vidIQ', 'Canva'] },
  { title: 'Podcast Production',
    body: 'Guest booking, run-of-show, editing, publishing and clips.',
    wins: [
      'Created and produced Ling’s Tagalog Tea Time podcast on Spotify, from concept to publishing.',
      'Hosted POLITIS, a podcast on the language of politics and the politics of language.',
      'Researched, wrote and produced segments for Business RoundUp during broadcast training at CNN Philippines.',
    ],
    tools: ['Spotify', 'CapCut', 'Canva'] },
  { title: 'Content Calendars',
    body: 'One calendar across every channel, mapped to launches and goals.',
    wins: [
      'Planned and scheduled content for 6+ brand profiles across five platforms at Ling.',
      'Planned, created and curated content for the ICRC’s global English-language pages.',
      'Planned Facebook and Instagram content for consumer brands in Singapore.',
    ],
    tools: ['Hootsuite', 'Vista Social', 'Claude'] },
  { title: 'Data & Analytics',
    body: 'Dashboards that track reach, saves, retention and conversion.',
    wins: [
      'Ran App Store Optimization on iOS and Android, including custom store listings for the UK and Australia.',
      'Managed Apple Search Ads for the UK and Australian markets.',
      'Owned analytics and reporting for Ling’s YouTube and Facebook channels.',
    ],
    tools: ['Amplitude', 'AppsFlyer', 'AppTweak', 'App Store Connect', 'Google Play Console', 'Apple Search Ads', 'vidIQ'] },
  { title: 'Teams & Schedules',
    body: 'Hiring, training and managing freelancers and the production schedule.',
    wins: [
      'Led a team of social media marketers producing content for every Ling profile across six channels.',
      'Hired freelance creators and video editors to scale Ling’s content production.',
      'Trained the ICRC’s Global Communications staff in social media video and graphics.',
    ],
    tools: ['Vista Social', 'Hootsuite', 'Claude'] },
];

/* Services, laid out like diabrowser.com's "reads between the tabs" block:
 * numbered list on the left (the open one has a bar and its summary), and a
 * browser-window panel on the right with a painted header (a crop of the
 * cover painting) and the wins + tools. Advances by itself every few
 * seconds until a visitor picks one. On phones the panel sits under the
 * open item. */
const CROPS = ['20% 18%', '88% 30%', '55% 62%', '10% 70%', '75% 85%', '40% 40%'];
const AUTO_MS = 7000;

function ServicePanel({ s, i }) {
  return (
    <div className="h-win" aria-live="polite">
      <div className="h-win__bar" aria-hidden="true">
        <span className="h-win__nav">&lsaquo;</span><span className="h-win__nav">&rsaquo;</span>
        <span className="h-win__crumb"><span>Kloe Gaye /</span> {s.title}</span>
        <a className="h-win__btn" href={`mailto:${EMAIL}?subject=${encodeURIComponent(s.title)}`} tabIndex={-1}>Book a call</a>
      </div>
      <div className="h-win__body">
        <span className="h-win__side h-win__side--l" aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}</span>
        <span className="h-win__side h-win__side--r" aria-hidden="true">Services</span>
        <div className="h-win__art" style={{ backgroundPosition: CROPS[i % CROPS.length] }}>
          <h3>{s.title}</h3>
        </div>
        <div className="h-win__under">
          <p className="h-win__note">{s.body}</p>
          <p className="h-win__credit">Wheat Field behind Saint-Paul, Vincent van Gogh, 1889. Oil on canvas</p>
        </div>
        <div className="h-win__card">
          <p className="h-win__kicker">What I&rsquo;ve done</p>
          <div>
            <ul>{s.wins.map((w) => <li key={w}>{w}</li>)}</ul>
            <div className="h-meta"><b>Tools</b> {s.tools.join(' · ')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Services() {
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(true);
  const small = typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches;
  React.useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 1023px)').matches) return undefined;
    const t = setTimeout(() => setOpen((o) => (o + 1) % SERVICES.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [open, auto]);
  const pick = (i) => { setAuto(false); setOpen(i); };
  return (
    <section id="services" className="h-section h-svc">
      <div className="h-svc__head">
        <div className="h-label">Services</div>
        <h2 className="h-h2 h-svc__title">What I run</h2>
        <p className="h-lede">I can fully operate as a team of one for the whole content function: from the strategy
          doc to the last published frame down to the performance tracking.</p>
      </div>
      <div className="h-svc__grid">
        <ol className="h-svc__list">
          {SERVICES.map((s, i) => {
            const on = open === i;
            return (
              <li key={s.title} className={`h-svc__item${on ? ' is-open' : ''}`}>
                {on && auto && !small && <span key={open} className="h-svc__progress" style={{ animationDuration: `${AUTO_MS}ms` }} aria-hidden="true" />}
                <button className="h-svc__btn" aria-expanded={on} onClick={() => pick(i)}>
                  <span className="h-svc__ix">{String(i + 1).padStart(2, '0')}</span>
                  <span className="h-svc__name">{s.title}</span>
                </button>
                <div className="h-svc__more"><div><p>{s.body}</p></div></div>
                {on && <div className="h-svc__inline"><ServicePanel s={s} i={i} /></div>}
              </li>
            );
          })}
        </ol>
        <div className="h-svc__stage"><ServicePanel s={SERVICES[open]} i={open} /></div>
      </div>
    </section>
  );
}

function Statement() {
  const stats = [
    ['200%+', 'Market share growth from organic Instagram'],
    ['6-figure', 'USD revenue driven through Meta Ads creatives'],
    ['170+', 'UGC creatives written, shot & tested'],
    ['7 yrs', 'Content across nonprofit & start-up tech'],
  ];
  return (
    <section className="h-section">
      <div className="h-label">The way I work</div>
      <p className="h-statement">Good content is made. Great content is researched, planned, produced, and analysed
        again and again into a repeatable format.</p>
      <div className="h-stats">
        {stats.map(([v, l]) => (
          <div key={l}><div className="h-stat">{v}</div><p>{l}</p></div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="h-section h-contact">
      <div className="h-label">Contact</div>
      <h2 className="h-h1 h-h1--contact">Let&rsquo;s build your content strategy together.</h2>
      <p className="h-lede">Tell me about the brand, the goal, and the vision. I&rsquo;ll tell you how to make them possible.</p>
      <a className="h-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <div className="h-facts h-facts--brief">
        <div>
          <div className="h-label">What to put in the brief</div>
          <p>The brand, and where it shows up today. The goal: audience, launch, revenue.
            Channels and formats you have in mind. Timeline and who&rsquo;s involved.</p>
        </div>
      </div>
      <div className="h-after">
        <TextLink href={`mailto:${EMAIL}?subject=Content%20brief`}>Send the brief</TextLink>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <div className="h-page">
      <Nav page="home" />
      <Hero />
      <main className="h-main">
        <Work />
        <About />
        <Services />
        <Podcast />
        <Recommendations />
        <Statement />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
