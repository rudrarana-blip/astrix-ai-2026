# Astrix AI – Website (Vercel + Database)

AI Voice Reading Buddy that helps children in Class 1–8 learn to read and do simple maths in their own language.

## Folder structure

```
astrix-ai-vercel/
├── index.html        # Frontend – the website
├── pitch.mp4         # Pitch video
├── img/              # Team photos + video poster
├── api/              # Backend – Vercel serverless functions
│   ├── _db.js        # Database helper (Upstash Redis)
│   ├── demo.js       # POST /api/demo      → saves a demo request
│   ├── requests.js   # GET  /api/requests  → lists requests (admin)
│   └── health.js     # GET  /api/health    → checks backend + database
├── package.json
└── README.md
```

## Deploy on Vercel

1. Upload this folder to a GitHub repository.
2. On vercel.com → Add New → Project → import the repository → Framework Preset: **Other** → Deploy.
3. Connect the database: Project → **Storage** → Upstash (Redis) → Create → Connect to this project.
4. Add the admin key: Project → **Settings → Environment Variables** → `ADMIN_KEY` = your secret word.
5. **Redeploy** (Deployments → ⋯ → Redeploy) so the new settings are used.

## Check it works

- Website: `https://your-project.vercel.app`
- Backend + database: `https://your-project.vercel.app/api/health` → should say `"database":"connected"`
- Saved demo requests: `https://your-project.vercel.app/api/requests?key=YOUR_ADMIN_KEY`

## Team

- Ashi Jain – Founder
- Rudra Pratap Singh Rana – Team Member
- Anish Shaikh – Team Member

Avantika University, Ujjain, Madhya Pradesh
