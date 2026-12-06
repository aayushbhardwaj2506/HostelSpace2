# HostelSpace

**Never lose your stuff in a hostel room again.** HostelSpace gives every student an interactive map of their room, where each shelf, drawer and cupboard holds a searchable list of belongings. A vision AI scanner looks at an object through the camera and suggests where it belongs.

**Live demo:** https://hostelspace-ai.onrender.com/scanner.html

## Features

- **Pick your room type:** 2, 4 or 6-seater AC room layouts, with a side-by-side comparison.
- **Interactive floor plan:** click any storage spot to see what is inside it. The room, the storage directory and the info panel stay in sync.
- **Organise and find:** create, rename and delete boxes and items, and search across everything you own. Data is saved in the browser.
- **Smart scanner:** snap a photo of an object and a vision LLM identifies it, its category, purpose and size, and recommends the best place to store it. Scanned items are saved to Firestore.
- **Polished UI:** responsive layout, scroll reveals, animated stats and accessible markup (skip link, focus states, semantic landmarks).

## Tech stack

| Layer | Used |
|---|---|
| Frontend | HTML5, CSS3 (custom-property design system), vanilla JavaScript |
| Backend | Node.js, Express (static hosting + `/api/analyze`) |
| AI | Vision LLM (GPT-4o mini) via OpenRouter |
| Data | Browser localStorage for the room map, Firebase Firestore for scanned items |
| Hosting | Render |

## Project structure

```
server.js            # Express server and the image-analysis endpoint
public/
├── index.html       # landing page
├── rooms.html       # room types and comparison
├── room-view.html   # interactive floor plan and storage directory
├── scanner.html     # AI object scanner
├── about.html
├── css/style.css    # design system and components
└── js/
    ├── script.js          # navigation, animations, room view logic
    ├── scanner.js         # camera capture and AI results
    └── firebase-config.js
```

## Run it locally

```bash
npm install
cp .env.example .env   # add OPENROUTER_API_KEY; needed only for the scanner
npm start              # http://localhost:5050
npm test               # server tests, no network or API key needed
```

The API key stays on the server; the browser never sees it.
