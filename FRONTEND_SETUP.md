# Cryptolive Frontend Setup

## 1. Overview

The frontend is a React + TypeScript application built with Vite. It is located in:

```text
Cryptolive/
```

The frontend displays cryptocurrency market data, coin detail pages, exchange pages, prediction UI, and user profile screens. It communicates with the backend through Axios.

## 2. Frontend Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Redux Toolkit
- Redux Persist
- Axios
- ApexCharts / React ApexCharts
- Framer Motion
- Google One Tap login
- Firebase initialization
- Flowbite / Flowbite React

## 3. Folder Structure

```text
Cryptolive/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── vite.svg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── App.css
    ├── react-sparklines.d.ts
    ├── vite-env.d.ts
    ├── assets/
    ├── components/
    ├── pages/
    ├── redux/
    │   ├── store.ts
    │   └── reducer/
    │       └── AdminSlice.ts
    └── Utils/
        ├── axios.ts
        ├── constants.ts
        └── firebaseConfig.ts
```

## 4. Prerequisites

- Node.js 18 or later recommended
- npm
- Backend API running locally or hosted

## 5. Install Dependencies

From the repository root:

```bash
cd Cryptolive
npm install
```

## 6. Configure API Base URL

The frontend backend API URL is currently configured in:

```text
Cryptolive/src/Utils/constants.ts
```

Current local value:

```ts
export const baseUrl = "http://localhost:3000/api/v1/crypto"
```

For local development, keep this value if the backend is running on port `3000`.

For production, change this to an environment variable:

```ts
export const baseUrl = import.meta.env.VITE_API_BASE_URL
```

Then create a `.env` file inside the frontend folder:

```text
VITE_API_BASE_URL=http://localhost:3000/api/v1/crypto
```

For hosted frontend:

```text
VITE_API_BASE_URL=https://your-backend-domain.com/api/v1/crypto
```

## 7. Google One Tap Configuration

Google One Tap is initialized in:

```text
Cryptolive/src/App.tsx
```

The client ID is currently hardcoded. For production, create a Google OAuth web client and add the production frontend domain to the allowed origins.

Recommended production approach:

```text
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Then use it from `import.meta.env.VITE_GOOGLE_CLIENT_ID`.

## 8. Firebase Configuration

Firebase is initialized in:

```text
Cryptolive/src/Utils/firebaseConfig.ts
```

The Firebase config is currently hardcoded. For production, move values to Vite environment variables if the app continues using Firebase services.

## 9. Run Frontend Locally

Start the development server:

```bash
npm run dev
```

Default Vite URL:

```text
http://localhost:5173
```

## 10. Build Frontend

Create a production build:

```bash
npm run build
```

Build output folder:

```text
dist
```

Preview the production build locally:

```bash
npm run preview
```

## 11. Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite development server |
| `npm run build` | Runs TypeScript check and builds production files |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Serves the production build locally |

## 12. Frontend Routes

| Route | Page |
| --- | --- |
| `/` | Home page |
| `/cryptocurrencies` | Cryptocurrency listing |
| `/cryptocurrencies/:id` | Cryptocurrency detail page |
| `/exchanges` | Exchange listing |
| `/exchanges/:id` | Exchange detail page |
| `/prediction` | Prediction page |
| `/account` | User profile page |

## 13. Common Setup Issues

### Backend not running

If frontend requests fail, confirm the backend is running at:

```text
http://localhost:3000
```

### Wrong API URL

Check:

```text
Cryptolive/src/Utils/constants.ts
```

The URL should point to:

```text
http://localhost:3000/api/v1/crypto
```

### React Router fails after deployment refresh

Configure single page app rewrites on the hosting platform so all routes serve `index.html`.

### Google login fails

Confirm the frontend URL is added to allowed origins in the Google OAuth client settings.

