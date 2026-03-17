# ⚙️ KRONOS — Steampunk DJ Performer Page

> Full-stack artist booking platform with a steampunk aesthetic.
> **React 18** + **.NET 8** + **ADO.NET** + **SQLite** — all in one Docker container.

---

## 🏗️ Tech Stack

| Layer      | Technology                      |
|------------|---------------------------------|
| Frontend   | React 18, Vite                  |
| Backend    | .NET 8 (ASP.NET Core Web API)   |
| Database   | SQLite via ADO.NET (no ORM)     |
| Container  | Docker (multi-stage build)      |
| Deploy     | Railway · Fly.io · Render       |

---

## 📁 Project Structure

```
dj-performer/
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── App.jsx         # Main steampunk UI
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/                # .NET 8 API
│   ├── Controllers/
│   │   └── Controllers.cs  # Events, Booking, Mixes endpoints
│   ├── Data/
│   │   └── DatabaseService.cs  # ADO.NET + SQLite queries
│   ├── Models/
│   │   └── Models.cs
│   ├── Program.cs
│   ├── appsettings.json
│   └── DjPerformer.csproj
├── Dockerfile              # Multi-stage: Node build → .NET build → runtime
├── docker-compose.yml      # Local dev
├── railway.toml            # Railway deployment
├── fly.toml                # Fly.io deployment
└── README.md
```

---

## 🚀 Local Development

### Prerequisites
- Docker Desktop
- OR: Node 20+ and .NET 8 SDK

### Option A — Docker (recommended)

```bash
# Build and run everything
docker compose up --build

# Visit http://localhost:8080
```

### Option B — Split dev servers

**Backend:**
```bash
cd backend
dotnet run
# API at http://localhost:5000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
# UI at http://localhost:5173
```

---

## 🌐 Deployment — Affordable Options

### Option 1: Railway (~$5/mo, easiest)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

Railway auto-detects the `railway.toml` and `Dockerfile`.
Set the volume mount for `/app/data` in Railway's UI to persist the SQLite database.

### Option 2: Fly.io (free tier available)

```bash
# Install flyctl
brew install flyctl   # or see fly.io/docs/hands-on/install-flyctl/

# Deploy
fly auth login
fly launch           # uses fly.toml automatically
fly deploy
```

Fly.io provides a persistent volume for the SQLite DB at `/app/data`.

### Option 3: Render (free tier, sleeps after inactivity)

1. Push to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Select your repo, set environment to **Docker**
4. Add environment variable: `ConnectionStrings__DefaultConnection=Data Source=/app/data/djperformer.db`
5. Add a Disk mount at `/app/data` for SQLite persistence

---

## 🔌 API Endpoints

| Method | Endpoint         | Description                    |
|--------|------------------|--------------------------------|
| GET    | /api/events      | List upcoming events           |
| POST   | /api/booking     | Submit booking inquiry         |
| GET    | /api/mixes       | List mixes/sets                |

### Booking POST body
```json
{
  "name": "Club Owner",
  "email": "owner@club.com",
  "eventType": "Club Night",
  "message": "We'd love to have you for our anniversary night..."
}
```

---

## 🎨 Customization

1. **Artist name**: Search/replace `KRONOS` in `App.jsx`
2. **Events**: Seeded automatically from `DatabaseService.cs` → `SeedData()`
3. **Colors**: Steampunk palette uses CSS-in-JS vars — search `#CFB53B` (brass) and `#B87333` (copper)
4. **Fonts**: Google Fonts `Cinzel Decorative`, `Cinzel`, `IM Fell English`
5. **Artist photo**: Replace the gear placeholder in `AboutSection` with an `<img>` tag

---

## 🔒 SQLite Persistence Notes

- In Docker, the DB lives at `/app/data/djperformer.db`
- Always mount a **persistent volume** at `/app/data` in production
- On Railway/Fly: use their volume feature (see deployment docs above)
- Local Docker: the `dj_data` named volume in `docker-compose.yml` handles this

---

*Built with ⚙️ brass, gears, and good code.*
