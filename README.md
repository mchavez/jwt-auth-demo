# jwt-auth-demo

A minimal JWT-based authentication demo using Express and MongoDB.

## What it is

This project demonstrates user registration and login using JWTs. It includes:
- User registration (hashes passwords with bcrypt)
- Login endpoint that issues a short-lived JWT
- Basic route organization and MongoDB connection

## Prerequisites

- Node.js 18+ (or compatible)
- npm (comes with Node)
- A running MongoDB instance (local or cloud)

## Environment variables

Create a `.env` file in the project root with at least the following variables:

```
MONGO_URI=mongodb://localhost:27017
JWT_SECRET=your_jwt_secret_here
PORT=5000  # optional, defaults to 5000
```

Notes:
- `MONGO_URI` is required (the DB connection code will exit if it's missing).
- `JWT_SECRET` is used to sign tokens. Use a long, random secret in production.

## Install

```bash
npm install
```

## Run

Start in development mode (auto-restarts with nodemon):

```bash
npm run dev
```

Start normally:

```bash
npm start
```

You should see a log similar to:

```
Server running on port 5000
MongoDB connected successfully
```

## API Endpoints

Base URL: `http://localhost:5000/api`

### Register

POST /api/auth/register

Request JSON body:

```json
{
  "username": "alice",
  "email": "alice@example.com",
  "password": "secret"
}
```

Curl example:

```bash
curl -i -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","email":"alice@example.com","password":"secret"}'
```

### Login

POST /api/auth/login

Request JSON body:

```json
{
  "email": "alice@example.com",
  "password": "secret"
}
```

Curl example:

```bash
curl -i -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"secret"}'
```

Response (success):

```json
{ "token": "<JWT_TOKEN_HERE>" }
```

## Common troubleshooting

- If `req.body` is `undefined` in your route handlers:
  - Ensure `express.json()` and/or `express.urlencoded()` middleware are registered before your routes. This project registers them in `server.js`.
  - Make sure your client sets `Content-Type: application/json` when sending JSON.
  - For `multipart/form-data` (file uploads) use a parser like `multer`.
  - Increase body parser size if your payloads are large: `app.use(express.json({ limit: '2mb' }))`.

- If MongoDB connection fails, verify `MONGO_URI` and network access.

## Project structure

- `server.js` - main Express server entry
- `routes/` - API route handlers
- `models/` - Mongoose models
- `config/db.js` - MongoDB connection helper
- `middleware/` - custom middleware (e.g. auth)

## Next steps / enhancements

- Add tests for authentication flows
- Add refresh tokens and logout endpoints
- Harden error handling and input validation (e.g. using `express-validator`)

---

If you'd like, I can also add a `.env.example` file and a short CONTRIBUTING or DEVELOPMENT section. Let me know which you'd prefer next.
