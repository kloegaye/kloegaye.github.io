// Kloe Gaye - personal projects page (projects.html).
//
// Same light, minimal look as the homepage (src/home.css + src/home/ui.jsx).
// Spoken word pieces and advocacy posts use Instagram's official embed
// (blockquote + embed.js); without the script they fall back to plain links.

import './ds/tokens/fonts.css';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import './home.css';
import { EMAIL, SPOTIFY_URL, POLITIS_YT_URL, SectionHead, TextLink, LinkTile, Nav, Footer } from './home/ui.jsx';

const BOOKS = [
  { title: 'naked.', subtitle: 'the ugly parts of you', kind: 'Poems and prose', cover: '/images/book-naked.jpg',
    blurb: 'My debut collection: poems, phone notes written in traffic and scribbles from the margins of school notebooks, charting a healing journey.' },
  { title: 'when i knew it was over', kind: 'Novel', cover: '/images/book-when-i-knew-it-was-over.jpg',
    blurb: 'My first novel, written, designed and published independently.' },
];

const FEATURES = [
  { outlet: 'Candy Magazine', year: '2021',
    title: 'This 22-year-old author published her own book, here’s how she did it',
    href: 'https://www.candymag.com/features/how-this-22-year-old-writer-published-her-own-book-a00306-20210820-lfrm' },
  { outlet: 'Preview Magazine', year: '2021',
    title: 'Here’s how this 22-year-old Filipina self-published her book',
    href: 'https://www.preview.ph/culture/naked-bunny-post-publishing-a00268-20210706-lfrm' },
];

const POEMS = [
  'https://www.instagram.com/p/DY8pXQexhVC/',
  'https://www.instagram.com/p/Dck22U2Rrpx/',
  'https://www.instagram.com/p/DUKVwjKEbcY/',
];

const ADVOCACY = [
  'https://www.instagram.com/p/Ddit_KmEvKg/',
  'https://www.instagram.com/p/DdEljvHEpfP/',
  'https://www.instagram.com/p/DbOHtYHkjsh/',
];

function InstagramEmbed({ url }) {
  return (
    <div className="h-embed">
      <blockquote className="instagram-media" data-instgrm-permalink={url} data-instgrm-version="14"
        style={{ margin: 0, width: '100%', minWidth: 0, maxWidth: '100%' }}>
        <a href={url} target="_blank" rel="noopener noreferrer">View on Instagram</a>
      </blockquote>
    </div>
  );
}

function loadScript(src) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement('script');
  s.src = src;
  s.async = true;
  document.body.appendChild(s);
}

function Projects() {
  React.useEffect(() => {
    if (window.instgrm) window.instgrm.Embeds.process();
    else loadScript('https://www.instagram.com/embed.js');
  }, []);

  return (
    <div className="h-page">
      <Nav page="/projects.html" />
      <main className="h-main">
        <section id="top" className="h-hero">
          <h1 className="h-h1">Outside the day job, I write, perform and speak up.</h1>
          <p className="h-lede h-lede--hero">
            The work I make for myself: books I wrote and published on my own, poems I perform,
            causes I speak up for, and a podcast I host.
          </p>
        </section>

        <section id="books" className="h-section h-section--first">
          <div className="h-label">Self-published works</div>
          <div className="h-grid h-grid--3 h-books">
            {BOOKS.map((b) => (
              <article key={b.title} className="h-tile">
                <div className="h-media" style={{ aspectRatio: '440 / 690', cursor: 'default' }}>
                  <img src={b.cover} alt={`Cover of ${b.title} by Kloe Gaye`} loading="lazy" />
                </div>
                <div className="h-cap">
                  <span className="h-cap__title">{b.title}</span><span className="h-cap__sep">/</span><span className="h-cap__detail">{b.kind}</span>
                </div>
                {b.subtitle && <p className="h-book__sub">{b.subtitle}</p>}
                <p className="h-lede">{b.blurb}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="press" className="h-section">
          <div className="h-label">As featured in</div>
          <div className="h-grid h-grid--3 h-press">
            {FEATURES.map((f) => (
              <a key={f.href} className="h-press__item" href={f.href} target="_blank" rel="noopener noreferrer">
                <span className="h-press__title">&ldquo;{f.title}&rdquo;</span>
                <span className="h-cap"><span className="h-cap__title">{f.outlet}</span><span className="h-cap__sep">/</span><span className="h-cap__detail">{f.year}</span></span>
                <span className="h-link">Read the feature<span className="h-link__arrow" aria-hidden="true">&rarr;</span></span>
              </a>
            ))}
          </div>
        </section>

        <section id="spoken-word" className="h-section">
          <div className="h-label">Spoken word poetry</div>
          <div className="h-grid h-grid--3 h-embeds">
            {POEMS.map((u) => <InstagramEmbed key={u} url={u} />)}
          </div>
        </section>

        <section id="advocacy" className="h-section">
          <div className="h-label">Causes I speak up for</div>
          <div className="h-grid h-grid--3 h-embeds">
            {ADVOCACY.map((u) => <InstagramEmbed key={u} url={u} />)}
          </div>
        </section>

        <section id="podcast" className="h-section">
          <SectionHead label="The podcast" title="My own show, Politis"
            lede="The show where we talk about the language of politics and the politics of language. Booked, recorded, edited and shipped by me." />
          <div className="h-grid h-grid--3">
            <LinkTile href={SPOTIFY_URL} external image="/images/politis-cover.jpg" alt="Politis podcast cover art"
              ratio="1 / 1" title="Politis" detail="Listen on Spotify" />
          </div>
          <div className="h-after h-after--row">
            <TextLink href={SPOTIFY_URL} external>Listen on Spotify</TextLink>
            <TextLink href={POLITIS_YT_URL} external>Watch on YouTube</TextLink>
          </div>
        </section>

        <section className="h-section h-section--tight">
          <div className="h-after h-after--row">
            <TextLink href="/">See my work</TextLink>
            <TextLink href={`mailto:${EMAIL}`}>Get in touch</TextLink>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Projects />);
