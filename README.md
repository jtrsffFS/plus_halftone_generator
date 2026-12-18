# F+S Plus Halftone Generator

A browser tool for generating plus-glyph halftone patterns. It is a static
React + Vite + Tailwind site: there is no server, database or secret to set up.

The code was exported from the original Figma Make build, which was hosted on
Figma Sites. Figma Sites is being retired in February 2027, so the site needs
to live in your own repository and on your own hosting. The steps below do that.

## What you need

- A GitHub account (GitLab or Bitbucket also work)
- An account with a static host: Vercel, Netlify, Cloudflare Pages or similar
- Only if you want to run it on your own computer: Node.js 22 and pnpm 10

## Deploy it under your own accounts

### 1. Get your own copy of the code

Either fork this repository on GitHub, or download it as a ZIP
(Code → Download ZIP) and push the contents to a new repository you own.

### 2. Import the repository into your host

In your host's dashboard, create a new project and pick the repository from
step 1. On Vercel this is Add New → Project → Import.

### 3. Check the build settings

Most hosts detect these automatically. If yours asks, use:

| Setting | Value |
| --- | --- |
| Install command | `pnpm install` |
| Build command | `pnpm run build` |
| Output directory | `dist` |
| Node.js version | 22 |
| Environment variables | none |

### 4. Deploy

Start the deploy. The build takes under a minute and the host gives you a URL.
From then on, every push to the main branch redeploys the site automatically.

### 5. Optional: add a custom domain

Add the domain in the host's project settings and create the DNS record it
shows you.

## Run it on your own computer

```bash
pnpm install
```

```bash
pnpm run dev
```

Then open http://localhost:8443. To produce the deployable files yourself, run
`pnpm run build`; the result is in `dist/`.

## Things to know

- **Use `vite.figma.config.ts`, not `vite.config.ts`.** The npm scripts already
  do. The Figma config resolves the `figma:asset/...` image imports the code
  uses, and the build fails without it.
- **Git LFS.** `.gitattributes` marks images for Git LFS, but the images in
  this repository are stored as ordinary files. If Git LFS is installed on your
  computer, either delete `.gitattributes` before your first commit or turn on
  Git LFS support in your host's project settings. Otherwise the logo image can
  come out broken.
- **Installing on macOS or Windows.** `pnpm-workspace.yaml` only lists Linux
  under `supportedArchitectures`, which is what build servers use. If
  `pnpm run dev` complains about a missing esbuild or rollup binary on your
  computer, add `current` to the `os` and `cpu` lists in that file and run
  `pnpm install` again. This has not been tested on a Mac or Windows machine.
- **The `.figma/` folder** holds Figma Make's own scripts and settings. Hosting
  elsewhere only needs `.figma/make/site.json` (page title and description) and
  `.figma/make/migrated-package-aliases.json`; leave both in place.
- **Search engines.** The site is set to `noindex` in `.figma/make/site.json`.
  Change `"index": false` to `true` there if it should be searchable.

## Where things are

| Path | What it is |
| --- | --- |
| `src/main.tsx` | Entry point |
| `src/app/App.tsx` | The app |
| `src/app/components/` | Halftone canvas, sidebar controls, SVG export |
| `assets/` | Logo images |
| `guidelines/Guidelines.md` | Design guidelines from the Figma Make project |
