# SMUCT IEMS — Integrated Educational Management System

A full-stack, mobile-responsive university portal for **Shanto-Mariam University of Creative Technology (SMUCT)**, inspired by Pipilika, built with **React (Vite)** and **Node.js (Express)**.

## Features
- **Responsive Design:** Automatically adapts to mobile phones, tablets, and desktop screens with a collapsible mobile navigation drawer.
- **Role-Based Authentication:** Login and Sign Up for **Student**, **Teacher**, and **Staff** roles, plus 1-click Demo Login.
- **Student Portal:** View attendance, CGPA, enrolled courses, marks, class routine, exam schedule, and university notices.
- **Teacher Portal:** View assigned classes, manage student marks/grades, and publish notices.
- **Staff / Admin Portal:** Monitor total users, role breakdown, recent activities, and publish university-wide notices.

## Tech Stack
- **Frontend:** React 19, Vite, Responsive CSS Grid/Flexbox
- **Backend:** Node.js, Express, CORS, JSON file persistence (`backend/db.json`)

## Getting Started

### 1. Start the Backend
```bash
cd backend
npm install
node server.js
```
The backend runs on `http://localhost:5000`.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

## Demo Credentials
- **Student:** ID `ST001` | Password `1234`
- **Teacher:** ID `TC001` | Password `1234`
- **Staff:** ID `SF001` | Password `1234`

---
**Developer:** MD. Nayim Hossain
