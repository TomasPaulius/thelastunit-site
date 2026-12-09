# thelastunit.com — static site

Plain HTML/CSS/JS, no build step. Host: GitHub Pages. Domain: thelastunit.com (registered at Hostinger).

## Publish on GitHub Pages
1. Create a new public repo, e.g. `thelastunit-site`, and push this folder's contents to the `main` branch (files at the repo root, including `CNAME` and `.nojekyll`).
2. Repo → Settings → Pages → Source: "Deploy from a branch", Branch: `main` / `(root)` → Save.
3. Custom domain: `thelastunit.com` → Save. Tick "Enforce HTTPS" once it becomes available (can take up to an hour).

## DNS at Hostinger (hPanel → Domains → thelastunit.com → DNS / Nameservers)
Change ONLY these records. Do NOT touch MX, TXT (SPF/DKIM/verification) or any mail records, or email to hello@thelastunit.com will break.
- Delete any existing A / AAAA records for `@` that point to Hostinger hosting.
- Add 4 A records, name `@`: 185.199.108.153 · 185.199.109.153 · 185.199.110.153 · 185.199.111.153
- CNAME, name `www`, value: `<your-github-username>.github.io`

## After launch
- Submit https://thelastunit.com/sitemap.xml in Google Search Console (verify with a DNS TXT record) and Bing Webmaster Tools.
- Send one real test through the analysis form and check hello@thelastunit.com (and spam).
- Check the share preview: https://www.opengraph.xyz/ and LinkedIn Post Inspector.

## Notes
- Photos are WebP in `img/`; fonts are self-hosted in `fonts/`. If old `img/*.jpg` files are still in this folder, delete them before pushing (they are no longer used).
