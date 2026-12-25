# PlacePrep – Smart Placement Preparation Portal

A MERN application for students to organize aptitude practice, DSA problem tracking, interview resources and placement applications.

## Features
- JWT-based student registration and login; bcrypt password hashing.
- Dashboard with personal practice and placement statistics.
- Aptitude MCQ practice with answer checking and saved attempts.
- DSA practice records: create, read, update and delete.
- Interview preparation resource library with category filtering.
- Placement application tracker with company, role, stage and status.
- User-owned records protected by authentication middleware.
- Server-side validation, centralized error handling and responsive UI.

## Stack
React + Vite, React Router, Axios, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs.

## Requirements
Node.js 18+, npm, and a MongoDB Atlas database (or local MongoDB).

## Setup
1. Create a MongoDB database and copy its connection string.
2. In `backend`, copy `.env.example` to `.env` and set `MONGO_URI` and a long `JWT_SECRET`.
3. Install and run backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
4. In another terminal install and run frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
5. Open the Vite URL shown in the terminal (normally http://localhost:5173).
6. Register a new account. The API runs on http://localhost:5000.

## Environment variables
`PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` are required/configurable. Never commit `.env`.

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/dashboard`
- `GET/POST/PUT/DELETE /api/practice`
- `GET /api/aptitude/questions`, `POST /api/aptitude/attempts`
- `GET /api/resources`
- `GET/POST/PUT/DELETE /api/applications`

All endpoints except register/login and public question/resource reads require `Authorization: Bearer <token>` as applicable.

## Testing checklist
- Register with valid data; verify duplicate email and weak password errors.
- Log in with correct and incorrect credentials.
- Create, edit and delete a DSA record; refresh and verify persistence.
- Submit an aptitude answer and verify attempt totals update.
- Create/update/delete a placement application.
- Log out and verify protected routes redirect to login.
- Try empty required fields and invalid enum values; API should return 400.

## Code0 AI development record
Complete this section with your actual Code0 usage. Suggested activities:
1. Ask Code0 to explain the route/model/controller structure; independently trace one request from route to MongoDB.
2. Ask Code0 to scaffold a React form; verify controlled inputs and required-field validation.
3. Ask Code0 to review an Express CRUD endpoint; test success and invalid input in Postman.
4. Ask Code0 to help diagnose a MongoDB connection issue; independently check environment variables and connection logs.
5. Ask Code0 to review responsive CSS or API error handling; verify behavior at mobile width and with server errors.

Record the prompt, suggestion, what you checked yourself, and outcome for each activity. Do not claim tasks you did not perform.

## Limitations
- Aptitude question set is a small starter set; expand it for production use.
- Interview resources are curated starter links/text, not a live external content feed.
- No email verification, password reset, admin roles or deployment pipeline in this starter version.
