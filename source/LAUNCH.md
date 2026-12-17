# arjuntiwari.info.np: how this site is published

The live site is the built files at the root of this repo (GitHub Pages, "deploy from branch: main").
This `source/` folder is the React code. Edit text in `src/content.js`, colours at the top of `src/styles.css`.

## Update the site
    cd source
    npm install          # first time only
    npm run dev          # preview at http://localhost:5173
    npm run publish      # builds and copies the site to the repo root
    # then commit + push the repo

## Connect the domain (still to do)
1. Free the domain: GitHub -> tiwari-arjun/driving-center -> Settings -> Pages -> Custom domain -> Remove.
2. Cloudflare -> arjuntiwari.info.np -> DNS: delete current `@` and `www` records, then add
   - 4 `A` records, Name `@`, DNS only (grey cloud): 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` www -> tiwari-arjun.github.io, DNS only (grey cloud)
3. Rename `source/CNAME.later` to `source/public/CNAME`, run `npm run publish`, commit + push.
4. GitHub -> this repo -> Settings -> Pages: wait for "DNS check successful", tick Enforce HTTPS.
5. Google Search Console: add https://arjuntiwari.info.np/, submit sitemap.xml, Request Indexing.
