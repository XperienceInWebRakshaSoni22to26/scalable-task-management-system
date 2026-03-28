# Selection Project - Frontend

A high-performance, premium React dashboard built with TypeScript for the PrimeTrade Intern Assignment.

## 🚀 Features
- **Premium UI**: Glassmorphism design with modern dark mode.
- **Dynamic Animations**: Smooth transitions using Framer Motion.
- **Micro-animations**: Hover effects and interactive elements with Lucide Icons.
- **Auth Context**: Persistent JWT-based authentication state management.
- **Route Protections**: Secure access to the dashboard.
- **Responsive Layout**: Optimized for various screen sizes.
- **Dynamic API Support**: Reads API base URL from `.env` file for easy deployment.

## 🛠️ Tech Stack
- **Framework**: React.js 18 (TypeScript)
- **Bundler**: Vite
- **Styling**: Vanilla CSS (Custom utility classes)
- **Icons**: Lucide Icons
- **Animations**: Framer Motion
- **Networking**: Axios

## ⚙️ Setup Instructions
1.  Navigate to the `frontend` folder.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables in `.env`:
    ```env
    VITE_API_URL=http://localhost:3000/api/v1
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```

## 🗺️ Key Directories
- `src/context/` - Auth management.
- `src/pages/` - Login, Register, and Dashboard.
- `src/components/` - Reusable UI elements.
- `src/index.css` - Global styling and design system.

---

## 🔐 Test Admin Credentials
To verify the **Admin dashboard capabilities** and **RBAC**, please use the following credentials:
- **Email**: `admin1@gmail.com`
- **Password**: `admin1@gmail.com`
