# Cryptolive

Cryptolive is a cryptocurrency market web application with a React + TypeScript frontend and a Node.js + Express backend. The app shows live crypto market data, coin detail pages, exchange listings, exchange detail pages, simple prediction UI pages, and Google One Tap based user login/profile handling.

## Git Repository

- Repository: `git@github.com:Spiderotech/Cryptolive.git`
- Current hosting status: Not hosted yet

## Project Structure

```text
Cryptolive/
├── Backend/                 # Express API, MongoDB models, auth/profile logic
├── Cryptolive/              # React + Vite frontend application
├── README.md                # Main project overview and setup
├── PROJECT_DOCUMENTATION.md # Detailed architecture and file/folder document
└── HOSTING_DOCUMENTATION.md # Deployment and hosting guide
```

## Technology Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Redux Toolkit
- Redux Persist
- React Router
- Axios
- ApexCharts / React ApexCharts
- Framer Motion
- Google One Tap login
- Firebase config initialization

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- JSON Web Token
- Node Cache
- Express Rate Limit
- Morgan
- CORS
- CoinGecko public API

## Main Features

- Live cryptocurrency market listing
- Cryptocurrency detail page
- OHLC chart data for coin detail pages
- Exchange listing and exchange detail pages
- Google One Tap login
- User creation/login through backend
- User profile page
- Redux persisted login state
- Backend API response caching for selected CoinGecko requests
- API rate limiting

## Prerequisites

- Node.js 18 or later recommended
- npm
- MongoDB database connection string
- Google OAuth client ID if login is used in production

## Local Setup

Clone the repository:

```bash
git clone git@github.com:Spiderotech/Cryptolive.git
cd Cryptolive
```

Install backend dependencies:

```bash
cd Backend
npm install
```

Install frontend dependencies:

```bash
cd ../Cryptolive
npm install
```

## Backend Configuration

The backend config is currently stored in `Backend/config/config.js`.

Before running the backend, configure:

```js
export default {
  port: 3000,
  mongo: {
    uri: "YOUR_MONGODB_URI"
  },
  ACESS_TOKEN_SCERET: "YOUR_JWT_SECRET"
}
```

Note: The key name is currently spelled `ACESS_TOKEN_SCERET` in the codebase, so keep the same name unless the code is refactored.

## Run Locally

Start the backend:

```bash
cd Backend
npm start
```

The backend runs on:

```text
http://localhost:3000
```

Start the frontend:

```bash
cd Cryptolive
npm run dev
```

The frontend usually runs on:

```text
http://localhost:5173
```

## API Base URL

The frontend API base URL is configured in:

```text
Cryptolive/src/Utils/constants.ts
```

Current value:

```ts
export const baseUrl = "http://localhost:3000/api/v1/crypto"
```

For production hosting, this must be changed to the deployed backend API URL or moved to an environment variable.

## Available Backend Routes

All backend routes are mounted under:

```text
/api/v1/crypto
```

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/getallcoins` | Fetches top cryptocurrency market data from CoinGecko |
| GET | `/getallexchanges` | Fetches exchange list from CoinGecko |
| GET | `/getcoindetail/:coinId` | Fetches a single coin detail from CoinGecko |
| GET | `/getexchangesdetail` | Intended for exchange detail data |
| POST | `/login` | Creates or logs in a Google One Tap user |
| GET | `/getprofile?id=<userId>` | Fetches a user profile from MongoDB |

## Frontend Routes

| Route | Page |
| --- | --- |
| `/` | Home page |
| `/cryptocurrencies` | Cryptocurrency list page |
| `/cryptocurrencies/:id` | Cryptocurrency detail page |
| `/exchanges` | Exchange list page |
| `/exchanges/:id` | Exchange detail page |
| `/prediction` | Prediction page |
| `/account` | User profile page |

## Build

Build the frontend:

```bash
cd Cryptolive
npm run build
```

Preview the frontend production build:

```bash
npm run preview
```

## Notes

- The project is currently not hosted.
- `node_modules` folders are present locally but should not be committed to Git.
- Backend secrets and production URLs should be moved to environment variables before deployment.
- Some frontend components call CoinGecko directly while others call the backend API.

