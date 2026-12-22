# Canteen Management System

A full-stack online canteen platform with a customer ordering experience and an admin interface for managing food items, orders, customers, and feedback.

## Features

- Customer registration and login
- Browse food items and manage a shopping cart
- Place orders and view order history
- User profile and feedback features
- Admin tools for food and quantity management
- Admin views for customers, orders, and feedback
- OTP-based password recovery through email
- Real-time communication with Socket.IO
- QR-code generation and food image uploads

## Technology Stack

**Frontend:** Angular 10, TypeScript, HTML, CSS, RxJS, Socket.IO Client  
**Backend:** Node.js, Express.js, MongoDB, Mongoose  
**Authentication and utilities:** JWT, bcrypt, Nodemailer, Multer, Google Cloud Storage, QRCode, Socket.IO

## Project Structure

```text
Canteen-Management-System/
├── backend/
│   ├── controller/
│   ├── database/
│   ├── mail/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
└── frontend/
    └── canteen/
        ├── src/
        ├── angular.json
        └── package.json
```

## Run Locally

### 1. Backend

```bash
cd backend
npm install
```

Create a `backend/.env` file with the configuration for your own services:

```env
URL=your_mongodb_connection_string
SECRETKEY=your_jwt_secret
EMAILUSER=your_sender_email
EMAILPASSWORD=your_email_app_password
KEYFILE=path_to_google_cloud_service_account_json
BUCKET=your_google_cloud_storage_bucket
```

Then start the backend:

```bash
npm run dev
```

The server uses port `3000` by default.

### 2. Frontend

In a separate terminal:

```bash
cd frontend/canteen
npm install
ng serve
```

Open the local URL printed by Angular CLI (usually `http://localhost:4200`).

## Configuration and Security Notes

- Do not commit `.env` files, passwords, API keys, service-account JSON files, or other credentials.
- Configure MongoDB, email, and Google Cloud Storage using accounts and credentials you control.
- The email sender is read from `EMAILUSER` and its app password from `EMAILPASSWORD`.
- Review CORS settings, authentication, file-upload validation, and deployment configuration before using this project in production.
- This repository documents the current project implementation; production readiness and payment-gateway integration are not implied.

## License

No license has been specified for this project yet.
