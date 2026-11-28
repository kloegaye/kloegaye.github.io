// Kloe Gaye portfolio - homepage.
//
// Minimal, light editorial layout: grainy off-white page, large serif
// headline, quiet side navigation, and work shown as plain tiles with a
// "Title / detail" caption underneath. Self-contained: no design-system
// components, so the dark design-system styles used by the other pages
// don't apply here. Styles live in src/home.css (all scoped to .h-*).

import { HIGHLIGHTS, ICRC_VIDEOS, REELS } from '../data.jsx';

const { useState, useEffect, useRef } = React;

const EMAIL = 'kloegayem@gmail.com';
const SPOTIFY_URL = 'https://open.spotify.com/show/033LR0sDePGK4ooQQHcmMY';
const POLITIS_YT_URL = 'https://youtube.com/playlist?list=PLYTiZTRo_jY4';

const SECTIONS = [
  ['Work', 'work'],
  ['About', 'about'],
  ['Podcast', 'podcast'],
  ['Services', 'services'],
  ['Contact', 'contact'],
];
const PAGES = [
  ['Projects', '/projects.html'],
  ['UGC', '/ugc.html'],
  ['CV', '/cv.html'],
];
const SOCIALS = [
  ['LinkedIn', 'https://www.linkedin.com/in/kloegaye/'],
  ['Email', `mailto:${EMAIL}`],
  ['Instagram', 'https://www.instagram.com/kloegaye'],
  ['YouTube', 'https://www.youtube.com/@kloegaye2893'],
];

/* ------------------------------------------------------------------ *
 * Small shared pieces
 * ------------------------------------------------------------------ */

function PlayIcon() {
  return (
    <span className="h-play" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
    </span>
  );
}

/* "Title / detail" line under every tile */
function Caption({ title, detail }) {
  return (
    <div className="h-cap">
      <span className="h-cap__title">{title}</span>
      {detail && <><span className="h-cap__sep">/</span><span className="h-cap__detail">{detail}</span></>}
    </div>
  );
}

function TextLink({ href, children, external }) {
  return (
    <a className="h-link" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}<span className="h-link__arrow" aria-hidden="true">&rarr;</span>
    </a>
  );
}

function SectionHead({ label, title, lede }) {
  return (
    <div className="h-head">
      {label && <div className="h-label">{label}</div>}
      {title && <h2 className="h-h2">{title}</h2>}
      {lede && <p className="h-lede">{lede}</p>}
    </div>
  );
}

/* Play/pause on keyboard for role="button" tiles */
const onKey = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };

/* ------------------------------------------------------------------ *
 * Tiles
 * ------------------------------------------------------------------ */

/* Image tile that links somewhere */
function LinkTile({ href, image, alt = '', ratio = '4 / 3', title, detail, external }) {
  return (
    <a className="h-tile" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      <div className="h-media" style={{ aspectRatio: ratio }}>
        <img src={image} alt={alt} loading="lazy" />
      </div>
      <Caption title={title} detail={detail} />
    </a>
  );
}

/* Google Drive video: thumbnail first, Drive's player on click */
function DriveTile({ driveId, ratio = '4 / 3', title, detail, label }) {
  const [open, setOpen] = useState(false);
  const [thumbOk, setThumbOk] = useState(true);
  return (
    <div className="h-tile">
      <div className={`h-media${open ? ' is-playing' : ''}`} style={{ aspectRatio: ratio }}
        {...(open ? {} : { role: 'button', tabIndex: 0, 'aria-label': `Play ${label || title}`, onClick: () => setOpen(true), onKeyDown: onKey(() => setOpen(true)) })}>
        {open ? (
          <iframe src={`https://drive.google.com/file/d/${driveId}/preview`} title={label || title}
            allow="autoplay; fullscreen" allowFullScreen />
        ) : (
          <>
            {thumbOk && (
              <img src={`https://drive.google.com/thumbnail?id=${driveId}&sz=w800`} alt="" loading="lazy"
                referrerPolicy="no-referrer" onError={() => setThumbOk(false)} />
            )}
            <PlayIcon />
          </>
        )}
      </div>
      {title && <Caption title={title} detail={detail} />}
    </div>
  );
}

