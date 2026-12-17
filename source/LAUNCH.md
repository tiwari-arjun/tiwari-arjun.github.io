# Launch checklist: arjuntiwari.info.np

The website is finished in this folder. To put it online, do these in order.

## 1. Free the domain from the old repo (you)
Your old repo **driving-center** currently owns `arjuntiwari.info.np`
(that's why the domain shows the Katarbari page).
GitHub -> tiwari-arjun/driving-center -> Settings -> Pages -> Custom domain -> **Remove**.

## 2. Cloudflare DNS (you)
dash.cloudflare.com -> arjuntiwari.info.np -> DNS -> Records
- Delete the current `@` and `www` records.
- Add 4 `A` records, Name `@`, **DNS only (grey cloud)**:
  185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
- Add `CNAME`, Name `www`, Target `tiwari-arjun.github.io`, **DNS only (grey cloud)**.

## 3. Push (Claude does this when you say "push it")
This project replaces the old site in the `tiwari-arjun.github.io` repo.
The workflow in `.github/workflows/deploy.yml` builds and publishes on every push.

## 4. GitHub Pages settings (you, after the push)
tiwari-arjun.github.io repo -> Settings -> Pages
- Source: **GitHub Actions**
- Custom domain: `arjuntiwari.info.np` -> wait for "DNS check successful" -> tick **Enforce HTTPS**.

## 5. Google (you)
Search Console -> add `https://arjuntiwari.info.np/` -> submit `sitemap.xml` -> URL Inspection -> Request Indexing.

## Editing text later
All text: `src/content.js`. All colours: top of `src/styles.css`.
Preview locally: `npm run dev`. Build: `npm run build`.
