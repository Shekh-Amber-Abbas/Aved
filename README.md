# FileIt — 3D React Website

A premium, responsive landing-page frontend for **FileIt**, a platform concept designed to connect people who need help with online forms, registrations and everyday digital tasks to local cyber cafe professionals.

## What's included

- FileIt-branded opening screen with a short progress reveal and a smooth handoff to the website.
- Custom FileIt document-check logo and SVG favicon.
- Three.js / React Three Fiber hero scene with a network globe, orbital rings, holographic application cards, location beacon, ambient stars and pointer parallax.
- Lenis smooth scrolling integrated with GSAP ScrollTrigger.
- Hero headline remains fully readable during scroll; scroll motion moves the content slightly without fading it away.
- Scroll reveals for service cards, process steps, value propositions and footer.
- Responsive navigation, mobile menu, service discovery cards, workflow, value propositions, finder demo, partner enquiry demo, FAQ accordion and animated premium footer.
- Accessibility details including keyboard focus styles and reduced-motion handling.
- Clear notices where live backend/API integration is still required. No invented partner counts, ratings, customer numbers or government approval claims.

## Tech stack

- React 18 + Vite
- Three.js + React Three Fiber
- Drei 3D helpers (`RoundedBox`, `Text`, `Stars`, `Float`, `Line`)
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Lucide React icons
- Custom responsive CSS

## Run locally

1. Install Node.js 18 or newer.
2. Extract the ZIP and open the `fileit-react-website` folder in VS Code.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the localhost URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
fileit-react-website/
├── index.html
├── package.json
├── README.md
├── public/
│   ├── fileit-icon.svg
│   └── fileit-network-globe.webp
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Where to customize

- `src/App.jsx`: page content, 3D scene, service categories, interactive app preview, directory catalogue/search/filter interactions, FAQs and demo interactions.
- `src/styles.css`: layout, typography, colors, responsive behavior and animation styles.
- `public/fileit-network-globe.webp`: image used in the short preloader.
- `public/fileit-icon.svg`: browser tab icon.
- `index.html`: title, metadata and font imports.

## Frontend demo vs production functionality

This ZIP is a frontend deliverable. The finder and partner enquiry forms validate input and show an honest preview message. The directory search, category filters and department filters work against illustrative local sample content, but they do not yet search a live cyber cafe directory or a live job/admissions feed. The partner enquiry form does not send or store information. To launch FileIt as a real service, connect:

1. User registration, login and profile management.
2. Cyber cafe onboarding, document checks and partner approval workflows.
3. A location-aware cafe directory API with maps, service coverage and operating hours.
4. A service catalogue with availability, eligibility notes, document checklists and fee transparency.
5. Request/booking workflow with provider acceptance, status history, notifications and cancellation rules.
6. Secure document upload, access controls, retention/deletion policy and consent records.
7. Partner dashboard to manage enquiries, service requests and working hours.
8. Admin dashboard, moderation/audit trail, reports and support tools.
9. Payment integration, receipts, refunds and reconciliation where applicable.
10. Production policies: Terms of Service, Privacy Policy, grievance/contact process and clear disclaimers that application decisions belong to the relevant authority.

## Content and source notes

The directory cards are representative examples based on the supplied reference screenshot (government jobs, college/exam forms, official work and career/document utilities). They are intentionally marked as examples, not live openings. Do not display deadlines, vacancy counts, fees or application statuses until those values come from a verified source.

The KPR reference was used for high-level interaction ideas such as a fixed canvas layer, scroll-linked motion, text/card reveals, a progress frame and a wipe-style preloader. FileIt does not reuse KPR's characters, artwork, copy or proprietary assets.

## Performance and safety notes

- The preloader is designed to finish quickly; visitors can skip it.
- The hero Canvas uses a capped device-pixel ratio and a reduced star count to avoid excessive GPU work.
- The 3D scene uses Three.js primitives rather than large external 3D models.
- The website honors `prefers-reduced-motion`; smooth scrolling and scroll animations are disabled when the user requests reduced motion.
- Never collect OTPs, passwords, UPI PINs or account PINs from users.
- Do not claim a cafe is verified until a real verification workflow exists.
- Do not promise government approval, certificate issuance or application outcomes.
- Before launch, connect demo forms to validated backend endpoints and review data-protection requirements for personal documents.
