# Mohit Singh Chouhan – Portfolio

Static portfolio site (HTML, CSS, vanilla JavaScript). No build step.

## Structure
```
index.html                 page markup
css/style.css              all styles
js/script.js               content data + interactions
assets/images/profile.jpg  hero photo
assets/certificates/       certificate images
assets/Mohit_Singh_Chouhan_Resume.pdf   CV (Download button)
```

## Run locally
Open `index.html` in a browser, or serve the folder:
```
python3 -m http.server 8000
```

## Edit content
Top of `js/script.js`: `LINKS` (LinkedIn, GitHub, resume), `CERT_IMAGES`, `PROJECTS`.
To add a project, add an object to `PROJECTS` (title, cat, tech, desc, url).

## Deploy
Upload the folder to Netlify, Vercel, GitHub Pages, or Cloudflare Pages. `index.html` must stay at the root.

## Note
Fonts load from Google Fonts (needs internet; falls back to system fonts offline).
