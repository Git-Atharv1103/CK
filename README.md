# Aanant Enterprises website

A responsive, data-driven static website for Aanant Enterprises. It uses plain HTML, CSS and JavaScript so it can be hosted on a static web host without a build system or dependency installation.

## Run locally

Requires Python 3.

```powershell
python server.py
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). The local server serves the pages at their clean routes and falls back to `index.html` for route refreshes.

## Build for production

```powershell
python build.py
```

The deployable static site is written to `dist/`. Configure the production host to rewrite clean page routes to `/index.html`, and replace the relative entries in `sitemap.xml` with absolute URLs on the production domain before launch.

## Included

- Home, About, Products, category pages, 86 catalogue product detail pages, Services, Our Work, Clients, Contact, Privacy Policy, Terms and a custom 404 page.
- Search and category filters, product-specific enquiries, gallery filters and an image lightbox.
- Responsive mobile navigation, reduced-motion support and accessible form labels and focus styles.
- Search metadata, Open Graph tags, robots file, sitemap and original SVG brand marks.

## Enquiries and deployment

The contact form validates name, mobile number, email, message and optional reference-file size. It opens WhatsApp with the enquiry prefilled; no form submission is stored or sent automatically. A selected reference file is not uploaded and must be attached in WhatsApp by the customer. Email delivery, database storage and secure file uploads require a separately configured backend and credentials.

Product photos, the brand emblem and client logos reference image assets on the live Aanant Enterprises website supplied for this project. These assets require internet access and will stop rendering if that source site removes or renames them. Product and client data lives in `data.js` and is based on the supplied live site. Confirm business address and GST details before launch because the live site and original brief contain conflicting values.

For static deployment, publish this directory to a host that supports clean URL rewrites to `/index.html` (for example, a static host with an SPA fallback rule). Update `sitemap.xml` with the production domain before launch.
