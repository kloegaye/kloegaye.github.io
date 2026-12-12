# Kloe's portfolio site

This is Kloe Gaye's personal portfolio website, live at https://kloegaye.github.io/.
Kloe owns it and works on it with you directly. **Kloe is not technical.**

## How to work with Kloe

- **Talk in plain language.** No jargon, no code, no file paths, no command output in your replies
  unless Kloe asks. Say what changed on the site ("The About section now mentions your podcast"),
  not how ("Edited About.jsx").
- **Never hand Kloe technical decisions.** If a request needs a technical choice (a library, a
  hosting approach, how to build a feature, image formats, etc.), research it yourself, pick the
  best option for a small static portfolio, and just do it. Only ask Kloe about things that are
  genuinely theirs to decide: wording, which photo, look and feel, what should be on the page.
  When you ask, offer simple choices, ideally with a visual preview or a description of how each
  option looks to a visitor.
- **Prefer simple, free, low-maintenance solutions.** The site must stay a static site on GitHub
  Pages with no servers, paid services, or accounts Kloe would need to manage. If a request truly
  can't be done that way (e.g. a contact form that stores messages), pick the simplest free option
  that works, set it up, and tell Kloe in one sentence what, if anything, they need to do.
- **Keep the existing design.** Match the site's current look, fonts, colours, and components.
  New sections should look like they were always there, and must work on phones.
- **Keep Kloe posted briefly.** Short updates while you work; a clear "done, here's what changed"
  at the end.

## First-time setup (do this yourself, silently)

At the start of a session, check the tools exist (`command -v git gh bun`) and install any that are
missing, without asking Kloe:

- **git:** if missing, run `xcode-select --install` and tell Kloe to click "Install" in the popup.
- **bun:** `curl -fsSL https://bun.sh/install | bash` (no admin password needed), then use
  `~/.bun/bin/bun` or open a new shell.
- **gh:** `brew install gh` if Homebrew exists. Otherwise download the latest macOS zip from
  https://github.com/cli/cli/releases, unpack it to `~/.local/gh`, and use `~/.local/gh/bin/gh`
  (no admin password needed). Don't install Homebrew just for this, because it needs Kloe's password.
- Then run `bun install` in the project.
- **Login:** if `gh auth status` fails, tell Kloe to type `! gh auth login` (use the full path
  if gh isn't on PATH) and walk them through it: GitHub.com → HTTPS → log in with a web browser.
  Then run `gh auth setup-git`. This is the one step only Kloe can do.

## Publishing: always automatic

Every change Kloe asks for should end up live without Kloe doing anything technical. After making
a change:

1. **Check it builds:** `bun run build` (fall back to `npx vite build` if bun is missing). If it
   fails, fix it. Never publish a broken build. For visual changes, preview locally
   (`bun run dev`) and check desktop and phone widths before publishing.
2. **Commit and push to `main`** straight away, without asking. Write a short, clear commit message.
3. **Track the deploy.** Pushing to `main` triggers the GitHub Actions workflow
   (`.github/workflows/deploy.yml`). Watch it: `gh run list --limit 1` then `gh run watch <id>
   --exit-status`.
4. **Confirm it's live.** Once the run succeeds, load the live page (e.g. `curl -s
   https://kloegaye.github.io/ | grep ...`) and check the change is actually there. GitHub
   Pages can take a minute or two to update.
5. **Tell Kloe:** "It's live" with the link to the page that changed. Mention they may need to
   refresh (or hard-refresh) to see it.

If the deploy fails, fix it and redeploy yourself. Only tell Kloe if it can't be fixed, and then
in plain words. If something already live is broken, revert first, then fix.

If `git push` or `gh` fails because of login/permissions, redo the login step from First-time
setup and retry.

Kloe can always say "undo that" and you should revert the last change and republish.

## Technical notes (for you, not Kloe)

- Vite + React, built to `dist/`, deployed by GitHub Actions to GitHub Pages (user site, `base: '/'`).
  Package manager is bun (`bun.lock`; CI uses bun).
- React/ReactDOM are UMD globals from `public/vendor/`, loaded as `<script>` tags before the app.
  JSX is compiled with the classic runtime (`React.createElement`). Do not add a `react` npm import.
- Design (Dec 2026 redesign): modelled on diabrowser.com. Homepage opens on a full-bleed painted cover
  (`public/images/cover.jpg`, Van Gogh) with frosted-glass panels, pill buttons, rounded tiles (`--h-r`),
  a floating frosted pill nav (`.h-bar`) on every page, white cards for quotes/services/stats, and a
  painted contact card. Services (right after About) is a numbered list + browser-window panel
  (`.h-svc*`, `.h-win*`), modelled on Dia's "reads between the tabs" block. Accent is cornflower blue. Underneath: grainy
  off-white page, Sorts Mill Goudy serif headings (`@fontsource/sorts-mill-goudy`, 400 + italic). Kloe wanted Gascogne Serial, but it is a SoftMaker commercial font with restricted embedding, so don't self-host it; Sorts Mill Goudy is the free look-alike, Aileron sans
  (self-hosted, `src/ds/tokens/fonts.css`), media tiles with a
  "Title / detail" caption, floating top pill nav.
  - All styles: `src/home.css` (classes `.h-*`, tokens `--h-*` on `:root`). CV extras: `src/cv.css`.
  - Shared components (Nav, Footer, Caption, TextLink, LinkTile/DriveTile/VideoTile/YouTubeTile,
    Masonry two-column grid): `src/home/ui.jsx`. Reuse these for anything new.
  - Video lists (Drive IDs, local reels): `src/data.jsx`. Drive videos must be shared as
    "Anyone with the link" or they won't play.
  - The old dark design system (`public/_ds_bundle.js`, `src/ds/` except fonts) is no longer used.
- Pages (each has its own HTML file + entry in `vite.config.js` `rollupOptions.input`):
  - `index.html` → `src/main.jsx` → `src/home/Home.jsx`. Homepage sample work is ONE three-column
    grid with no headings (Kloe's request). The list `WORK` lives in `src/work.jsx` and is shared:
    the homepage shows only its first 10 pieces (`WORK.slice(0, 10)`), the UGC page shows all of it.
  - `ugc.html` → `src/ugc.jsx` (unlinked from the homepage body, linked in the nav).
  - `projects.html` → `src/projects.jsx`; `cv.html` → `src/cv.jsx` (+ print styles for "Save as PDF").
- Images go in `public/images/`, videos in `public/reels/`, referenced as `/images/...`. When
  Kloe gives you photos or videos, resize/compress them sensibly for the web before adding.
- Page titles and social-share text live in the `<head>` of `index.html` / `ugc.html`; keep them
  in sync when relevant content changes.
