# Cryptolive Project Documentation

## 1. Project Overview

Cryptolive is a full-stack cryptocurrency tracking application. It provides cryptocurrency market information, individual coin detail pages, exchange listings, exchange detail pages, a prediction page, and a user account/profile experience.

The system is split into two applications:

- `Backend`: Node.js and Express API server.
- `Cryptolive`: React, TypeScript, and Vite frontend.

The backend connects to MongoDB for user data and uses CoinGecko APIs for market and exchange data. The frontend consumes backend APIs through Axios and also calls some CoinGecko endpoints directly for chart and exchange detail data.

## 2. Git Repository

- Git remote name: `origin`
- Repository URL: `git@github.com:Spiderotech/Cryptolive.git`
- Hosting status: The project is currently not hosted.

## 3. Application Architecture

```text
User Browser
    |
    v
React + Vite Frontend
    |
    | Axios requests
    v
Express Backend API
    |
    | User data
    v
MongoDB

Express Backend API
    |
    | Market/exchange data
    v
CoinGecko API
```

Some frontend components also make direct requests to CoinGecko for chart or exchange detail data.

## 4. Main Functional Modules

### 4.1 Frontend Modules

- Home page with hero, featured crypto cards, why-use section, FAQ, and footer.
- Cryptocurrency listing page.
- Cryptocurrency detail page with market data, OHLC chart, and historical table.
- Exchange listing page with pagination.
- Exchange detail page.
- Prediction page.
- Profile page.
- Google One Tap login integration.
- Redux persisted user state.

### 4.2 Backend Modules

- Express server setup.
- MongoDB connection through Mongoose.
- CoinGecko proxy endpoints.
- Response caching using `node-cache`.
- Rate limiting using `express-rate-limit`.
- User login/create flow.
- JWT access token generation.
- User profile retrieval.

## 5. Folder and File Structure

```text
Cryptolive/
├── Backend/
│   ├── app.js
│   ├── package.json
│   ├── package-lock.json
│   ├── config/
│   │   └── config.js
│   ├── Controller/
│   │   └── CryptoController.js
│   ├── Database/
│   │   ├── Connection/
│   │   │   └── connection.js
│   │   ├── Impliments/
│   │   │   ├── userAuthImp.js
│   │   │   └── userServiceImp.js
│   │   └── Models/
│   │       └── userModel.js
│   ├── Interface/
│   │   ├── userAuthInt.js
│   │   ├── userServiceInt.js
│   │   └── usecase/
│   │       ├── Getprofile.js
│   │       └── Login.js
│   └── webserver/
│       ├── express.js
│       ├── server.js
│       └── routes/
│           ├── index.js
│           └── user/
│               └── auth.js
│
├── Cryptolive/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── public/
│   │   └── vite.svg
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── index.css
│       ├── App.css
│       ├── react-sparklines.d.ts
│       ├── vite-env.d.ts
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── redux/
│       │   ├── store.ts
│       │   └── reducer/
│       │       └── AdminSlice.ts
│       └── Utils/
│           ├── axios.ts
│           ├── constants.ts
│           └── firebaseConfig.ts
│
├── README.md
├── PROJECT_DOCUMENTATION.md
└── HOSTING_DOCUMENTATION.md
```

## 6. Backend Details

### 6.1 Entry Point

File: `Backend/app.js`

Responsibilities:

- Creates the Express app.
- Creates HTTP server.
- Connects MongoDB.
- Applies Express middleware.
- Applies rate limiter.
- Registers API routes.
- Starts the server.

### 6.2 Express Middleware

File: `Backend/webserver/express.js`

Configured middleware:

- `morgan("dev")` for request logging.
- `express.json()` for JSON request bodies.
- `express.urlencoded({ extended: true })` for form data.
- `cors()` for cross-origin frontend/backend communication.

### 6.3 Server Startup

File: `Backend/webserver/server.js`

Starts the server using `server.listen(config.port)`.

Current default port:

```text
3000
```

### 6.4 Configuration

File: `Backend/config/config.js`

Current fields:

- `port`
- `mongo.uri`
- `ACESS_TOKEN_SCERET`

The config currently has empty values for MongoDB URI and JWT secret. These must be configured before local or production use.

### 6.5 Database Connection

File: `Backend/Database/Connection/connection.js`

Uses Mongoose to connect to MongoDB:

```js
mongoose.connect(config.mongo.uri)
```

If connection fails, the process exits.

### 6.6 User Model

File: `Backend/Database/Models/userModel.js`

Collection/model:

```text
users
```

Fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `name` | String | Yes | User display name |
| `email` | String | Yes | Unique email |
| `image` | String | Yes | Profile image URL |

### 6.7 Controller

File: `Backend/Controller/CryptoController.js`

Controller methods:

- `getallcoins`
- `getAllExchanges`
- `getCoinDetail`
- `getExchangeDetail`
- `usercreation`
- `selectprofiledata`

Caching:

- `node-cache` is configured with `stdTTL: 300`.
- Cached responses last for 5 minutes.

External APIs used:

- `https://api.coingecko.com/api/v3/coins/markets`
- `https://api.coingecko.com/api/v3/exchanges`
- `https://api.coingecko.com/api/v3/coins/:coinId`
- `https://api.coingecko.com/api/v3/exchanges/:exchangeId`

### 6.8 Routes

Base route:

```text
/api/v1/crypto
```

Route file:

```text
Backend/webserver/routes/user/auth.js
```

