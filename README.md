# Hastkaar website

    npm install
    npm run dev       # local preview
    npm run build     # production build in /dist

## Before launch
1. Fill every TODO in `src/content.js` (phone, email, location, WhatsApp, products, form endpoint).
2. Put photos in `public/images/` and set each product's `image` (e.g. '/images/saree.jpg'). Compress to under 300 KB each.
3. Replace the placeholder blocks on Home and Craft with real photos.
4. Create a free form at formspree.io and paste its URL into `formEndpoint`.
5. Deploy: connect the repo to Vercel or Netlify (build `npm run build`, output `dist`). Deep links work through `vercel.json` and `public/_redirects`.
6. Add a sitemap.xml with the final domain.

Colours and the type scale are the variables at the top of `src/styles.css`.
