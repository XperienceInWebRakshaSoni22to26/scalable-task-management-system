# Scalable Task Management System (Intern Assignment)

A secure, scalable REST API built with NestJS & PostgreSQL, featuring a premium React.js frontend for task management with JWT authentication and Role-Based Access Control (RBAC).

## � Quick Start

Clone the repository:
```bash
git clone https://github.com/XperienceInWebRakshaSoni22to26/backend-assignment-raksha.git
cd backend-assignment-raksha
```

After cloning, follow the backend and frontend setup instructions below.

## �🚀 Features
- **Authentication**: JWT-based login/register with bcrypt password hashing.
- **RBAC**: Protected routes for users and admins.
- **CRUD Operations**: Complete task management (Create, Read, Update, Delete).
- **API Versioning**: Scalable REST architecture using `/api/v1/` prefix.
- **Security**: Input validation (class-validator), sanitization, and CORS enabled.
- **Documentation**: Swagger UI automatically generated at `/docs`.
- **UI/UX**: Premium dark-mode dashboard with glassmorphism and smooth animations (Framer Motion).

## 🗄️ Backend Setup (NestJS)
1. **Navigate to backend**: `cd backend`
2. **Install dependencies**: `npm install`
3. **Configure Database**: Create a `.env` file from the root with your PostgreSQL credentials.
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   DB_DATABASE=selection_project
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=1d
   ```
4. **Run migration/sync**: TypeORM is set to `synchronize: true` for easy setup.
5. **Start server**: `npm run start:dev`
6. **API Docs**: Open `http://localhost:3000/docs` to see Swagger documentation.

## Frontend env
Create a `.env` file in the `frontend` folder with your API base URL for development:
```
VITE_API_URL=http://localhost:3000/api/v1
```

## 💻 Frontend Setup (React + Vite)
1. **Navigate to frontend**: `cd frontend`
2. **Install dependencies**: `npm install`
3. **Start development server**: `npm run dev`
4. **Access UI**: Open `http://localhost:5173`

---

## 🔐 Test Admin Credentials
To verify the **Admin dashboard capabilities** and **RBAC**, please use the following credentials:
- **Email**: `admin1@gmail.com`
- **Password**: `admin1@gmail.com`

---

## 🏗️ Scalability Note

For high-growth production environments, the system can be scaled further using the following strategies:

### 1. Microservices Architecture
Currently built as a modular monolith. As demand grows, the **Auth** and **Task** modules can be decoupled into independent microservices communicating via message brokers (e.g., RabbitMQ or Kafka).

### 2. Caching layer (Redis)
Implementing Redis for:
- Session management (JWT blacklisting/revoking).
- Caching frequent database queries (e.g., global task lists or user profiles) to reduce DB load.

### 3. Database Scaling
- **Read Replicas**: Directing read traffic to replica instances while keeping the primary for writes.
- **Horizontal Sharding**: Partitioning the `tasks` table based on `userId` once the dataset reaches millions of rows.

### 4. Load Balancing & Performance
- Deploying multiple instances of the backend behind an **Nginx** or **AWS ALB**.
- Implementing **Rate Limiting** using `@nestjs/throttler` to prevent DDoS or brute force.

### 5. Logging & Monitoring
- Centralized logging using **ELK Stack** (Elasticsearch, Logstash, Kibana) or **Winston**.
- Performance monitoring using **Prometheus** and **Grafana**.

---

## 🛠️ Tech Stack
- **Backend**: NestJS, TypeORM, PostgreSQL, Passport.js (JWT), Class-Validator, Swagger.
- **Frontend**: React.js, Vite, Axios, Framer Motion, Lucide Icons, Vanilla CSS (Glassmorphism).

---
