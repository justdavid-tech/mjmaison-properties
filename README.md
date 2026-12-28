# MJMaison Properties
Needs Node 18+ (20+ recommended).

    npm install
    npm run dev      # local site
    npm run build    # output in dist/

## Folders
src/components, pages, layouts, data. Entry: src/main.jsx, routes: src/App.jsx.

## Editing
- Contacts, licence, email, address, map, shared photos: src/data/company.js
- Listings and prices: src/data/properties.js (add a make(...) entry; slug must be unique)
- Services, testimonials, articles: the other files in src/data
- Page text: src/pages. Colours and fonts: src/index.css
- Your own photos: put them in public/images and use "/images/name.jpg"

## Enquiry form
Opens WhatsApp with the details filled in; the visitor presses send. Change the number (formWhatsApp) in src/data/company.js.

## Set up the dashboard (once)
1. Create a project at supabase.com. In SQL Editor, run all of supabase.sql.
2. Authentication > Users > Add user (your email and a strong password). Turn off new user sign-ups.
3. In SQL Editor run: insert into public.admins select id from auth.users where email='YOUR EMAIL';
4. Copy .env.example to .env. Add the project URL and the anon (publishable) key. Never the service_role key.
5. Run npm install, npm run dev, then open /dashboard.
Changes show on the website after a page reload. Demo content of a type disappears once you publish your first item of that type.

## Going live
- Deploy to Vercel or Netlify and add the same VITE_ variables there, then redeploy.
- Meta tags, sitemap and robots.txt use your Vercel address automatically. vercel.app addresses are marked noindex. With your own domain, set VITE_SITE_URL=https://yourdomain.com and redeploy.
- For analytics, create a Google Analytics 4 property and set VITE_GA_ID.
- Test on real phones: menu, filters, forms, WhatsApp, photo upload, every link.
- Replace demo content and sample testimonials, confirm licence and award claims, and have a lawyer review the legal pages.

## Enquiries, previews and sitemap
- Run supabase-update-enquiries.sql once. Enquiries then appear in the dashboard.
- On Vercel, /api builds the sitemap and per-listing link previews from published dashboard items (not demo content).
- Google Search Console: set VITE_GOOGLE_VERIFICATION to the meta tag code and redeploy (needs a public, indexable domain).
