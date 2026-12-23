# Full-Stack To-Do List Management System

## Cover Page

**INTERNATIONAL AMERICAN UNIVERSITY**

**PROJECT REPORT**

**Title:** Full-Stack To-Do List Management System Using React, Node.js, and JWT

**Course:** [Course Name]  
**Student Name:** Aabash Khadka  
**Student ID:** [Student ID]  
**Instructor:** [Instructor Name]  
**Submission Date:** [Submission Date]  

---

## 1. Introduction

A To-Do List Management System helps users organize daily activities by creating tasks, setting due dates, updating task information, and tracking completion. The purpose of this project is to develop a full-stack application that connects a React frontend with a REST API backend. The frontend provides the user interface, while the backend validates requests and stores task information in MongoDB.

The application includes account registration, login, protected dashboard access, and the main task operations: create, read, update, complete, and delete. JSON Web Tokens (JWT) are used to authenticate protected API requests. React supports building interfaces from reusable components and managing changing interface data (Meta, n.d.). The backend uses Express routes and middleware to process requests and return suitable responses (Express, n.d.).

### 1.1 Objectives

- Build a responsive and accessible task management interface.
- Connect login and registration forms to JWT authentication endpoints.
- Protect the dashboard from unauthenticated access.
- Implement task creation, viewing, editing, completion, and deletion.
- Store user and task records in MongoDB.
- Validate input and display useful loading and error messages.

### 1.2 Technologies Used

| Technology | Purpose |
|---|---|
| React and Vite | Frontend interface and development server |
| React Router | Navigation and protected routes |
| Node.js and Express | Backend REST API |
| MongoDB and Mongoose | Persistent data storage and data models |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| Postman / browser | API and interface testing |
| Visual Studio Code | Code editing |

## 2. Implementation Details

### 2.1 Project Architecture

The repository is divided into two main folders: `frontend` and `backend`. The frontend sends HTTP requests to the Express API. The backend checks the JWT, validates the request, and reads or updates MongoDB through Mongoose. Task records are associated with the account that created them so that one user cannot access another user's tasks.

**Request flow:** React interface → API request with Bearer token → Express authentication middleware → task route → Mongoose model → MongoDB → JSON response → React state update.

[Insert Figure 1 here: Screenshot of the complete project folder structure in VS Code.]

### 2.2 Authentication and Route Protection

The registration endpoint validates the user's name, email, and password. Passwords are hashed before being stored in the database. During login, the backend compares the submitted password with the stored password hash. If the details are correct, the server returns a signed JWT and basic user information.

The React application keeps the token in memory and adds it to protected API requests using the `Authorization: Bearer` header. The dashboard route checks whether a user is authenticated. If no authenticated user is available, the application redirects to the login page. Keeping the token in memory avoids storing it in browser local storage; however, a page refresh ends the session and requires the user to sign in again. A production deployment should use a carefully configured HTTPS-only HttpOnly cookie session where appropriate.

[Insert Figure 2 here: Screenshot of the login page.]  
[Insert Figure 3 here: Screenshot of the authentication middleware or login route.]

### 2.3 Task Management and CRUD Operations

The dashboard provides a form for entering a task title, description, and due date. Existing tasks are displayed as cards. Each card shows its saved information and completion status. Users can edit a task, mark it completed or incomplete, and delete it.

The application updates its local task list after the server confirms a successful operation. In particular, a task is removed from the interface only after the DELETE request succeeds. This keeps the visible interface consistent with the database response.

The backend provides the following endpoints:

| Method | Endpoint | Function |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get current account |
| GET | `/api/tasks` | Retrieve the user's tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Retrieve one task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/complete` | Change completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

[Insert Figure 4 here: Screenshot of the task dashboard with sample tasks.]  
[Insert Figure 5 here: Screenshot showing add/edit task functionality.]  
[Insert Figure 6 here: Screenshot showing completed task and delete control.]

### 2.4 Validation and Error Handling

Client-side form attributes provide basic input checks, while the backend performs validation before saving data. The API checks required task titles, maximum text lengths, date values, completion status, email format, and password length. Protected routes reject missing or invalid tokens. The interface displays a notification when a request fails and shows skeleton placeholders while the task list is loading.

## 3. Results and Testing

The project source code is organized into separate frontend and backend directories. The intended test process covers account registration, login, protected dashboard access, task creation, task retrieval, task editing, completion status changes, and task deletion. The database should also be checked to confirm that records persist after the application is restarted.

| Test | Expected result |
|---|---|
| Register with valid details | Account is created and JWT is returned |
| Login with correct details | User reaches the dashboard |
| Open dashboard without login | User is redirected to login |
| Create a valid task | Task is saved and displayed |
| Edit a task | Updated values appear |
| Toggle completion | Completion status changes |
| Delete a task | Task disappears after successful server response |
| Submit invalid data | A clear validation message appears |

[Insert Figure 7 here: Screenshot of successful API response in Postman.]  
[Insert Figure 8 here: Screenshot of MongoDB Compass showing saved task documents.]  
[Insert Figure 9 here: Screenshot of the public GitHub repository.]

**Testing note:** Replace these placeholders with screenshots captured after running the project. Do not state that a test passed until it has been performed in the local environment.

### 3.1 Database and Environment Configuration

The backend reads its database connection string and JWT signing secret from environment variables. The `.env.example` file documents the required variable names. A local `.env` file must be created before starting the backend. It must not be uploaded to a public repository. MongoDB must be running or an accessible MongoDB Atlas connection must be configured.

### 3.2 GitHub Repository

**Repository URL:** [Insert your public GitHub repository URL after pushing the completed project.]

The repository should contain the `frontend` and `backend` directories, README instructions, and this report. It should not contain passwords, database credentials, signing secrets, or `.env` files.

## 4. Conclusion

The project provides a full-stack foundation for managing personal tasks through a React interface and a REST API. It combines JWT-based authentication, protected routes, MongoDB persistence, CRUD operations, input validation, and user-friendly loading and error states. Developing the application demonstrates how a frontend communicates with a backend and how server responses can keep the interface synchronized with stored data.

Before submission, the application should be run locally, all test cases should be completed, screenshots should be inserted, and the public GitHub repository link should be added. These final checks provide evidence that the integrated system works as expected.

## References

Express. (n.d.). *Using middleware*. https://expressjs.com/en/guide/using-middleware.html

Meta. (n.d.). *Quick start*. React. https://react.dev/learn

MongoDB, Inc. (n.d.). *Mongoose documentation*. https://mongoosejs.com/docs/

OpenJS Foundation. (n.d.). *Node.js documentation*. https://nodejs.org/docs/latest/api/
