# Selection Project - Backend

A scalable REST API built with NestJS and PostgreSQL for the PrimeTrade Intern Assignment.

## 🚀 Features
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

---

## 🔐 Test Credentials
For testing the **Role-Based Access Control (RBAC)**:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin1@gmail.com` | `admin1@gmail.com` |
| **User** | (Register any user in the UI) | (Your password) |
