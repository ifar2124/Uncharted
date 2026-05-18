# Uncharted Backend — Node.js + Express + MongoDB

REST API for the Uncharted Restaurant web app.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/health | Server + DB status |
| GET | /api/menu | All available menu items |
| GET | /api/menu?category=mains | Filter by category |
| GET | /api/menu/:id | Single item |
| POST | /api/menu | Create item |
| PUT | /api/menu/:id | Full update |
| PATCH | /api/menu/:id | Partial update (e.g. toggle availability) |
| DELETE | /api/menu/:id | Delete item |
| GET | /api/orders | All orders |
| GET | /api/orders/:id | Single order |
| POST | /api/orders | Place order |
| PUT | /api/orders/:id | Replace order items |
| PATCH | /api/orders/:id | Update status / note |
| DELETE | /api/orders/:id | Delete order |

## Local Setup

```bash
npm install
cp .env.example .env
# → fill in MONGODB_URI with your Atlas connection string
npm run seed     # populate menu items
npm run dev      # start with nodemon
```

## Deploy to Railway (recommended)

1. Push this folder to a GitHub repo (can be a subfolder or separate repo)
2. Go to railway.app → New Project → Deploy from GitHub
3. Add environment variables:
   - `MONGODB_URI` — your Atlas connection string
   - `CLIENT_ORIGIN` — your Vercel frontend URL (e.g. https://uncharted.vercel.app)
   - `PORT` — Railway sets this automatically
4. Deploy → copy the public URL (e.g. https://uncharted-backend.up.railway.app)
5. Run seed: In Railway shell → `node seed.js`

## Deploy to Render (free alternative)

1. New Web Service → connect GitHub repo
2. Build command: `npm install`
3. Start command: `node server.js`
4. Add env vars same as above
5. After deploy, open Shell tab → `node seed.js`

## MongoDB Atlas Setup

1. atlas.mongodb.com → Create free cluster (M0)
2. Database Access → Add user with read/write
3. Network Access → Allow 0.0.0.0/0 (all IPs, for hosting)
4. Connect → Drivers → copy connection string
5. Replace `<password>` with your user password
