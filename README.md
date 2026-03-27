# Flex Gym Management System

A modern, full-stack Gym Management System built with the MERN stack (MongoDB, Express, React, Node.js).

## Features
- **Separate Portals:** Distinct dashboards for Admin and Users.
- **Authentication:** JWT-based Email/Password login + Google OAuth login.
- **Modern UI:** Dark, energetic fitness-themed design with smooth animations.
- **User Dashboard:** View memberships, upcoming schedule, and history.
- **Admin Dashboard:** Total members/revenue, manage plans, and view users.

## Project Structure
- **/frontend**: React.js application using Vite, React Router, Recharts, and Context API.
- **/backend**: Node.js and Express.js REST API with Mongoose schemas and JWT middleware.

## Setup Instructions

### Prerequisites
1. Ensure **Node.js** is installed.
2. Ensure **MongoDB** is installed and running locally on port `27017` (or modify `backend/.env` with your Mongo URI).

### 1. Backend Setup
Open a terminal in the `backend` directory:
```bash
cd backend
npm install
```

**Seed the Database (Optional but Recommended):**
This creates an admin account and 3 default membership plans.
```bash
node seed.js
```
*(Admin Credentials after seeding: Email: `admin@flexgym.com` Password: `admin123`)*

**Start Backend Server:**
```bash
npm start
```
*(Or use `node server.js`)*

### 2. Frontend Setup
Open another terminal in the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```
Open your browser to `http://localhost:5173` (or the port Vite provides) to view the application!

## Testing Google OAuth
To use Google Login, you need a valid Google Client ID from the Google Cloud Console. Keep in mind that for full actual verification you need to swap out `DONT_USE_THIS_MOCK_GOOGLE_ID_IN_PROD` in `.env` and `YOUR_CLIENT_ID` in `frontend/src/App.jsx` with real Client IDs. Currently, it catches simple decoded payloads to function properly as a mock design.

Enjoy your new Gym Management System!
