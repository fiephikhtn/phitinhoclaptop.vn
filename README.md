# Technology Class (Next.js, static export)

1. Install Node.js 18.18 or newer from https://nodejs.org
2. npm install
3. npm run dev      (test at http://localhost:3000)
4. npm run build    (creates the `out/` folder)
5. Upload everything INSIDE `out/` to `public_html` on your hosting (cPanel File Manager > Upload, or FTP).
   Back up your old index.html first; it will be replaced.

Edit lessons in `data/classes.js`. Store static image assets in `public/images/` and reference them from the site as `/images/filename.svg`. After any change, run `npm run build` and upload `out/` again.
