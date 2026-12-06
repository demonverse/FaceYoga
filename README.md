# Face Ritual

A free, mobile-first, installable face yoga web app. No accounts, ads, analytics, dependencies or backend. The app is a general adult wellness tool, not a clinically validated treatment. Its original, gentle routines are not the protocol from the referenced research.

## Publish for free with GitHub Pages

1. Create a new **public** repository, for example `face-yoga`.
2. Extract the ZIP and upload all its contents to the repository root (including `index.html`, `manifest.webmanifest`, `sw.js`, icons, and `.nojekyll`). Do not upload the ZIP itself or place the files inside an extra folder. GitHub Pages can work without `.nojekyll` for these files, but it is included to bypass Jekyll.
3. Commit the files to `main`.
4. In **Settings → Pages**, select **Deploy from a branch**, then `main` and `/ (root)`. Save.
5. Share the URL GitHub displays, normally `https://YOUR-USERNAME.github.io/face-yoga/`.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Test locally

Open `index.html` for a basic preview, or from this folder run:

```sh
python -m http.server 8000
```

Visit `http://localhost:8000/`. The service worker requires HTTPS or localhost; some browsers limit storage from file URLs. For offline testing, load once online, wait for the service worker to activate, then reload offline. On Android use Chrome's install or add-to-home-screen option. iOS Safari supports Add to Home Screen. Installation availability depends on browser and device.

## Editing

- `index.html`: all styling, exercise data (`E`), routines (`plans`), and application logic.
- `manifest.webmanifest`: install metadata.
- `sw.js`: offline cache. Change `CACHE` when updating assets to refresh installed copies. If hosting more than one copy on the same origin, give each copy a distinct cache prefix and localStorage key (localStorage is origin-wide).
- `icon.svg` and PNGs: app artwork.

Progress and up to 12 resized photos are kept in local browser storage. No uploads or sharing of photos; share only sends the app URL. Photos are not encrypted or backed up by the app. Clearing site data can erase them. Activity can be exported as JSON. GitHub may process standard hosting requests. Completed exercise minutes are logged when a routine finishes; skipped exercises are not counted. Each exercise starts manually so there is time to read the instructions.

## Evidence

- Alam et al. (2018), JAMA Dermatology: https://doi.org/10.1001/jamadermatol.2017.5142
- Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review (2025): https://pmc.ncbi.nlm.nih.gov/articles/PMC12658320/

These do not establish that this app reverses facial ageing. No appearance outcomes are guaranteed.

## Licence

Unlicensed by default so the repository owner can choose their own licence before publishing. The app uses original code and schematic artwork; no third-party assets are required.
