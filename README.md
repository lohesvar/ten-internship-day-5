# TEN MERN Stack CRM

A full-stack MERN CRM application for the TEN internship assignments (Days 2–6).

## Stack

- React 19 + Vite
- Tailwind CSS 4
- React Router
- Axios
- Express 5
- Mongoose 9
- MongoDB
- JWT HTTP-only cookies
- bcrypt password hashing

## Architecture

```text
client/
  src/
    components/
    context/
    pages/
    services/
server/
  config/
  controllers/
  middleware/
  models/
  routes/
  utils/
```

## Local setup

1. Install dependencies:

```powershell
npm install
npm install --prefix client
npm install --prefix server
```

2. Copy environment examples:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

3. Set `MONGO_URI` and `JWT_SECRET` in `server/.env`.
4. Start both applications:

```powershell
npm run dev
```

Client: `http://localhost:5173`  
Server: `http://localhost:5000`

## Environment variables

### Server

| Variable | Purpose |
|---|---|
| `PORT` | Express port |
| `NODE_ENV` | `development` or `production` |
| `MONGO_URI` | MongoDB or MongoDB Atlas connection string |
| `JWT_SECRET` | Long random JWT signing secret |
| `CLIENT_URL` | Comma-separated allowed frontend origins |

### Client

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | API base URL; use `/api` locally |

## Authentication

JWT access tokens are stored in HTTP-only cookies. They are never written to localStorage. Cookies use `Secure` and `SameSite=None` in production, and `Lax` in development. Logout clears the cookie.

## API

| Method | Endpoint | Authentication |
|---|---|---|
| GET | `/api/health` | No |
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| POST | `/api/auth/logout` | Yes |
| GET | `/api/auth/me` | Yes |
| GET | `/api/contacts?page=1&limit=10&search=&sort=name` | Yes |
| POST | `/api/contacts` | Yes |
| GET | `/api/contacts/:id` | Yes |
| PATCH | `/api/contacts/:id` | Yes |
| DELETE | `/api/contacts/:id` | Yes |

Contacts are always queried and modified by `owner = req.user._id`.

## Verification

```powershell
npm test --prefix server
npm run build --prefix client
npm run lint --prefix client
```

## Production deployment

### MongoDB Atlas

1. Create a cluster and database user.
2. Allow Render's outbound IP policy (or temporary access only during setup).
3. Copy the MongoDB connection string to `MONGO_URI`.

### Render backend

1. Create a Render Web Service from this repository.
2. Set root directory to `server`.
3. Set build command to `npm install`.
4. Set start command to `npm start`.
5. Set `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL=https://your-app.vercel.app`.

### Vercel frontend

1. Import the repository and set root directory to `client`.
2. Set framework preset to Vite.
3. Set build command to `npm run build`.
4. Set output directory to `dist`.
5. Set `VITE_API_URL=https://your-render-service.onrender.com/api`.

## Security notes

- Keep `.env` files out of source control.
- Use a separate random `JWT_SECRET` for production.
- Restrict Atlas database access to required IPs and least-privilege users.
- Production cross-site cookies require HTTPS and `SameSite=None`.
