# Technology Class (Next.js, static export)

1. Install Node.js 18.18 or newer from https://nodejs.org
2. npm install
3. npm run dev      (test at http://localhost:3000)
4. npm run build    (creates the `out/` folder)
5. Upload everything INSIDE `out/` to `public_html` on your hosting (cPanel File Manager > Upload, or FTP).
   Back up your old index.html first; it will be replaced.

Edit lessons in `data/classes.js`. Store static image assets in `public/images/` and reference them from the site as `/images/filename.svg`. After any change, run `npm run build` and upload `out/` again.

## Upload only the files that changed
    npm run build:changed   (builds, then copies new/changed files into out-changed/)
Upload the CONTENTS of out-changed/ to public_html (FileZilla or cPanel), then run:
    npm run deployed        (remembers what is now on the server)
The first run copies everything (nothing is remembered yet). Files listed in deleted-files.txt
no longer exist in the site; delete them on the server when you like.
If you ever want to re-upload everything, delete .deploy-manifest.json and run build:changed again.

## Open Graph (social share images)

Share previews (Facebook, Zalo, LinkedIn, X/Twitter, etc.) use the images in `public/images/og/`:

- `og-image.png` (1200×630) — primary `og:image` and Twitter card image
- `og-image.svg` — vector version, also listed under `og:image`

They are wired in `app/layout.js` (`openGraph.images` and `twitter.images`). To change the share image, replace these files (keep the same names and 1200×630 size), then run `npm run build` and re-upload `out/`. Social platforms cache previews — use their URL debuggers (e.g. the Facebook Sharing Debugger) to force a refresh after deploying.