/* Self-hosted video: poster still, click to play with sound, one at a time */
function VideoTile({ src, poster, ratio = '9 / 16', title, detail, label }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      document.querySelectorAll('.h-media video').forEach((o) => { if (o !== v) o.pause(); });
      v.play();
    } else v.pause();
  };
  return (
    <div className="h-tile">
      <div className={`h-media${playing ? ' is-playing' : ''}`} style={{ aspectRatio: ratio }}
        role="button" tabIndex={0} aria-label={`${playing ? 'Pause' : 'Play'} ${label || title}`}
        onClick={toggle} onKeyDown={onKey(toggle)}>
        <video ref={ref} src={src} poster={poster} preload="none" playsInline
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); if (ref.current) ref.current.currentTime = 0; }} />
        <PlayIcon />
      </div>
      {title && <Caption title={title} detail={detail} />}
    </div>
  );
}

/* YouTube: thumbnail first, YouTube's player on click */
function YouTubeTile({ id, title, detail, label }) {
  const [open, setOpen] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  const fallback = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  return (
    <div className="h-tile">
      <div className={`h-media${open ? ' is-playing' : ''}`} style={{ aspectRatio: '16 / 9' }}
        {...(open ? {} : { role: 'button', tabIndex: 0, 'aria-label': `Play ${label || title}`, onClick: () => setOpen(true), onKeyDown: onKey(() => setOpen(true)) })}>
        {open ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={label || title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <>
            {thumb && (
              <img src={thumb} alt="" loading="lazy"
                onLoad={(e) => { if (e.currentTarget.naturalWidth <= 120) setThumb(fallback); }}
                onError={() => setThumb((t) => (t !== fallback ? fallback : null))} />
            )}
            <PlayIcon />
          </>
        )}
      </div>
      <Caption title={title} detail={detail} />
    </div>
  );
}

/* A reel from the UGC ads list: local file or Drive */
function ReelTile({ r }) {
  return r.driveId
    ? <DriveTile driveId={r.driveId} ratio="9 / 16" title={r.title} detail={r.stat} label={typeof r.title === 'string' ? r.title : 'UGC ad'} />
    : <VideoTile src={`/reels/${r.slug}.mp4`} poster={`/reels/${r.slug}.jpg`} title={r.title} detail={r.stat || 'Meta Ads'} label="UGC ad" />;
}

/* Two staggered columns (items alternate left/right), single column on phones */
/* `heights` (optional): each item's height relative to its width, so items
 * go into whichever column is shorter and the two stay level. */
function Masonry({ children, heights }) {
  const items = React.Children.toArray(children);
  const cols = [[], []];
  const total = [0, 0.15]; // right column starts slightly lower, staggered
  items.forEach((it, i) => {
    const c = heights ? (total[0] <= total[1] ? 0 : 1) : i % 2;
    cols[c].push(it);
    total[c] += (heights ? heights[i] : 1) + 0.12; // + caption and gap
  });
  return (
    <>
      <div className="h-masonry">
        {cols.map((c, i) => <div key={i} className="h-masonry__col">{c}</div>)}
      </div>
      <div className="h-stack">{items}</div>
    </>
  );
}

/* ------------------------------------------------------------------ *
 * Navigation
 * ------------------------------------------------------------------ */

