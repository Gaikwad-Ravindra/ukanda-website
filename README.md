# UKANDA Electronics & Automation

A responsive React and Vite company homepage for UKANDA Electronics & Automation.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL after startup. To create a production build, run `npm run build`.

## Replaceable media

- The original UKANDA logo is stored at `public/images/ukanda-logo.png` and is used without modification.
- Homepage photography is illustrative stock imagery, not verified UKANDA project photography.
- Add approved company videos under `public/videos/` and set their paths in `src/components/VideoShowcase.jsx`. The video dialog uses the native HTML5 player when a video source is provided.
- Project cards are clearly marked concept placeholders. Replace them only with approved UKANDA project information and photography.

The contact form performs browser-side validation and shows a demo confirmation. It does not submit or store form data.
