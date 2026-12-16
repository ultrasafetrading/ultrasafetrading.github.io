# Ultra Safe Trading LLC Website

Responsive Bootstrap 5 multi-page starter website.

## Pages
- index.html — Home
- about.html — About
- services.html — Services
- products.html — Products
- blog.html — Blog
- contact.html — Contact

## Run locally
Open `index.html` in a browser. Bootstrap, Font Awesome and Google Fonts are loaded from CDNs, and photo assets use remote Unsplash image URLs, so an internet connection is needed for those resources.

## Before publishing
1. Replace the stylized text mark with your approved transparent company logo.
2. Replace starter stock photos with your own licensed company / equipment photos.
3. Connect the contact form in `contact.html` to your real form handler (the current form is a front-end demo and does not send email).
4. Update product listings and blog articles with confirmed live information.
5. Test contact details, links, mobile navigation and all pages on your hosting environment.

All shared styles are in `assets/css/style.css`; interactions are in `assets/js/main.js`.

## Latest branding update
- Added the supplied Ultra Safe symbol logo to the navigation and footer on all six pages.
- Added a branded full-screen preloader that fades away after the page loads, with a 7-second failsafe.
- Added a custom wide homepage hero visual showing a branded IT collection van, a sales representative and IT equipment.
- The generated hero artwork and supplied logo are stored locally in `assets/images/`.

## Supplier registration and enquiry popups
- Added `supplier.html` with a dedicated supplier registration form for company details, primary contact, supply categories, capacity, company profile and optional catalogue attachment.
- Added a shared Quick Enquiry modal to every page. It opens automatically once per browser session after a short delay; the header Quick Enquiry button can reopen it.
- The forms are front-end demos until connected to your preferred submission endpoint. File uploads require a secure server-side upload handler; a static HTML page cannot safely store or forward attachments by itself.


## Premium navigation and Google Apps Script
- Services navigation is now a horizontal desktop mega menu with centered service icons and a responsive two-column touch menu on mobile.
- Applied a refined navy, teal and champagne accent palette with premium shadows, hover states and responsive spacing.
- Added jQuery 3.5.1 and the supplied Apps Script AJAX POST handler to every page and every form. Form fields are sent using serialize(); file attachments are not transmitted by serialize() and need a separate secure upload endpoint.
- Seven pages: Home, About, Services, Products, Blog, Being a Supplier and Contact.


## Premium navigation update
- Added a responsive horizontal Services mega menu to every page, with centered service icons on desktop and touch-friendly expandable rows on mobile.
- Added links for IT Scrap Buying, IT Asset Management, Responsible Recycling and Office Clearance.
- Refined premium navy, teal and white styling, hover states, spacing and mobile breakpoints.
- Repaired the shared navigation markup and JavaScript page initialization.
