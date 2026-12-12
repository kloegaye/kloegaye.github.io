// Kloe Gaye portfolio - homepage.
//
// Minimal, light editorial layout: grainy off-white page, large serif
// headline, quiet side navigation, and work shown as plain tiles with a
// "Title / detail" caption underneath. Self-contained: no design-system
// components, so the dark design-system styles used by the other pages
// don't apply here. Styles live in src/home.css (all scoped to .h-*).

import { HIGHLIGHTS, ICRC_VIDEOS, REELS } from '../data.jsx';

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
        <span className="h-chip h-chip--glass">Head of Social Media &middot; Content Strategy Lead</span>
        <h1 className="h-h1 h-cover__title">I see you&rsquo;re looking for someone to lead your content strategy. Let me help with that.</h1>
        <div className="h-cover__ctas">
          <a className="h-pill h-pill--light" href="#work">See my work</a>
          <a className="h-pill h-pill--glass" href={`mailto:${EMAIL}`}>Book a call</a>
        </div>
      </div>
      <div className="h-cover__facts">
        <div>
          <div className="h-label">Currently</div>
          <p>Leading social media strategy at Ling, an app start-up</p>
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

/* All sample work in one two-column grid: no headings, just a
 * "Title / detail" caption under each piece. Order is deliberate: it mixes
 * case studies, UGC, ads and organic videos. Drive videos must be shared as
 * "Anyone with the link" to play. */
const [ad1, ad2, ad3, ad4] = REELS;
const [hl1, hl2, hl3] = HIGHLIGHTS;
const [ic1, ic2, ic3, ic4] = ICRC_VIDEOS.map((v) => v.driveId);
const drive = (driveId, title, detail, ratio = '4 / 5') => ({ kind: 'drive', driveId, title, detail, ratio });
const reel = (r) => (r.driveId
  ? { kind: 'drive', driveId: r.driveId, title: r.title, detail: r.stat || 'Meta Ads', ratio: '4 / 5', label: 'UGC ad' }
  : { kind: 'video', slug: r.slug, title: r.title, detail: r.stat || 'Meta Ads', ratio: '4 / 5', label: 'UGC ad' });

const WORK = [
  drive('1UaioB_3Wp04DH1DvXOt76FQLBUJSyEmH', 'The Art of Chiang Mai Cafes', 'kloe.creates', '4 / 3'),
  drive(hl1.driveId, hl1.brand, 'UGC', '4 / 3'),
  drive(hl2.driveId, hl2.brand, 'UGC', '4 / 3'),
  drive(hl3.driveId, hl3.brand, 'UGC', '4 / 3'),
  drive('1cLpYWMAir_GuFGrPeEhUbANfFrltZiSH', 'Lankinsen', 'kloe.creates'),
  drive('183AqegbGw2oTF0EVqGpNmjO-2JT8OyIQ', 'Brain Stacking', 'kloe.creates'),
  drive('166q2793ZcwUvwxJy88Byr6TAtKtMy-ED', 'Note A Book', 'kloe.creates'),
  drive('1Fy-UB5yxyrVIs3E7zR7DigBO-eJOllJk', 'Book Embosser', 'kloe.creates'),
  drive('1k8vSWd41CGDBmRNBTbEi6lF0oJhoDUjt', 'Chiang Mai Rent', 'kloe.creates'),
  { kind: 'youtube', id: 'rjpmPK3ATEc', title: 'Tagalog Tea Time, produced end to end', detail: 'Podcast · Ling' },
  { kind: 'link', href: '/ugc.html', image: '/images/work-ugc.jpg', ratio: '4 / 5',
    title: 'The UGC program that converts', detail: 'UGC · Paid social 2025–26' },
  reel(ad1),
  drive('1m0v0k5OKd916_QOnTlxrI48tGTqqJxkF', 'Open Relationship', 'Promo'),
  { kind: 'link', href: 'https://www.instagram.com/ling_app/', external: true, image: '/images/work-organic-heart.jpg', ratio: '1 / 1',
    title: '+200% market share, all organic', detail: 'Organic social · Ling 2024–26' },
  reel(ad2),
  { kind: 'link', href: 'https://www.tiktok.com/@icrc', external: true, image: '/images/work-icrc-tiktok.jpg', ratio: '1 / 1',
    title: 'The ICRC’s global TikTok task force', detail: 'Social · Nonprofit 2021–23' },
  drive(ic1, 'ICRC', 'TikTok'),
  reel(ad3),
  drive(ic2, 'ICRC', 'TikTok'),
  reel(ad4),
  drive(ic3, 'ICRC', 'TikTok'),
  drive(ic4, 'ICRC', 'TikTok'),
];

const ratioHeight = (w) => { const [a, b] = (w.ratio || '16 / 9').split('/').map(Number); return b / a; };