function useActiveSection() {
  const [active, setActive] = useState('work');
  useEffect(() => {
    const els = SECTIONS.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = els[0] && els[0].id;
      els.forEach((el) => { if (el.getBoundingClientRect().top <= line) current = el.id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = els[els.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  return active;
}

function Nav() {
  const active = useActiveSection();
  return (
    <>
      <a className="h-name" href="#top">Kloe Gaye</a>
      <a className="h-corner" href={`mailto:${EMAIL}`}>Book a call</a>

      {/* Desktop: quiet list on the left */}
      <nav className="h-side" aria-label="Sections">
        <ul>
          {SECTIONS.map(([l, id]) => (
            <li key={id}><a href={`#${id}`} className={active === id ? 'is-active' : ''}>{l}</a></li>
          ))}
        </ul>
        <ul className="h-side__pages">
          {PAGES.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}
        </ul>
      </nav>

      {/* Phones/tablets: one row along the top */}
      <header className="h-top">
        <nav aria-label="Sections">
          {SECTIONS.map(([l, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''}>{l}</a>
          ))}
          <span className="h-top__div" aria-hidden="true" />
          {PAGES.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
        </nav>
      </header>
    </>
  );
}

/* ------------------------------------------------------------------ *
 * Sections
 * ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="top" className="h-hero">
      <h1 className="h-h1">I am Kloe Gaye. I make content people remember.</h1>
      <div className="h-facts">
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
          <p>Lead roles in 2027,{' '}<br />Freelance clients</p>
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
  { kind: 'link', href: '/ugc.html', image: '/images/work-ugc.jpg', ratio: '4 / 5',
    title: 'The UGC program that converts', detail: 'UGC · Paid social 2025–26' },
  drive(hl1.driveId, hl1.brand, 'UGC', '4 / 3'),
  reel(ad1),
  drive('1m0v0k5OKd916_QOnTlxrI48tGTqqJxkF', 'Open Relationship', 'Promo'),
  { kind: 'link', href: 'https://www.instagram.com/ling_app/', external: true, image: '/images/work-organic-heart.jpg', ratio: '1 / 1',
    title: '+200% market share, all organic', detail: 'Organic social · Ling 2024–26' },
  drive(hl2.driveId, hl2.brand, 'UGC', '4 / 3'),
  reel(ad2),
  drive('1UaioB_3Wp04DH1DvXOt76FQLBUJSyEmH', 'The Art of Chiang Mai Cafes', 'Short-form video'),
  { kind: 'link', href: 'https://www.tiktok.com/@icrc', external: true, image: '/images/work-icrc-tiktok.jpg', ratio: '1 / 1',
    title: 'The ICRC’s global TikTok task force', detail: 'Social · Nonprofit 2021–23' },
  drive(ic1, 'ICRC', 'TikTok'),
  drive('183AqegbGw2oTF0EVqGpNmjO-2JT8OyIQ', 'Brain Stacking', 'Short-form video'),
  reel(ad3),
  drive(hl3.driveId, hl3.brand, 'UGC', '4 / 3'),
  drive('1k8vSWd41CGDBmRNBTbEi6lF0oJhoDUjt', 'Chiang Mai Rent', 'Short-form video'),
  drive(ic2, 'ICRC', 'TikTok'),
  drive('166q2793ZcwUvwxJy88Byr6TAtKtMy-ED', 'Note A Book', 'Short-form video'),
  reel(ad4),
  drive('1Fy-UB5yxyrVIs3E7zR7DigBO-eJOllJk', 'Book Embosser', 'Short-form video'),
  { kind: 'link', href: 'https://apps.apple.com/gb/app/language-learning-with-ling/id1403783779', external: true, image: '/images/work-aso.png', ratio: '4 / 5',
    title: 'Two markets, found in the stores', detail: 'App Store Optimization · Ling 2024–26' },
  drive(ic3, 'ICRC', 'TikTok'),
  drive('1cLpYWMAir_GuFGrPeEhUbANfFrltZiSH', 'Lankinsen', 'Short-form video'),
  drive(ic4, 'ICRC', 'TikTok'),
  { kind: 'youtube', id: 'rjpmPK3ATEc', title: 'Tagalog Tea Time, produced end to end', detail: 'Podcast · Ling' },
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
          <img src="/images/kloe.jpg" alt="Headshot of Kloe Gaye smiling" />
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
      'Promoted twice in two years at Ling, from content creator to team lead.',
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

function Footer() {
  return (
    <footer className="h-footer">
      <span className="h-footer__mark" aria-hidden="true" />
      <span className="h-footer__copy">&copy; 2026 Kloe Gaye</span>
      <nav aria-label="Elsewhere">
        {SOCIALS.map(([l, h]) => (
          <a key={l} href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l}</a>
        ))}
      </nav>
    </footer>
  );
}

export function Home() {
  return (
    <div className="h-page">
      <Nav />
      <main className="h-main">
        <Hero />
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
