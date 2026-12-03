# Beautiful Landscaping — website

A plain HTML/CSS site. No build step, no plugins: upload the whole folder to any web host.

```
index.html      Home
services.html   Services + project process
gallery.html    Before/after photos
about.html      Owner story
contact.html    Free quote form + service-area map
thank-you.html  Shown after the form is sent
css/styles.css  All styling (colours at the top)
js/main.js      Mobile menu, form helpers
images/         Your photos go here
sitemap.xml, robots.txt
```

## 1. Fill in the placeholders

Search all files for `REPLACE` (in VS Code: Ctrl+Shift+F). Every one needs your real info or should be deleted.

| Placeholder | Where | What to put |
|---|---|---|
| `REPLACE-YOUR-DOMAIN.ca` | every page `<head>`, index.html schema, sitemap.xml, robots.txt | Your domain, e.g. `beautifullandscaping.ca` |
| `REPLACE@your-email.ca` / `[REPLACE] your email` | footers, contact page, schema | Your email |
| Hours `Mon–Sat 7am–7pm` | footers, contact page, schema `openingHoursSpecification` | Your real hours |
| `REPLACE-GOOGLE-REVIEW-LINK` | home Reviews section + every footer | Your "Ask for reviews" link (step 4) |
| `REPLACE-GOOGLE-BUSINESS-PROFILE-LINK` | home Reviews section, schema `sameAs` | Your profile's public Google Maps link |
| "Licensed & insured" / "Satisfaction guarantee" cards | index.html, Why choose us | **Keep only if true.** Otherwise delete the card. |
| Owner name, story, photo | about.html | Your own words |
| Snow removal details, north Edmonton neighbourhoods, response time | services.html, index.html, contact.html | Your details |

**Services:** all six from your brief are included. If you don't offer one (e.g. snow removal), delete it from `index.html`, `services.html`, the `<select>` on `contact.html` and the schema list in `index.html`.

## 2. Photos

**Stock photos (in place now):** the page banners and the six service photos are free stock photos from Unsplash. Their licence allows commercial use with no credit required. They load directly from Unsplash's image server, which automatically sends phones a smaller, compressed version.

| Spot | Unsplash photo ID |
|---|---|
| Home banner (in `css/styles.css`, `.hero`) | 1738193830098-2d92352a1856 |
| Services / Gallery / About banners | 1642541744624-7a2a89545a32 / 1784293449032-200db587788c / 1796152479674-01fb6dbe01ca |
| Design, Sod, Hardscaping | 1612806527197-42af2b64884a, 1734079692079-aae7e24a7035, 1761637823407-ef47925c2714 |
| Cleanup, Snow, Grading | 1779636489740-6077a4198be6, 1674049406206-83d38bd15c8a, 1785484267483-a61168355677 |

Over time, swap them for **your own job photos**. Real local work converts better than stock. Save your photo into `images/` and change that `<img src="https://images.unsplash.com/…">` to e.g. `src="images/service-sod.jpg"`. Do the same for the `url(...)` in `.hero` in the CSS. Also update the `alt="…"` text.

**Your photos only, never stock:** the Gallery, the home page's "Recent work" strip and the About photo show *your* work and *you*, so they stay as placeholders until you add real photos. Save them into `images/` with these names, and the green placeholder disappears automatically once the file exists:

- `project1-before.jpg` / `project1-after.jpg` … through `project6-…`
- `owner.jpg`

Keep each photo under ~300 KB (resize to 1200–2000px wide; https://squoosh.app is free). Fast pages rank better and load quickly on phones. Update the `alt="…"` text to describe each photo, e.g. "New sod lawn in Erin Ridge, St. Albert". That helps both accessibility and SEO.

## 3. Make the quote form deliver to your email

A static site can't send email by itself:

- **Netlify (easiest, free tier):** drag the folder onto app.netlify.com/drop. The form works as is, photo uploads included. Turn on email notifications under Site → Forms → Form notifications.
- **Other hosts:** use Formspree (or similar). Change `action="thank-you.html"` on contact.html to your Formspree URL and remove `data-netlify="true" netlify-honeypot="company-website"`. Formspree charges for file uploads.

Send yourself a test request after going live.

## 4. Connect Google Business Profile

1. **Add the website:** Google Business Profile → **Edit profile** → **Contact** → **Website** → paste your domain → Save.
2. **Get your review link:** in your profile, click **Ask for reviews** (or "Get more reviews") → **Copy link**. It looks like `https://g.page/r/XXXX/review`. Paste it everywhere `REPLACE-GOOGLE-REVIEW-LINK` appears.
3. **Get your profile link:** search your business on Google Maps → **Share** → copy the link. Paste it where `REPLACE-GOOGLE-BUSINESS-PROFILE-LINK` appears.
4. Put the review link in your follow-up texts/emails after each job. Asking right after the final walkthrough works best.

Google prohibits offering discounts or incentives for reviews and asking only happy customers ("review gating"). Send the link to everyone.

## 5. After launch

- Submit `https://yourdomain/sitemap.xml` in Google Search Console.
- Test the schema at https://search.google.com/test/rich-results.
- Keep name, phone and service areas **identical** on the site, Google profile and any directories.
