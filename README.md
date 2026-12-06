# Face Ritual

A free, mobile-first, installable face yoga web app. No accounts, ads, analytics, dependencies or backend. The app is a general adult wellness tool, not a clinically validated treatment. It has gentle routines for beginners and challenging routines for regular practice. Its original routines are not the protocol from the referenced research.

## Publish for free with GitHub Pages

1. Create a new **public** repository, for example `face-yoga`.
2. Upload all the files in this folder to the repository root (including `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`, icons, and `.nojekyll`). Do not place the files inside an extra folder. GitHub Pages can work without `.nojekyll` for these files, but it is included to bypass Jekyll.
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

- `index.html`: the page shell (header, main area, bottom navigation).
- `styles.css`: all styling.
- `app.js`: the app. `EXERCISES` near the top holds every exercise (with comments explaining each field) and `ROUTINES` below it holds the ready-made routines. Add or change exercises and routines there.
- `manifest.webmanifest`: install metadata.
- `sw.js`: offline cache. It fetches fresh files whenever the phone is online, so edits show up without extra steps; it falls back to the cached copy offline. Change `CACHE` when you add or rename files. If hosting more than one copy on the same origin, give each copy a distinct cache prefix and localStorage key (localStorage is origin-wide).
- `icon.svg` and PNGs: app artwork.

Progress and up to 12 resized photos are kept in local browser storage. No uploads or sharing of photos; share only sends the app URL. Photos are not encrypted or backed up by the app. Clearing site data can erase them. Activity can be exported as JSON. GitHub may process standard hosting requests. Completed exercise minutes are logged when a routine finishes, or when you leave a routine part-way (marked "ended early"); skipped exercises are not counted. By default each exercise starts manually so there is time to read the instructions; turn on **Auto-continue** to move on by itself after a 5-second "Get ready".

During a session the app chimes (and vibrates on Android) at every change, so you can follow along with your eyes closed, and keeps the screen awake. Sound and vibration can be turned off on the home screen or the session screen. On iPhone, the silent switch mutes the chimes.

**Practice reminder** (home screen): pick a time and how often, then either open a pre-filled repeating event in Google Calendar, or save a calendar file (`.ics`) that the iPhone Calendar, Outlook and most other calendar apps can open. The event links back to the app. Nothing is sent anywhere until you tap one of those buttons; the Google button sends only the event details (time, repeat, app link) to Google.

## Evidence

- Alam et al. (2018), JAMA Dermatology: https://doi.org/10.1001/jamadermatol.2017.5142
- Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review (2025): https://pmc.ncbi.nlm.nih.gov/articles/PMC12658320/

These do not establish that this app reverses facial ageing. No appearance outcomes are guaranteed.

## Licence

Unlicensed by default so the repository owner can choose their own licence before publishing. The app uses original code and schematic artwork; no third-party assets are required.
