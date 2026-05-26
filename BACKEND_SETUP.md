# Cryptolive Backend Setup

## 1. Overview

The backend is a Node.js + Express API server. It is located in:

```text
Backend/
```

The backend connects to MongoDB for user data and uses CoinGecko public APIs for cryptocurrency and exchange market data.

## 2. Backend Tech Stack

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
- Dotenv
- Nodemon

## 3. Folder Structure

```text
Backend/
├── app.js
├── package.json
├── package-lock.json
├── config/
│   └── config.js
├── Controller/
│   └── CryptoController.js
├── Database/
│   ├── Connection/
│   │   └── connection.js
│   ├── Impliments/
│   │   ├── userAuthImp.js
│   │   └── userServiceImp.js
│   └── Models/
│       └── userModel.js
├── Interface/
│   ├── userAuthInt.js
│   ├── userServiceInt.js
│   └── usecase/
│       ├── Getprofile.js
│       └── Login.js
└── webserver/
    ├── express.js
    ├── server.js
    └── routes/
        ├── index.js
        └── user/
            └── auth.js
```

## 4. Prerequisites

- Node.js 18 or later recommended
- npm
- MongoDB database or MongoDB Atlas cluster
- Internet access for CoinGecko API requests

## 5. Install Dependencies

From the repository root:

```bash
cd Backend
npm install
```

## 6. Backend Configuration

Configuration file:

```text
Backend/config/config.js
```

Current config shape:

```js
export default {
  port: 3000,
  mongo: {
    uri: ""
  },
  ACESS_TOKEN_SCERET: ""
}
```

Required values:

- `mongo.uri`: MongoDB connection string.
- `ACESS_TOKEN_SCERET`: JWT signing secret.
- `port`: API server port.

Important: The project currently uses the spelling `ACESS_TOKEN_SCERET`. Keep this exact key unless the backend auth service is refactored.

## 7. Recommended Environment Variable Setup

For better security, update `Backend/config/config.js` to use environment variables:

```js
import dotenv from "dotenv"
dotenv.config()

export default {
  port: process.env.PORT || 3000,
  mongo: {
    uri: process.env.MONGO_URI
  },
  ACESS_TOKEN_SCERET: process.env.JWT_SECRET
}
```

Then create a `.env` file inside `Backend/`:

```text
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Do not commit `.env` files to Git.

## 8. Run Backend Locally

Start the backend:

```bash
npm start
```

Current script:

```json
"start": "nodemon app.js"
```

Backend URL:

```text
http://localhost:3000
```

API base route:

```text
http://localhost:3000/api/v1/crypto
```

## 9. Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts backend with Nodemon |

Recommended future script setup:

```json
{
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
  }
}
```

## 10. API Routes

Base path:

```text
/api/v1/crypto
```

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/getallcoins` | Fetches cryptocurrency market list from CoinGecko |
| GET | `/getallexchanges` | Fetches exchange list from CoinGecko |
| GET | `/getcoindetail/:coinId` | Fetches a coin detail by CoinGecko ID |
| GET | `/getexchangesdetail` | Intended exchange detail endpoint |
| POST | `/login` | Creates or logs in a user |
| GET | `/getprofile?id=<userId>` | Fetches user profile by MongoDB user ID |

## 11. Database Model

Model file:

```text
Backend/Database/Models/userModel.js
```

Collection:

```text
users
```

Fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `name` | String | Yes | User name from Google login |
| `email` | String | Yes | Unique user email |
| `image` | String | Yes | User profile image |

## 12. Backend Flow

### Coin and Exchange Data

1. Frontend calls backend route.
2. Backend checks in-memory cache.
3. If cached data exists, backend returns cached data.
4. If cache is empty, backend requests CoinGecko.
5. Backend stores response in cache for 5 minutes.
6. Backend returns the response to the frontend.

### Login and Profile

1. Frontend sends Google user data to `POST /login`.
2. Backend checks if email already exists.
3. Backend creates a user if not found.
4. Backend generates JWT access token.
5. Frontend stores token and user details.
6. Profile page requests `/getprofile?id=<userId>`.

## 13. Production Notes

- Move secrets to environment variables.
- Use `node app.js` for production instead of Nodemon.
- Restrict CORS to the hosted frontend domain.
- Add a health check route such as `GET /health`.
- Add `.env` and `node_modules` to Git ignore rules.
- Confirm CoinGecko rate limits are acceptable for production traffic.
- Fix the exchange detail route if backend proxying is required.

## 14. Common Setup Issues

### MongoDB connection fails

Check that `mongo.uri` or `MONGO_URI` is configured correctly and that your IP address is allowed in MongoDB Atlas.

### JWT generation fails

Set `ACESS_TOKEN_SCERET` or `JWT_SECRET` before using login.

### Frontend cannot call backend

Confirm:

- Backend is running on port `3000`.
- Frontend base URL points to `/api/v1/crypto`.
- CORS is enabled.

### CoinGecko requests fail

CoinGecko public API may be rate limited or unavailable. Try again later or add stronger caching for production use.

