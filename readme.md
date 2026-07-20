

# Node.js User Onboarding & Authentication API

A production-ready RESTful API for user onboarding, authentication, and session management. This system is built using modern ES6 syntax and strictly implements the Data Transfer Object (DTO) and Domain Service (DOS) patterns for secure, scalable architecture.

## 🚀 Key Features

- **ES6 Modules:** Built with modern JavaScript (`import`/`export`).
- **DTO & Service Patterns:** Clean separation of concerns. Business logic is isolated in services, and data leaving the API is sanitized using DTOs.
- **Advanced JWT Authentication:** Dual-token system (Short-lived Access Token + Long-lived Refresh Token).
- **JTI-based Token Revocation:** Refresh tokens are tracked in MongoDB using a unique JTI (JWT ID). Logging out purges the JTI, instantly invalidating the session.
- **Global Error Handling:** Centralized operational error management utilizing a custom `AppError` class for secure, uniform API responses.
- **Password Security:** Salted and hashed password storage using `bcrypt`.



## 📁 Architecture

```text
user-onboarding/
├── dtos/
│   └── user.dto.js           # Sanitizes user data for client response
├── models/
│   ├── user.model.js         # Mongoose schema for User
│   └── token.model.js        # Mongoose schema for active JTI tracking
├── services/
│   └── auth.service.js       # Core business & database logic
├── controllers/
│   └── auth.controller.js    # Request handling & HTTP responses
├── middlewares/
│   ├── auth.middleware.js    # JWT verification & route protection
│   └── error.middleware.js   # Centralized global error handler
├── utils/
│   └── appError.js           # Custom operational error class
├── .env                      # Environment variables
├── package.json              # Project metadata & dependencies
└── app.js                 # Application entry point & routing
```

## ⚙️ Installation & Setup

1. **Clone the repository and initialize:**
   ```bash
   npm init -y
   ```

2. **Install dependencies:**
   ```bash
   npm install express mongoose jsonwebtoken bcrypt dotenv uuid
   npm install --save-dev nodemon
   ```
   *Note: Ensure `"type": "module"` is added to your `package.json`.*



4. **Start the Development Server:**
   ```bash
   npm run dev
   ```

## 📡 API Endpoints

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Authenticate & get tokens | No |
| `GET`  | `/api/auth/profile` | Get current user profile | Yes |
| `POST` | `/api/auth/refresh` | Obtain a new access token | No |
| `POST` | `/api/auth/logout` | Revoke session (Delete JTI) | No |


## 🚀 Features

- **Layered Architecture:** Clean separation of concerns using Routers, Controllers, Services, and Data Access Objects (DAOs).
- **Advanced JWT Authentication:** Short-lived Access Tokens and long-lived Refresh Tokens.
- **Refresh Token Rotation & Reuse Detection:** Prevents replay attacks by invalidating token families if a stolen token is reused.
- **Data Transfer Objects (DTOs):** Strict validation of incoming requests and sanitization of outgoing responses to prevent data leaks.
- **Centralized Error Handling:** Custom `AppError` class and global error middleware to ensure consistent, secure JSON responses (preventing user enumeration).
- **Security Best Practices:** Password hashing (bcrypt), explicit CORS configuration, and strict HTTP status code preservation.

---

## 🏗️ Architecture & Folder Structure

The application follows a strict Request/Response lifecycle to keep the code modular and testable:

1. **Routes (`/routes`)**: Defines API endpoints and attaches middleware.
2. **Middleware (`/middlewares`)**: Intercepts requests for authentication (JWT verification) and global error catching.
3. **Controllers (`/controllers`)**: Handles HTTP request/response objects, invokes DTOs, and passes data to the Service layer.
4. **DTOs (`/dtos`)**: Validates incoming data (Request DTO) and shapes outgoing data (Response DTO).
5. **Services (`/services`)**: Contains the core business logic (e.g., hashing passwords, generating tokens, checking token validity).
6. **DAOs (`/daos`)**: The Data Access Object layer that directly interacts with the database, decoupling the business logic from the ORM.
7. **Models (`/models`)**: Mongoose schemas defining the database structure.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose
- **Security:** `bcrypt` (password hashing), `jsonwebtoken` (JWTs), `cors`
- **Architecture Patterns:** DAO, DTO, Service Layer

---