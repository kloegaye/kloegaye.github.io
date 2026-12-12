// The sample-work grid, shared by the homepage (first four rows only) and
// the UGC page (all of it). Drive videos must be shared as "Anyone with the
// link" to play.

import { HIGHLIGHTS, ICRC_VIDEOS, REELS } from './data.jsx';
import { LinkTile, DriveTile, VideoTile, YouTubeTile } from './home/ui.jsx';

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

export const WORK = [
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

export const ratioHeight = (w) => { const [a, b] = (w.ratio || '16 / 9').split('/').map(Number); return b / a; };

export function WorkItem({ w }) {
  if (w.kind === 'link') return <LinkTile {...w} />;
  if (w.kind === 'video') return <VideoTile src={`/reels/${w.slug}.mp4`} poster={`/reels/${w.slug}.jpg`} ratio={w.ratio} title={w.title} detail={w.detail} label={w.label} />;
  if (w.kind === 'youtube') return <YouTubeTile id={w.id} title={w.title} detail={w.detail} label={w.title} />;
  return <DriveTile driveId={w.driveId} ratio={w.ratio} title={w.title} detail={w.detail} label={w.label || w.title} />;
}

