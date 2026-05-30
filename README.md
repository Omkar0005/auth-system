# 🔐 Production-Grade Authentication & Authorization System

## 📌 Overview

This project is a production-ready authentication and authorization system built using Node.js, Express, TypeScript, PostgreSQL, and Prisma.

It implements secure authentication flows, role-based access control (RBAC), and multiple security best practices used in real-world backend systems.

---

## 🚀 Features

### 🔐 Authentication

* User Registration & Login
* Password hashing using bcrypt
* JWT-based authentication (Access + Refresh Tokens)
* Refresh token rotation
* Refresh token reuse detection (prevents replay attacks)
* Secure logout (session invalidation)

---

### 🛡️ Authorization

* Role-Based Access Control (RBAC)
* Permission-based access system
* Middleware-driven authorization

---

### 🔒 Security Features

* HTTP-only cookies for refresh tokens
* Rate limiting (prevents brute-force attacks)
* Helmet for secure HTTP headers
* Input validation using Zod
* Centralized error handling

---

## 🧱 Tech Stack

* Node.js
* Express.js
* TypeScript
* PostgreSQL
* Prisma ORM
* JWT (jsonwebtoken)
* bcrypt
* Zod

---

## 📁 Project Structure

```
src/
 ├── config/
 ├── modules/auth/
 ├── middlewares/
 ├── validations/
 ├── utils/
 └── app.ts
```

---

## 🔄 Authentication Flow

1. User logs in → receives access token + refresh token (cookie)
2. Access token used for API requests
3. Refresh token used to generate new access tokens
4. Refresh token is rotated on every use
5. Token reuse detection revokes all sessions if compromised

---

## 🛡️ Security Decisions

* Refresh tokens stored in HTTP-only cookies (prevents XSS)
* Access tokens kept short-lived (15 min)
* Token rotation implemented to prevent replay attacks
* Rate limiting applied on authentication endpoints
* Input validation prevents malformed data

---

## 🧪 API Endpoints

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`
* POST `/api/auth/refresh`
* POST `/api/auth/logout`

---

## ⚙️ Setup Instructions

```bash
git clone <repo-url>
cd auth-system
pnpm install
```

### Setup Environment Variables

```
PORT=5000
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/auth_db
JWT_ACCESS_SECRET=your_secret
JWT_REFRESH_SECRET=your_secret
```

### Run Migrations

```bash
npx prisma migrate dev
```

### Start Server

```bash
pnpm dev
```

---

## 📊 What This Project Demonstrates

* Backend system design
* Secure authentication practices
* Scalable authorization architecture
* Production-level error handling & validation

---

## 📌 Future Improvements

* Email verification
* Password reset flow
* Redis for session management
* Dockerization & deployment
