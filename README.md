# From Cloud to DevOps: interactive presentation

Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, no internet needed.

## Run locally
    cd cloud-devops-presentation
    python3 -m http.server 8000      # or: npx serve
Open http://localhost:8000

## Controls
Right arrow / Space / Page Down: next. Left arrow / Page Up: previous. Home / End: first / last. F: full screen.
On-screen buttons are at the bottom left. Click components in the diagrams, and use the buttons inside slides
(Spike traffic, Run with a failing test, Scale up, Kill a pod, Inject incident, Replay).

## Structure
- index.html: 20 slides (each `<section class="s">`; `data-scene` links a slide to its animation)
- css/style.css: design system (blue = Cloud, violet = DevOps, mixed = combined)
- js/app.js: engine (scaling, navigation, background network) and one function per animated scene in `scenes`
- assets/logos: the three logos, unmodified; shown in one shared footer, so they appear on every slide
- assets/ref: your four reference screenshots (AWS Academy), used on slides 2, 4, 6 and 14

## Notes
- Monitoring metrics are simulated and labelled as such. No statistics are invented.
- With prefers-reduced-motion, the background stops and slide transitions are disabled.
- Three.js and GSAP were not used: SVG, canvas and CSS covered every scene without extra weight.
