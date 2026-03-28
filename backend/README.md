# Selection Project - Backend

A scalable REST API built with NestJS and PostgreSQL for the Intern Assignment.

## 🚀 Feature
- **JWT Authentication** with Passport.js
- **Password Hashing** with Bcrypt
- **Role-Based Access Control (RBAC)** (User/Admin roles)
- **Task CRUD Operations** with ownership checks
- **API Versioning** (`/api/v1/`)
- **API Documentation** with Swagger at `/docs`
- **Modular Architecture** for scalability
- **Input Validation** using Class-Validator

## 🛠️ Tech Stack
- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Auth**: Passport.js + JWT
- **Validation**: Class-Validator + Class-Transformer
- **Docs**: Swagger

## ⚙️ Setup Instructions
1.  Navigate to the `backend` folder.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables in `.env`:
    ```env
    PORT=3000
    DB_HOST=localhost
    DB_PORT=5432
    DB_USERNAME=your_db_username
    DB_PASSWORD=your_password
    DB_DATABASE=your_db_name
    JWT_SECRET=super-secret-key
    JWT_EXPIRES_IN=1d
    ```
4.  **Important**: Create the `selection_project` database in PostgreSQL manually.
5.  Start the development server:
    ```bash
    npm run start:dev
    ```

## 📚 API Endpoints
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login and get JWT token
- `GET /api/v1/auth/me` - Get current user profile (Protected)
- `GET /api/v1/tasks` - Get all tasks (Protected)
- `POST /api/v1/tasks` - Create a new task (Protected)
- `PATCH /api/v1/tasks/:id` - Update a task (Protected)
- `DELETE /api/v1/tasks/:id` - Delete a task (Protected)

 - `GET /api/v1/tasks/:id` - Get a specific task by ID (Protected)
 - `GET /api/v1/users` - Get all users (Admin only, Protected)

---

## 🔐 Test Credentials
For testing the **Role-Based Access Control (RBAC)**:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin1@gmail.com` | `admin1@gmail.com` |
| **User** | (Register any user in the UI) | (Your password) |

---

## 📌 Backend Developer (Intern) – Project Assignment

**Expected time:** 2 hours (task summary for repo README)

About the Assignment
We are seeking Backend Developer Interns who can design secure, scalable backend systems. Build a Scalable REST API with Authentication & Role-Based Access and a simple frontend UI to interact with the APIs.

Assignment Overview
- Build a Scalable REST API with Authentication & Role-Based Access, and a simple frontend UI for testing the APIs.

Core Features to Implement (Reference)
- Backend (Primary Focus):
    - User registration & login APIs with password hashing and JWT authentication
    - Role-based access (user vs admin)
    - CRUD APIs for a secondary entity (tasks)
    - API versioning, error handling, validation
    - API documentation (Swagger available at `/docs`)
    - Database schema (Postgres/MySQL/MongoDB)
- Basic Frontend (Supportive):
    - Simple UI to register/login, access protected dashboard, perform CRUD on tasks
- Security & Scalability:
    - Secure JWT handling, input validation, scalable project structure

Deliverables
- Backend hosted in GitHub with this README
- Working APIs for authentication & CRUD
- Basic frontend UI that connects to APIs
- Swagger docs (this project exposes Swagger at `/docs`)

If you need to include the full assignment text in another file or update the project root README, tell me which README to update and I'll add it there as well.
