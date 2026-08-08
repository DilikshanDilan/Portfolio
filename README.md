# Raveenthiran Dilikshan — Cybersecurity Portfolio

A personal portfolio site for an ICT undergraduate and aspiring penetration tester, built to showcase experience, certifications, and projects on the path to a career in ethical hacking and penetration testing.

**Live demo:** _add your deployed link here (GitHub Pages / Netlify / Vercel)_

---

## About

This is a single-page portfolio site introducing Raveenthiran Dilikshan, a BICT (Honours) student at the University of Vavuniya focused on network security, ethical hacking, and secure application development. It presents a bio, education background, leadership/CTF experience, technical skills, verifiable certifications, selected projects, an embedded CV viewer, and contact details.

## Sections

- **Home** — Hero intro with name, role tagline, and call-to-action buttons
- **About** — Short bio and security focus areas
- **Education** — University of Vavuniya, BICT (Honours), relevant coursework
- **Experience** — IEEE Student Branch coordination, UniPod Lens media lead, IEEE Region 10 Summer School finance team, and a 3rd-place finish at the BSides Sri Lanka CTF (with LinkedIn proof links)
- **Skills** — Programming, cybersecurity tools, dev tools, and soft skills
- **Certifications** — PentesterLab HTTP/UNIX/PCAP and a Hack The Box CTF participation certificate, each with view/download links to PDFs
- **Projects** — Java-based systems (Hotel Billing, Rental, Supermarket Billing) linked to GitHub
- **CV** — Embedded PDF résumé viewer with download and open-in-new-tab options
- **Contact** — Email, GitHub, and LinkedIn links

## Tech Stack

- **HTML5** — semantic markup, single-page layout
- **CSS3** — custom stylesheet (`style.css`) with scroll-reveal animations
- **JavaScript** — `js/script.js` for nav toggle and interactivity
- **Google Fonts** — IBM Plex Mono, Source Sans 3, Syne

No frameworks or build tools required — pure HTML/CSS/JS.

## Project Structure

```
.
├── index.html                     # Main page markup
├── style.css                      # Styling and layout
├── js/
│   └── script.js                  # Nav toggle, scroll reveal, interactivity
└── assets/
    ├── portrait.jpg                # Hero section photo
    ├── Resume.pdf                  # CV shown in the embedded viewer
    ├── PTLH2591.pdf                 # PentesterLab HTTP certificate
    ├── PTLU13765.pdf                # PentesterLab UNIX certificate
    ├── PTLP5762.pdf                 # PentesterLab PCAP certificate
    └── HTB-CTF-Participation.pdf    # Hack The Box CTF participation certificate
```

## Getting Started

Clone the repo and open `index.html` directly in a browser — no build step needed.

```bash
git clone https://github.com/DilikshanDilan/<repo-name>.git
cd <repo-name>
```

Then open `index.html` in your browser, or serve it locally (recommended, since the CV/certificate PDFs are loaded via `<iframe>` and some browsers restrict local file access):

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Visit `http://localhost:8000` (or the port shown).

## Deployment

This site works well with any static hosting provider:

- **GitHub Pages** — Settings → Pages → deploy from `main` branch
- **Netlify / Vercel** — drag-and-drop or connect the repo for auto-deploys

Make sure all files under `assets/` (photo, CV, and certificate PDFs) are committed — the site won't render them otherwise.

## Customization

- Update personal details, coursework, and links directly in `index.html`
- Swap `assets/portrait.jpg` for your own photo
- Replace `assets/Resume.pdf` to update the embedded CV
- Add new entries to `#experience` following the existing `exp-meta` / `exp-desc` pattern, with an optional `exp-proof` link
- Add new certificates to `#certifications` following the existing `cert-main` / `cert-links` pattern
- Add new projects to `#projects` following the existing `project-row` pattern
- Adjust colors, fonts, and spacing in `style.css`

## Contact

- **Email:** [dilikshandilan112@gmail.com](mailto:dilikshandilan112@gmail.com)
- **GitHub:** [github.com/DilikshanDilan](https://github.com/DilikshanDilan)
- **LinkedIn:** [raveenthiran-dilikshan](https://www.linkedin.com/in/raveenthiran-dilikshan-699843303)

## License

© 2026 Raveenthiran Dilikshan. All rights reserved.
