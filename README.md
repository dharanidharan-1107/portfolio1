# Dharani Dharan S — Portfolio

## Run locally

1. Install [Node.js](https://nodejs.org) (v18 or newer) if you don't have it.
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
3. Open the link shown in the terminal (usually `http://localhost:5173`).

## Build for production

```
npm run build
```
This creates a `dist` folder with the final static site.

## Deploy for free (get a live link)

**Vercel (recommended):**
1. Push this folder to a GitHub repository.
2. Go to vercel.com → New Project → import that repo.
3. Leave the default settings (Vite is auto-detected) → Deploy.
4. You'll get a live link like `https://your-project.vercel.app`.

**Netlify (alternative):**
1. Run `npm run build` locally.
2. Go to netlify.com → drag and drop the `dist` folder.
