# Avedan — 3D React Website

A polished, responsive React frontend concept for Avedan, a platform that connects people with local cyber cafes for online forms, registrations and digital services.

## Stack
- React 18 + Vite
- Three.js through React Three Fiber
- Drei (3D helpers)
- GSAP + ScrollTrigger (intro, parallax and reveal animations)
- Lucide React icons
- Custom responsive CSS
- Branded Avedan preloader with fading intro animation

## Run locally
1. Install Node.js 18+.
2. Extract this ZIP and open the project folder in a terminal.
3. Install packages:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Where to customize
- `src/App.jsx`: page content, sections, services and 3D scene.
- `src/styles.css`: colors, spacing, typography and responsive design.
- `index.html`: title, description and font imports.
- `public/avedan-network-globe.webp`: generated visual used by the opening loader.

## Important integration notes
This is a frontend starter/demo. The cafe finder currently validates the form and displays a demo message; it does not search real cyber cafes. To make it production-ready, connect the form to your backend/API and add:
- User authentication and profiles
- Cyber cafe partner registration and verification
- Location-based cafe discovery (Google Maps/Mapbox or your own geo API)
- Service catalogue, booking/request flow and status tracking
- Admin dashboard and notifications
- Privacy policy, terms, consent and secure handling of uploaded documents

The 3D scene is rendered in the browser. On low-powered devices, you can reduce the `Stars` count and Canvas `dpr` in `src/App.jsx` for better performance.
"# Aved" 
