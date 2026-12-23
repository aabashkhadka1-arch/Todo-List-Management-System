# To-Do List Management System

A full-stack task manager built with React, Vite, Express, MongoDB, Mongoose, and JWT authentication.

## Project structure

- `frontend/` — React user interface, protected dashboard, in-memory JWT session, API client.
- `backend/` — Express REST API, MongoDB models, JWT authentication, validation, and task ownership checks.
- `PROJECT_REPORT.md` — 5–6 page report draft with screenshot placeholders.

## Requirements

- Node.js 18+
- MongoDB local instance or MongoDB Atlas
- npm

## 1. Configure the backend

```bash
cd backend
cp .env.example .env
npm install
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/todo_management
JWT_SECRET=replace_with_a_long_random_secret_at_least_32_characters
JWT_EXPIRES_IN=1d
CLIENT_ORIGIN=http://localhost:5173
```

Use a unique secret in real deployments. Never commit `.env` to GitHub.

Start the API:

```bash
npm run dev
```

The API health endpoint is `http://localhost:5000/api/health`.

## 2. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env` from `.env.example` if needed:

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Open `http://localhost:5173`.

## 3. Main API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | JWT |
| GET | `/api/tasks` | JWT |
| POST | `/api/tasks` | JWT |
| GET | `/api/tasks/:id` | JWT |
| PUT | `/api/tasks/:id` | JWT |
| PATCH | `/api/tasks/:id/complete` | JWT |
| DELETE | `/api/tasks/:id` | JWT |

Every task is associated with its owner. The API only returns or changes tasks belonging to the authenticated user.

## 4. Security and implementation notes

- The API hashes passwords with `bcryptjs`.
- JWTs are returned by the API and held in React memory (not local storage). Refreshing the page requires signing in again. For a production deployment, consider an HTTPS-only, HttpOnly, Secure, SameSite cookie session.
- All protected requests include `Authorization: Bearer <token>`.
- Server-side validation checks required fields, email format, password length, task title, date, and MongoDB IDs.
- CORS is restricted to `CLIENT_ORIGIN`.
- `.env` and `node_modules` are excluded from Git.

## 5. GitHub submission

Create a public repository on your GitHub account, then from this project root:

```bash
git init
git add .
git commit -m "Build full-stack JWT To-Do application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace the URL with your actual repository URL. Do not publish `.env` or real credentials.

## 6. Testing checklist

1. Start MongoDB, backend, and frontend.
2. Sign up with a new email address.
3. Confirm dashboard access after successful sign-in.
4. Create a task with title, description, and due date.
5. Edit the task and mark it complete/incomplete.
6. Delete a task and verify it disappears only after the server confirms success.
7. Sign out and verify the dashboard is protected.
8. Try invalid form values and confirm readable error messages appear.

The project is a ready-to-configure implementation. Successful database operation, live screenshots, and public GitHub publication must be verified in your own environment before claiming them in the report.


## Open in Visual Studio Code

1. Extract the ZIP file.
2. Open the extracted `Todo-List-Management-System` folder.
3. Double-click `Todo-List-Management-System.code-workspace`, or use **File → Open Folder** in VS Code and select the project folder.
4. Open two terminals in VS Code. Run the backend commands in the `backend` folder and the frontend commands in the `frontend` folder.
5. The `.vscode` folder includes recommended extensions, editor settings, and starter tasks.

The VS Code launch configuration can open the frontend in Chrome after the frontend and backend are running. If the Chrome debugger extension is not installed, open `http://localhost:5173` manually.
