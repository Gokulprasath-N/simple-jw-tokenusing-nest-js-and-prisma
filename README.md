# Premium Auth System (NestJS + Prisma + MongoDB)

A robust authentication system featuring Access and Refresh token logic, serving premium static pages.

## Features
- **NestJS Framework**: Scalable and modular backend architecture.
- **Prisma 7 & MongoDB**: Modern ORM with MongoDB integration (Replica set required).
- **JWT Authentication**:
    - **Access Tokens**: Short-lived tokens for authorization (15m).
    - **Refresh Tokens**: Long-lived tokens stored in HTTP-only cookies (7d).
- **Premium Static UI**: Dark-mode glassmorphism design for Login and Signup pages.
- **Security**: Password hashing with Bcrypt.

## Project Structure
- `static/`: Premium Login/Signup pages (served by NestJS).
- `src/auth/`: Core authentication logic and JWT handling.
- `src/users/`: User data management via Prisma.
- `src/prisma/`: Global Prisma service and MongoDB connection.

## Getting Started

1. **Prerequisites**:
   - Ensure MongoDB is running (Replica set required for Prisma).
   - Node.js installed.

2. **Configuration**:
   - Update `DATABASE_URL` in `.env` if your MongoDB port/auth is different.
   - Current default: `mongodb://localhost:27017/auth`

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Run the App**:
   ```bash
   npm run start:dev
   ```

5. **Access the UI**:
   - Login: [http://localhost:3000/login.html](http://localhost:3000/login.html)
   - Signup: [http://localhost:3000/signup.html](http://localhost:3000/signup.html)

## Implementation Details
- **Refresh Token Rotation**: Refresh tokens are updated on every refresh for enhanced security.
- **HTTP-Only Cookies**: Prevents XSS attacks by keeping tokens out of JavaScript's reach.
- **Global Pipes**: Automated data validation and transformation.
