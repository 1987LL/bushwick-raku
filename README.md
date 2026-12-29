# Raku in Bushwick website

Static HTML, CSS and vanilla JavaScript. No build step, no frameworks, no paid services. Works on Cloudflare Pages as is.

## Files
- `index.html` : all page text. Search for `EDIT:` comments.
- `styles.css` : design. Colors are the variables at the top.
- `script.js` : mobile menu and waiting-list form.
- `privacy.html` : privacy policy. Review it before launch.
- `assets/images/` : every photo. `favicon.svg`, `robots.txt`, `sitemap.xml`, `_headers` sit in the root.

## Before launch
1. **Replace `YOUR-DOMAIN.com`** with your real domain in `index.html`, `privacy.html`, `robots.txt` and `sitemap.xml` (use find and replace).
2. **Replace the placeholder photos** (see below). Replace `og-image.jpg` too: it is the preview shown when the link is shared.
3. Read `privacy.html` and change anything that does not match how you work.

## Deploy to Cloudflare Pages
1. Cloudflare dashboard: **Workers & Pages > Create > Pages > Upload assets**.
2. Name the project, then upload the **contents** of this folder (or the zip). `index.html` must sit at the top level, not inside a subfolder.
3. Click **Deploy**. You get `yourproject.pages.dev`.
4. Open the project, then **Custom domains > Set up a custom domain**. Enter your domain (for example `rakuinbushwick.com` and also `www.`). If the domain is on Cloudflare, DNS records are added for you. If an old record exists for the same name, delete it first.
5. Wait until the status says Active. Under **SSL/TLS > Edge Certificates**, turn on **Always Use HTTPS**.
6. To update the site later: **Deployments > Create new deployment**, then upload the folder again.

Git alternative: push this folder to GitHub, connect it in Pages, framework preset **None**, build command empty, output directory `/`. Each push redeploys.

## Updating the site
- **Photos:** overwrite the file with the same name (`hero.jpg`, `about.jpg`, `raku.jpg`, `copper.jpg`, `naked.jpg`, `obvara.jpg`, `saggar.jpg`, `gallery-01.jpg` to `gallery-06.jpg`, `og-image.jpg`). Keep JPG, resize to about 2000px on the long side, and compress under 300 KB. Gallery photos of any shape are cropped to fit. Also update each `alt` text in `index.html` to describe your photo.
- **Text:** edit `index.html`. Each section has an `EDIT:` comment.
- **Prices, duration, piece allowance, clay:** the *Workshop details* block in `#workshops`. Replace each "To be confirmed".
- **Workshop dates:** in `#upcoming`, delete the "Coming soon" line and use the commented `date-list` example.
- **Technique availability:** delete the "Planned offering" line once confirmed.
- **FAQ:** edit answers, or copy a `<details>` block to add a question.
- **Fonts:** the site uses fonts already on visitors' devices (Palatino/Georgia and Helvetica/Arial), so there is nothing to download. To use your own, add `@font-face` rules to `styles.css` and change `--serif` / `--sans`.

## Connect the waiting-list form
The form does not send anything until you connect it, and it never shows a success message on its own. Until then it tells visitors nothing was sent and offers an email link.

**Easiest:** create a free form at Formspree (or Web3Forms), copy its form URL, and paste it into `data-endpoint=""` on the `<form id="waiting-list">` in `index.html`. Web3Forms also needs its public access key as an extra hidden input, which it designs to be public. Never paste a secret key into any file here.

**On Cloudflare:** a Pages Function can receive the form and call an email service, keeping the secret key in the project's encrypted environment variables. Functions need a Git or Wrangler deployment, not drag-and-drop upload. Add Cloudflare Turnstile for spam protection if bots become a problem. The form already includes a hidden honeypot field.
