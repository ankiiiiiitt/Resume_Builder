# Resume Builder Web Application

A full-stack Resume Builder built with the MERN stack (MongoDB, Express, React, Node.js).

## Features
- **Authentication**: JWT-based secure user login and registration.
- **Dynamic Builder**: Real-time live preview while you enter information into a multi-step form.
- **Multiple Templates**: Choose between "Modern Professional" and "Timeless Classic" designs.
- **PDF Export**: Instantly download your resume as a perfectly scaled A4 PDF.
- **Save & Manage**: Store multiple resumes per user and edit or delete them anytime.
- **Responsive & Modern Design**: Clean UI with completely custom vibrant aesthetics.

## Project Structure
- `backend/`: Node.js + Express + MongoDB REST APIs.
- `frontend/`: React + Vite client application.

## Prerequisites
- Node.js (v18+)
- MongoDB running locally or on a cloud provider

## How to Run Locally

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server (starts on port 5000):
   ```bash
   npm run dev
   # or
   npm start
   ```

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm run dev
   ```

### 3. Usage
Open http://localhost:5173 (or http://localhost:5174 as noted in your terminal) in your browser. Note: API runs on `http://localhost:5000` by default.

Sign up for a new account, start building your resume using the live preview feature, and smoothly download it as a PDF!
