# A Little Birthday Magic

A frontend-only birthday surprise built with React, Vite, Tailwind CSS, Framer Motion, Lucide, and Canvas Confetti.

## Personalize it

Edit `src/data/birthdayConfig.js` to set the recipient and sender names, message, letter, photo captions, gallery entries, and theme. Add the recipient's original photo to `public/assets/images/`, then set its filename in the config. Images use `object-fit: contain` to avoid cropping faces.

The unwrap button plays an animated “3, 2, 1, HBD!” countdown. The music player uses the local cheerful birthday instrumental in `public/assets/audio/happy-birthday.wav`.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. Vite outputs deployable static files to `dist/`; Vercel can deploy the project using its Vite preset.
