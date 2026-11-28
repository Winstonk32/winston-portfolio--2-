# Winston's Portfolio

Static site: HTML, CSS and JavaScript. No build step.
Pages: `index.html`, `privacy.html`, `terms.html`.

## Run locally
Open the folder in VS Code, install **Live Server**, right-click `index.html` and choose **Open with Live Server**.

## 1. Replace placeholders
Search the project for `your.email@example.com` and replace it (index, privacy, terms, and `MAIL_TO` in `assets/js/main.js`).
Add LinkedIn or GitHub rows to the Contact list in `index.html` once you have the real URLs.

## 2. Make the form send email (EmailJS, free tier)
1. Create an account at emailjs.com, add an email service, copy the **Service ID**.
2. Create a template using `{{from_name}}`, `{{from_email}}`, `{{message}}`, copy the **Template ID**.
3. Copy your **Public Key** from Account > General.
4. Paste the three values into `EMAILJS` at the top of `assets/js/main.js`.
Until then, the form opens the visitor's email app with the message filled in.

## 3. Publish with a custom domain
1. Buy a domain from a registrar (for example a .co.ke through a Kenyan registrar, or a .com anywhere).
2. Host the folder on Netlify, Cloudflare Pages or GitHub Pages (all have free tiers and free HTTPS).
3. In the host's dashboard, add your domain and copy the DNS records it shows into your registrar.
4. After it is live, add `<link rel="canonical" href="https://yourdomain/">` to each page head.

## 4. Review the legal pages
`privacy.html` and `terms.html` are drafts based on how this site works and Kenya's Data Protection Act, 2019. Check that every statement is true for you (especially the 12 month retention period) and have a lawyer review them before you rely on them. If you add analytics or other tools, update the Privacy Policy.

## Photo
Replace `assets/images/profile.jpg` (4:5 portrait, about 720 x 900 px).