Routes:

| Method | Endpoint | Controller Method | Description |
| --- | --- | --- | --- |
| GET | `/getallcoins` | `getallcoins` | Returns crypto market data |
| GET | `/getallexchanges` | `getAllExchanges` | Returns exchange list |
| GET | `/getcoindetail/:coinId` | `getCoinDetail` | Returns coin detail |
| GET | `/getexchangesdetail` | `getExchangeDetail` | Intended exchange detail endpoint |
| POST | `/login` | `usercreation` | Creates or logs in user |
| GET | `/getprofile` | `selectprofiledata` | Returns profile by query `id` |

Implementation note:

- `getExchangeDetail` expects `req.params.exchangeId`, but the route currently does not define `/:exchangeId`. The frontend exchange detail component currently calls CoinGecko directly instead.

### 6.9 Authentication Flow

1. Frontend receives Google One Tap user data.
2. Frontend sends `name`, `email`, and `picture` to `POST /login`.
3. Backend checks whether a user already exists by email.
4. If the user exists, backend returns user data and JWT.
5. If not, backend creates the user and returns user data and JWT.
6. Frontend stores access token in `localStorage`.
7. Frontend stores user state in Redux Persist.

## 7. Frontend Details

### 7.1 Entry Point

File: `Cryptolive/src/main.tsx`

Responsibilities:

- Renders the React app.
- Wraps app with Redux `Provider`.
- Enables persisted Redux state with `PersistGate`.

### 7.2 Main App and Routes

File: `Cryptolive/src/App.tsx`

Routes:

| Route | Component |
| --- | --- |
| `/` | `Homepage` |
| `/cryptocurrencies` | `Coinpage` |
| `/cryptocurrencies/:id` | `Cryptdetailpage` |
| `/exchanges` | `Exchangpage` |
| `/exchanges/:id` | `Exchangedetailpage` |
| `/prediction` | `Predictionpage` |
| `/account` | `Profilepage` |

`App.tsx` also initializes Google One Tap login.

### 7.3 API Client

File: `Cryptolive/src/Utils/axios.ts`

Creates a shared Axios instance using the base URL from:

```text
Cryptolive/src/Utils/constants.ts
```

Current base URL:

```text
http://localhost:3000/api/v1/crypto
```

### 7.4 State Management

Files:

- `Cryptolive/src/redux/store.ts`
- `Cryptolive/src/redux/reducer/AdminSlice.ts`

State management features:

- Redux Toolkit store.
- `admin` slice.
- Redux Persist local storage persistence.
- Login action stores user data.
- Logout action clears local tokens and resets state.

### 7.5 Pages

| File | Purpose |
| --- | --- |
| `Homepage.tsx` | Landing/home page with market cards and sections |
| `Coinpage.tsx` | Cryptocurrency list page |
| `Cryptdetailpage.tsx` | Single cryptocurrency detail page |
| `Exchangpage.tsx` | Exchange list page |
| `Exchangedetailpage.tsx` | Single exchange detail page |
| `Predictionpage.tsx` | Prediction UI page |
| `Profilepage.tsx` | User profile page |

### 7.6 Components

Main component groups:

- Header and footer: `Header.tsx`, `Footer.tsx`
- Crypto display: `Coincard.tsx`, `Coincardview.tsx`, `Coincardviewcoin.tsx`, `Coinlisttable.tsx`, `Coinview.tsx`
- Coin detail: `Coindetailcard.tsx`, `Coinhistorytable.tsx`
- Exchange display: `Exchangecard.tsx`, `Exchangecardview.tsx`, `Exchangedetailcard.tsx`
- Home sections: `Herosection.tsx`, `WhyCryptoLive.tsx`, `TradeCryptoSection.tsx`, `FAQSection.tsx`
- Exchange sections: `Herosectionexchange.tsx`
- Prediction sections: `Predictionherosection.tsx`, `Predictioncomponent.tsx`
- Account: `Profilecard.tsx`, `GoogleOneTapSignIn.tsx`

### 7.7 Assets

Folder:

```text
Cryptolive/src/assets
```

Contains images and icons used by the frontend, including BTC, XRP, AVAX, USD, USDT, Polygon, badge, and project images.

## 8. Scripts

### Backend

Location:

```text
Backend/package.json
```

Scripts:

| Command | Purpose |
| --- | --- |
| `npm start` | Starts backend with Nodemon |

### Frontend

Location:

```text
Cryptolive/package.json
```

Scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts Vite development server |
| `npm run build` | Type-checks and builds frontend |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Serves production build locally |

## 9. Environment and Configuration Notes

Current backend configuration is hardcoded in `Backend/config/config.js`. For a production-ready setup, use environment variables:

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`

Current frontend API URL is hardcoded in `Cryptolive/src/Utils/constants.ts`. For production, use:

- `VITE_API_BASE_URL`

Google client ID and Firebase configuration are also currently hardcoded in frontend files. For maintainability, these should be moved to Vite environment variables before production deployment.

## 10. Known Technical Notes

- Project is not currently hosted.
- Backend route `/getexchangesdetail` does not include an `exchangeId` param although the controller expects one.
- `node_modules` folders exist locally; they should not be included in repository commits.
- CoinGecko API has public rate limits, so production traffic may need better caching or an API plan.
- The backend JWT secret is currently empty and must be configured before authentication works correctly.
- The backend MongoDB URI is currently empty and must be configured before the server can run.

