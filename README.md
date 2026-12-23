# Portfolio (React + Node.js + MongoDB)

## Run locally
1. `npm run setup`
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.
3. Terminal 1: `cd server && npm run dev`
4. Terminal 2: `cd client && npm run dev`, then open http://localhost:5173

## Deploy (for example, on Render)
- Build command: `npm run setup && npm run build`
- Start command: `npm start`
- Environment variable: `MONGODB_URI` (MongoDB Atlas)

Edit your content in `client/src/data.js`. Messages are saved in the `messages` collection.
