// Kloe Gaye portfolio - shared building blocks for every page: navigation,
// footer, captions, links and the click-to-play media tiles. Styles live in
// src/home.css (all classes start with .h-).

const { useState, useEffect, useRef } = React;

const EMAIL = 'kloegayem@gmail.com';
const SPOTIFY_URL = 'https://open.spotify.com/show/033LR0sDePGK4ooQQHcmMY';
const POLITIS_YT_URL = 'https://youtube.com/playlist?list=PLYTiZTRo_jY4';

const SECTIONS = [
  ['Work', 'work'],
  ['About', 'about'],
  ['Services', 'services'],
  ['Podcast', 'podcast'],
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

/* "Book a call": opens an email to Kloe, and also copies her address and
 * shows it in a small note, for visitors with no mail app set up. */
function BookCall({ className, subject = 'Book a call', children = 'Book a call', tabIndex }) {
  const [shown, setShown] = useState(false);
  const timer = useRef(null);
  const onClick = () => {
    try { navigator.clipboard && navigator.clipboard.writeText(EMAIL).catch(() => {}); } catch (e) { /* ignore */ }
    setShown(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShown(false), 4000);
  };
  return (
    <>
      <a className={className} href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`} title={EMAIL} tabIndex={tabIndex} onClick={onClick}>{children}</a>
      {shown && ReactDOM.createPortal(
        <div className="h-toast" role="status">Email me at <b>{EMAIL}</b> <span>(copied)</span></div>, document.body)}
    </>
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
function Masonry({ children, heights, columns = 3 }) {
  const items = React.Children.toArray(children);
  const cols = Array.from({ length: columns }, () => []);
  // Starting heights: the 2nd column is pushed down by CSS for a staggered
  // look (~0.16 of a tile width); every later column starts a hair lower
  // still, so the first row still reads left to right in list order.
  const total = cols.map((_, i) => (i === 0 ? 0 : 0.16 + (i - 1) * 0.01));
  items.forEach((it, i) => {
    let c = i % columns;
    if (heights) c = total.indexOf(Math.min(...total)); // shortest column first
    cols[c].push(it);
    total[c] += (heights ? heights[i] : 1) + 0.15; // + caption and gap
  });
  return (
    <>
      <div className={`h-masonry h-masonry--${columns}`}>
        {cols.map((c, i) => <div key={i} className="h-masonry__col">{c}</div>)}
      </div>
      <div className="h-stack">{items}</div>
    </>
  );
}

/* ------------------------------------------------------------------ *
 * Navigation
 * ------------------------------------------------------------------ */

function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) return undefined;
    const els = SECTIONS.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = null;
      els.forEach((el) => { if (el.getBoundingClientRect().top <= line) current = el.id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = els[els.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [enabled]);
  return active;
}

/* `page`: 'home' (section links scroll, active one follows the scroll) or the
 * page's own path ('/ugc.html' etc.), which is then shown as active. */
function Nav({ page = 'home' }) {
  const home = page === 'home';
  const active = useActiveSection(home);
  const sec = (id) => (home ? `#${id}` : `/#${id}`);
  const cls = (on) => (on ? 'is-active' : '');
  return (
    <header className="h-bar h-noprint">
      <a className="h-bar__name" href={home ? '#top' : '/'}>Kloe Gaye</a>
      <nav className="h-bar__links" aria-label="Site">
        {SECTIONS.map(([l, id]) => (
          <a key={id} href={sec(id)} className={cls(active === id)}>{l}</a>
        ))}
        <span className="h-bar__div" aria-hidden="true" />
        {PAGES.map(([l, h]) => <a key={h} href={h} className={cls(page === h)}>{l}</a>)}
      </nav>
      <BookCall className="h-pill h-pill--dark h-bar__cta" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="h-footer h-noprint">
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

export { EMAIL, BookCall, SPOTIFY_URL, POLITIS_YT_URL, PlayIcon, Caption, TextLink, SectionHead, LinkTile, DriveTile, VideoTile, YouTubeTile, ReelTile, Masonry, Nav, Footer };
