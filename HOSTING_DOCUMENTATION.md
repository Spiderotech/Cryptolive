# Cryptolive Hosting Documentation

## 1. Current Hosting Status

The Cryptolive project is currently not hosted.

Repository:

```text
git@github.com:Spiderotech/Cryptolive.git
```

The project contains two applications that should be hosted separately:

- Frontend: `Cryptolive/`
- Backend API: `Backend/`

## 2. Recommended Hosting Setup

Recommended deployment split:

| Part | Suggested Hosting |
| --- | --- |
| Frontend | Vercel, Netlify, or Render Static Site |
| Backend | Render Web Service, Railway, Fly.io, or VPS |
| Database | MongoDB Atlas |

## 3. Production Requirements

Before hosting, configure these items:

- MongoDB production database.
- JWT secret.
- Backend public URL.
- Frontend production API base URL.
- Google OAuth production client configuration.
- CORS policy for production frontend domain.
- Environment variables instead of hardcoded secrets/config values.

## 4. Backend Hosting Guide

### 4.1 Backend Root Directory

Use this as the backend service root:

```text
Backend
```

### 4.2 Install Command

```bash
npm install
```

### 4.3 Start Command

Current start command:

```bash
npm start
```

Current script:

```json
"start": "nodemon app.js"
```

Production recommendation:

```json
"start": "node app.js",
"dev": "nodemon app.js"
```

Nodemon is best for local development. Production hosting should normally run with `node app.js`.

### 4.4 Backend Environment Variables

Recommended variables:

```text
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

The current code uses `Backend/config/config.js` with these fields:

```js
export default {
  port: 3000,
  mongo: {
    uri: ""
  },
  ACESS_TOKEN_SCERET: ""
}
```

Before production, update the config to read from `process.env`.

Recommended shape:

```js
export default {
  port: process.env.PORT || 3000,
  mongo: {
    uri: process.env.MONGO_URI
  },
  ACESS_TOKEN_SCERET: process.env.JWT_SECRET
}
```

Note: The current project uses the misspelled key `ACESS_TOKEN_SCERET`. Keep it unless the backend auth service is also updated.

### 4.5 Backend Health Check

There is currently no dedicated health route. Add one before hosting:

```text
GET /health
```

Expected response:

```json
{ "status": "ok" }
```

This helps hosting platforms verify that the backend is running.

### 4.6 Backend CORS

Current backend uses:

```js
app.use(cors())
```

For production, restrict CORS to the hosted frontend domain:

```js
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))
```

## 5. Frontend Hosting Guide

### 5.1 Frontend Root Directory

Use this as the frontend service root:

```text
Cryptolive
```

### 5.2 Install Command

```bash
npm install
```

### 5.3 Build Command

```bash
npm run build
```

### 5.4 Output Directory

```text
dist
```

### 5.5 Preview Command

```bash
npm run preview
```

### 5.6 Frontend Environment Variables

The frontend currently hardcodes the backend URL in:

```text
Cryptolive/src/Utils/constants.ts
```

Current value:

```ts
export const baseUrl = "http://localhost:3000/api/v1/crypto"
```

For hosting, change this to use a Vite environment variable:

```ts
export const baseUrl = import.meta.env.VITE_API_BASE_URL
```

Then set this variable in the hosting platform:

```text
VITE_API_BASE_URL=https://your-backend-domain.com/api/v1/crypto
```

### 5.7 Single Page App Routing

Because the frontend uses React Router, the hosting provider must redirect all routes to `index.html`.

For Netlify, add:

```text
/* /index.html 200
```

For Vercel, add `vercel.json` if needed:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

## 6. MongoDB Atlas Setup

1. Create a MongoDB Atlas account.
2. Create a new cluster.
3. Create a database user.
4. Allow access from the backend host IP, or use `0.0.0.0/0` only if appropriate for the deployment environment.
5. Copy the connection string.
6. Set it as `MONGO_URI` in the backend hosting platform.

## 7. Deployment Steps

### 7.1 Backend Deployment

1. Push the latest code to GitHub.
2. Create a new backend web service on the hosting platform.
3. Select repository `Spiderotech/Cryptolive`.
4. Set root directory to `Backend`.
5. Set install command to `npm install`.
6. Set start command to `npm start` or preferably `node app.js` after updating scripts.
7. Add environment variables.
8. Deploy the service.
9. Confirm the API responds.

### 7.2 Frontend Deployment

1. Create a frontend/static site project.
2. Select repository `Spiderotech/Cryptolive`.
3. Set root directory to `Cryptolive`.
4. Set install command to `npm install`.
5. Set build command to `npm run build`.
6. Set output directory to `dist`.
7. Add `VITE_API_BASE_URL` with the backend production URL.
8. Configure SPA rewrite rules.
9. Deploy the frontend.

## 8. Post-Deployment Checklist

- Frontend loads successfully.
- Backend API responds successfully.
- MongoDB connects successfully.
- `/getallcoins` returns CoinGecko market data.
- `/getallexchanges` returns exchange data.
- Coin detail pages load correctly.
- Exchange pages load correctly.
- Google One Tap login works with the production domain.
- User profile page fetches profile data.
- Browser console has no critical errors.
- CORS allows only expected frontend origins.
- Secrets are not exposed in committed source code.

## 9. Production Improvement Checklist

- Move backend config to environment variables.
- Move frontend API URL to `VITE_API_BASE_URL`.
- Move Google client ID and Firebase config to environment variables where appropriate.
- Add a backend health check route.
- Update backend start script to use `node app.js` in production.
- Fix exchange detail backend route to include `/:exchangeId` if the frontend should use backend proxying.
- Add root `.gitignore` for `node_modules`, `.env`, build output, and OS files.
- Add API error handling and loading states in frontend UI.
- Add tests for backend routes and frontend components.

## 10. Example Hosting Values

Example backend URL:

```text
https://cryptolive-api.example.com
```

Example frontend URL:

```text
https://cryptolive.example.com
```

Example frontend API variable:

```text
VITE_API_BASE_URL=https://cryptolive-api.example.com/api/v1/crypto
```

