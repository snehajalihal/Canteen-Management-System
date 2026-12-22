# Canteen Management System

A full-stack online canteen ordering and administration application built with Angular, Node.js, Express and MongoDB.

## Overview

The application provides customer-facing food browsing, cart and ordering workflows alongside administrative tools for food catalogue and inventory management, customer administration, order processing and feedback review.

## Features

### Customer
- Register and sign in.
- Browse food items and manage a shopping cart.
- Place orders and view order history/details.
- Manage profile information and submit feedback.
- Access QR-code-related functionality.

### Administration
- Add, edit and manage food items and availability.
- View customer information.
- Review and manage orders and order history.
- Review customer feedback.
- Manage payment/order status fields.

### Platform
- JWT-based authentication and protected routes.
- OTP-based password recovery with email delivery.
- Socket.IO integration for real-time application events.
- Image upload integration with Google Cloud Storage.
- Angular route guards and HTTP services.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Angular 10, TypeScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| Real-time | Socket.IO |
| Email | Nodemailer |
| Uploads / storage | Multer, Google Cloud Storage |
| QR codes | qrcode |

## Repository Structure

```text
Canteen-Management-System/
├── backend/
│   ├── controller/
│   ├── database/
│   ├── mail/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   └── canteen/
│       ├── src/
│       │   ├── app/
│       │   │   ├── admin/
│       │   │   ├── auth/
│       │   │   ├── index/
│       │   │   ├── services/
│       │   │   └── user/
│       │   └── assets/
│       ├── angular.json
│       └── package.json
├── .gitignore
└── README.md
```

## Run Locally

### Prerequisites
- Node.js and npm
- MongoDB connection string
- Angular CLI compatible with Angular 10
- Google Cloud Storage credentials and bucket, if using image upload
- SMTP/app-password configuration, if using OTP email

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env` using the variable names referenced by the backend:

```env
URL=your_mongodb_connection_string
SECRETKEY=replace_with_a_long_random_secret
EMAILPASSWORD=your_email_app_password
KEYFILE=path_to_google_cloud_service_account_json
BUCKET=your_storage_bucket_name
```

The email sender address is configured in `backend/mail/mail.js`; configure it with an email account you control before enabling OTP email.

Start the API server:

```bash
npm run dev
```

The backend defaults to port `3000`.

### 2. Frontend

Open a second terminal:

```bash
cd frontend/canteen
npm install
npx ng serve
```

The Angular development server defaults to `http://localhost:4200/`.

## Security Notes

- Never commit `.env` files, service-account JSON files, API keys, passwords or JWT secrets.
- Replace the sample email sender configuration with an account you control.
- Restrict CORS to trusted frontend origins before production deployment.
- Review authentication, file-upload validation and dependency versions before exposing the application publicly.

## Project Scope

This repository contains the Angular frontend and Express/MongoDB backend source code. It excludes generated dependencies, legacy test scaffolding and project paperwork to keep the GitHub repository focused on the runnable application source.

