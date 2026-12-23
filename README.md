# Physio Portfolio

A static advertising website for a physiotherapy clinic. It presents the practitioner, treatments, gallery, and contact details so visitors can call or WhatsApp the clinic directly.

This project has no backend, booking flow, payments, chat, or review system. Appointments are arranged with the clinic by phone or WhatsApp.

The current content uses placeholder details for **Dr. Arjun Malhotra PT** and **Malhotra Physiotherapy** in Bengaluru. Replace those values before publishing for a real client.

## Features

- Single-page layout with sticky navigation
- Hero, about, expertise, treatments, gallery, contact, and FAQ sections
- Click-to-call, WhatsApp, and email links
- Embedded Google Map for the clinic location
- FAQ answers that open and close from each question
- Responsive layout for desktop and mobile
- All clinic copy and media paths stored in one data file

## Tech stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- Plain CSS with design tokens
- Google Fonts: Fraunces and Plus Jakarta Sans

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 20 or later
- npm

### Install and run

```bash
git clone https://github.com/dibyajyotieq2c/physio-portfolio.git
cd physio-portfolio
npm install
npm run dev
```

The development server starts at [http://localhost:5173/](http://localhost:5173/).

### Other scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
physio-portfolio/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── doctor/
│       ├── gallery/
│       ├── testimonials/
│       └── treatments/
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Expertise.jsx
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Testimonials.jsx
│   │   └── Treatments.jsx
│   ├── data/
│   │   └── doctorData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

`Testimonials.jsx` is kept in the component folder and is not rendered on the page.

## Customize the site

Most of the visible content lives in [`src/data/doctorData.js`](src/data/doctorData.js). Update that file to change:

- Doctor name, credentials, clinic name, and city
- Phone, WhatsApp, email, address, and map embed URL
- Opening hours and social links
- Hero text, about copy, expertise, treatments, gallery, and FAQs
- Image paths used by each section

Place replacement photos in `public/images/` and point the matching fields in `doctorData.js` to those files. Paths are served from the site root, for example `/images/doctor/portrait.jpg`.

Also update the page title and meta description in [`index.html`](index.html).

Colours, fonts, and layout rules live in [`src/index.css`](src/index.css). The main tokens are:

| Token | Value | Use |
| --- | --- | --- |
| `--navy` | `#0a1628` | Dark surfaces and headings |
| `--cream` | `#fafaf7` | Page background |
| `--gold` | `#c9a961` | Primary call buttons |
| `--teal` | `#0d9488` | Accents and secondary buttons |

## Contact actions

The site uses standard browser links only:

- Phone: `tel:`
- WhatsApp: `https://wa.me/`
- Email: `mailto:`

There is no contact form and no appointment calendar.

## Deploy

Build the site, then host the `dist/` folder on any static host such as GitHub Pages, Netlify, or Vercel.

```bash
npm run build
```

`dist/` is generated locally and is not committed to the repository.

## Notes

- Replace placeholder phone numbers, email addresses, and stock photos before sharing the site publicly.
- Keep medical claims, qualifications, and clinic details accurate for the practitioner being advertised.