function WorkItem({ w }) {
  if (w.kind === 'link') return <LinkTile {...w} />;
  if (w.kind === 'video') return <VideoTile src={`/reels/${w.slug}.mp4`} poster={`/reels/${w.slug}.jpg`} ratio={w.ratio} title={w.title} detail={w.detail} label={w.label} />;
  if (w.kind === 'youtube') return <YouTubeTile id={w.id} title={w.title} detail={w.detail} label={w.title} />;
  return <DriveTile driveId={w.driveId} ratio={w.ratio} title={w.title} detail={w.detail} label={w.label || w.title} />;
}

function Work() {
  return (
    <section id="work" className="h-section h-section--first">
      <Masonry heights={WORK.map(ratioHeight)}>
        {WORK.map((w, i) => <WorkItem key={i} w={w} />)}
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
              team of creators, and produce our Tagalog Tea Time podcast. Along the way, the video ads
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
  { title: 'Social media strategy',
    body: 'Channel plans, positioning, hooks, posting calendars and weekly reporting.',
    wins: [
      'Own the organic strategy for Ling across Facebook, Instagram, YouTube, Threads and Spotify, covering 6+ brand profiles.',
      'Grew Ling’s main Instagram (@ling_app) by 200% in market share through organic content.',
      'Wrote the ICRC’s global social media branding guidelines and led the redesign of its global Instagram (@icrc).',
      'Ran the social pages of seven Australian small and medium businesses on Facebook and LinkedIn.',
    ],
    tools: ['Hootsuite', 'Vista Social', 'Canva', 'Claude'] },
  { title: 'Short & long-form video',
    body: 'Reels, shorts and YouTube videos: scripted, shot, edited and scheduled.',
    wins: [
      'Generated multiple six-figure revenue in USD from Meta Ads video creatives.',
      'Run Ling’s YouTube and Facebook channels end to end: strategy, production, video SEO and reporting.',
      'Led the creator team behind the ICRC’s TikTok (@icrc) and YouTube channels.',
      'On camera and behind it: presenting, scriptwriting and editing.',
    ],
    tools: ['CapCut', 'vidIQ', 'Canva'] },
  { title: 'Podcast production',
    body: 'Guest booking, run-of-show, editing, publishing and clips.',
    wins: [
      'Created and produce Ling’s Tagalog Tea Time podcast on Spotify, from concept to publishing.',
      'Host of POLITIS, a podcast on the language of politics and the politics of language.',
      'Broadcast training at CNN Philippines: researched, wrote and produced segments for Business RoundUp.',
    ],
    tools: ['Spotify', 'CapCut', 'Canva'] },
  { title: 'Content calendars',
    body: 'One calendar across every channel, mapped to launches and goals.',
    wins: [
      'Plan and schedule content for 6+ brand profiles across five platforms at Ling.',
      'Planned, created and curated content for the ICRC’s global English-language pages.',
      'Planned Facebook and Instagram content for consumer brands in Singapore.',
    ],
    tools: ['Hootsuite', 'Vista Social', 'Claude'] },
  { title: 'Marketing data & analytics',
    body: 'Dashboards that track reach, saves, retention and conversion.',
    wins: [
      'Ran App Store Optimization on iOS and Android, including custom store listings for the UK and Australia.',
      'Managed Apple Search Ads for the UK and Australian markets.',
      'Own analytics and reporting for Ling’s YouTube and Facebook channels.',
    ],
    tools: ['Amplitude', 'AppsFlyer', 'AppTweak', 'App Store Connect', 'Google Play Console', 'Apple Search Ads', 'vidIQ'] },
  { title: 'Teams & schedules',
    body: 'Hiring, training and managing freelancers and the production schedule.',
    wins: [
      'Lead a team of three freelance creators producing content for every Ling profile.',
      'Trained the ICRC’s Global Communications staff in social media video and graphics.',
    ],
    tools: ['Vista Social', 'Hootsuite', 'Claude'] },
];

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="h-section">
      <SectionHead label="Services" title="What I run"
        lede="I can fully operate as a team of one for the whole content function: from the strategy doc to the last published frame down to the performance tracking." />
      <div className="h-acc">
        {SERVICES.map((s, i) => {
          const isOpen = open === i;
          return (
            <div key={s.title} className={`h-acc__item${isOpen ? ' is-open' : ''}`}>
              <button className="h-acc__head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="h-acc__ix">{String(i + 1).padStart(2, '0')}</span>
                <span className="h-acc__title">{s.title}</span>
                <span className="h-acc__sign" aria-hidden="true" />
              </button>
              <div className="h-acc__panel">
                <div>
                  <div className="h-acc__inner">
                    <p className="h-acc__body">{s.body}</p>
                    <ul>{s.wins.map((w) => <li key={w}>{w}</li>)}</ul>
                    <div className="h-meta"><b>Tools</b> {s.tools.join(' · ')}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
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
      <p className="h-statement">Great content isn&rsquo;t made. It is researched, planned, produced, and analysed again
        and again into a repeatable format.</p>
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
        <Podcast />
        <Recommendations />
        <Services />
        <Statement />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
