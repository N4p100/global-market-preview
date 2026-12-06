# SEO and AI search: what to do on launch day

Everything inside the pages is done: titles, descriptions, canonical links, schema.org data (company, dealer, import service, auction, every car), sitemaps, robots and llms.txt. These steps can only be done on the real domains, by whoever runs them.

## 0. Keep the working app pages

globalmarket.ge today is an app, not only a catalogue. These live pages are **not** redesigned and must keep working exactly as they are, at the same addresses: `admin.html` (staff add and edit cars), `add-car.html` (sellers add a car), `my-cars.html` and sign-in, `my-invoices.html`, `exchange.html`, `exchange-offers.html`, `auctions.html` (live bidding), `myauto-check.html`. The new design only replaces the public pages (home, cars, car, sold, compare, favorites, leasing, sell, about, contact, auction info). Its "შესვლა" and "რეგისტრაცია" buttons already point at the existing account pages.

## 1. Serve the files

- Each domain gets its own folder at its root: `seo/glob.ge/*` goes to glob.ge, `seo/globalmarket.ge/*` to globalmarket.ge, and `seo/globalauction.ge/*` to globalauction.ge (robots.txt, sitemap.xml, llms.txt).
- Do **not** copy the preview's root `robots.txt`. It says `Disallow: /`, which keeps the GitHub preview out of Google, and it would hide the real site the same way.
- Serve pages without `.html`. `/cars` must serve `cars.html`, and so on. The canonical links and sitemaps use these clean addresses.
- `/car?id=123` must serve `car.html`, and `/auction/lot?id=…` must serve `auction/lot.html`. Old shared links keep working this way.

## 2. Redirect old addresses (301, permanent)

Google has indexed the current site's addresses. Each old address needs a permanent redirect to its new page, or it loses its ranking.

| Old (live today) | New |
|---|---|
| globalmarket.ge/popular | /cars |
| globalmarket.ge/transit | /cars?loc=transit |
| globalmarket.ge/add-car | stays (the live seller form; not redirected) |
| globalmarket.ge/car?id=N | stays the same (served by car.html) |
| glob.ge/en/… | glob.ge/ (there is no English version yet) |
| glob.ge/about-us/ | /about |
| glob.ge/check-document/ | /documents |
| glob.ge/container-tracking/ | /tracking |
| glob.ge/customs-calculator/ | /customs |
| glob.ge/transportation-calculator/ | /transport |
| glob.ge/online-application/ | /call |
| glob.ge/dealer-page/ | /partner |
| glob.ge/privacy-policy/ | /privacy |
| glob.ge/career/, /contact/ | /career, /contact (same page, no trailing slash) |

Before launch, crawl the live sites once (Screaming Frog, or `site:globalmarket.ge` in Google) to find any addresses this table misses.

## 2b. Tracking and form entries on glob.ge

- The new glob.ge pages load glob.ge's own Google Tag Manager container (GTM-N23X67LZ), only when the address is glob.ge. Whoever runs the container must check its triggers: the old WordPress forms (Forminator) are gone. A sent form now pushes `form_submit` to the dataLayer, with the form's name in `form`.
- Today the WordPress call form stores entries in WordPress. On the new pages every glob.ge form opens a ready email to info@glob.ge instead. Before WordPress is switched off, export the old form entries if anyone still needs them.

## 3. Let AI search in (globalmarket.ge)

globalmarket.ge sits behind Cloudflare. Its managed robots.txt blocks AI crawlers today (GPTBot, ClaudeBot, PerplexityBot and others). Until that changes, ChatGPT, Claude and Perplexity cannot read the site or quote it.

Cloudflare dashboard → globalmarket.ge → Security → Bots: turn off "Block AI bots" and "Manage your robots.txt", so the site's own robots.txt from step 1 is the one served. This is an account setting, so the owner of the Cloudflare account has to change it.

## 4. Tell Google and Bing

- Google Search Console: add all three domains, submit each `sitemap.xml`, and request indexing for the home pages.
- Bing Webmaster Tools: import from Search Console. Bing's index also feeds ChatGPT search.
- After a week: check Search Console → Enhancements for "Vehicle listings" / product errors in the car data.

## 5. Cars in the sitemap (needs the server)

The static sitemaps list the 25 pages but not the ~245 cars, because cars change every hour. On the live server, add `/sitemap-cars.xml`, built from `gm_public_cars` (active and reserved cars, `https://globalmarket.ge/car?id=ID`, `lastmod` from `updated_at`). Then add a `Sitemap:` line for it to robots.txt. Sold cars should leave the sitemap. Their page already marks the offer as sold out, and a removed car's page tells search engines not to keep it.

## 6. Check after launch

- https://search.google.com/test/rich-results with one car page and the home page: the Car and AutoDealer data must show no errors.
- `curl -A GPTBot https://globalmarket.ge/robots.txt` must return the file from step 1, not Cloudflare's.
- Ask ChatGPT and Perplexity (with search on) "მანქანის ჩამოყვანა ამერიკიდან ფასი" and "Global Market Tbilisi cars". Compare again after 4–6 weeks.
