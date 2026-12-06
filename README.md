# Astrix AI – Website

Frontend + backend for the Astrix AI website (AI Voice Reading Buddy).

## Folder structure

```
astrix-website/
├── server.js          # Backend (Node.js, no extra packages)
├── package.json
├── data/
│   └── requests.json  # Demo requests are saved here (created automatically)
└── public/            # Frontend
    ├── index.html     # Website (HTML + CSS + JavaScript)
    ├── pitch.mp4      # Pitch video
    └── img/           # Team photos + video poster
```

## Run on your computer

1. Install Node.js (version 18 or newer) from https://nodejs.org
2. Open a terminal in this folder and run:

   ```
   npm start
   ```

3. Open http://localhost:3000 in your browser.

## Backend API

| Method | URL | What it does |
|---|---|---|
| POST | `/api/demo` | Saves a demo request (name, role, contact, message) |
| GET | `/api/requests?key=YOUR_ADMIN_KEY` | Shows all saved demo requests |
| GET | `/api/health` | Checks the server is running |

Change the admin key before going live:

```
ADMIN_KEY=your-secret-key npm start
```

## Put it online (free)

Upload this folder to GitHub, then deploy it on **Render** (render.com → New Web Service → Start command `npm start`) or **Railway**.
Note: on free hosting, `data/requests.json` can reset when the server restarts. For permanent storage, connect a database such as Firebase or MongoDB Atlas later.

## Team

- Ashi Jain – Founder
- Rudra Pratap Singh Rana – Team Member
- Anish Shaikh – Team Member

Avantika University, Ujjain, Madhya Pradesh
