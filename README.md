# WhereDidITravel

A service for marking the places you have visited or want to visit on a map. Each trip is a pin, and you can share your list so others see your markers.

This repository is the API. The web app is [wdit-react](https://github.com/ahmcho/wdit-react).

**Demo:** https://travel.481314.xyz (web app; it calls this API at https://travel-api.481314.xyz)

## API

All trip routes need a `Authorization: Bearer <token>` header.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/users/register` | Create an account |
| `POST` | `/api/users/login` | Log in, returns a token |
| `GET` | `/api/users/me` | Current user |
| `PATCH` | `/api/users/me` | Update the current user |
| `DELETE` | `/api/users/me` | Delete the current user |
| `POST` | `/api/users/forgot` | Email a password reset link |
| `GET` | `/api/trips` | List your trips |
| `POST` | `/api/trips` | Create a trip. Body includes `location` (a place name), `description`, `rating` |
| `GET` / `PATCH` / `DELETE` | `/api/trips/:id` | Read, update or delete a trip |

Place names are geocoded with OpenStreetMap Nominatim. Login, registration and password reset are limited to 30 requests per 15 minutes per visitor.

## Tech

- [Node.js](https://nodejs.org/) and [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- [Passport](https://www.passportjs.org/) with JWT for authentication
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) for password hashes
- [nodemailer](https://nodemailer.com/) with Yandex SMTP for email
- [helmet](https://helmetjs.github.io/), [express-rate-limit](https://www.npmjs.com/package/express-rate-limit), [cors](https://www.npmjs.com/package/cors)
- [Jest](https://jestjs.io/) and [supertest](https://www.npmjs.com/package/supertest) for tests

## Running locally

Requires Node 16 or newer and a MongoDB instance.

```sh
npm install
MONGO_URL=mongodb://localhost:27017/wdit \
JWT_SECRET=change-me \
PROD_URL=http://localhost:3000/ \
CORS_ORIGIN=http://localhost:3000 \
SMTP_USER=you@example.com SMTP_PASS=your-app-password \
npm start          # http://localhost:3000
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `MONGO_URL` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `PROD_URL` | Public URL of the web app, used in password reset links (with a trailing `/`) |
| `CORS_ORIGIN` | Comma-separated origins allowed to call the API from a browser |
| `SMTP_HOST` | SMTP server (default `smtp.yandex.com`) |
| `SMTP_PORT` | SMTP port (default `465`, SSL) |
| `SMTP_USER` | Account used to send mail; also the sender address |
| `SMTP_PASS` | Password or app password for `SMTP_USER` |
| `PORT` | HTTP port (default `5000`) |

Keep these out of version control.
