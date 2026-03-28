# CRM Mini Dashboard with React & MUI

A simple **Customer Relationship Management (CRM) dashboard** built with **React** and **Material UI (MUI)**.  
Supports **Create, Read, Update, Delete** (CRUD) operations for customers, login/register, and a sidebar navigation.

---

## 📸 Screenshots (Example)
- Sidebar with `Dashboard | All Customers | Add Customer`
- Customer list with **Edit/Delete** buttons
- Add customer form with fields: `Name, Email, Phone, Company`

---

## 🚀 Features

- **Login & Register** (JWT authentication)
- **Dashboard**: Shows user stats and quick overview
- **All Customers**:
  - View all customers in a table
  - **Edit & Delete** each customer directly from the table
  - Updates are **automatically reflected** without manual refresh
- **Add Customer**:
  - Add new customer with form
  - After adding, customer appears immediately in `All Customers`

---

## 🔧 Tech Stack

- **Frontend**
  - React 18
  - React Router 6
  - Material UI (MUI v5)
- **Backend (API)**
  - Node.js / Express (or your backend)
  - REST API for customers and auth
- **Authentication**
  - JWT stored in `localStorage`

---

## 📦 How to Run

1. **Start backend**
   - Start your backend in port `5000` (or edit `API_BASE_URL` in `src/services/api.js`):
   ```bash
   cd your-backend-folder
   npm start
   ```

2. **Start frontend**
   - Install dependencies:
   ```bash
   cd your-react-crm-project
   npm install
   ```
   - Start dev server:
   ```bash
   npm start
   ```
   - The app opens at `http://localhost:3000`

---

## 🌐 Environment

- **Frontend**:
  - Port: `3000`
- **Backend** (example):
  - Port: `5000`
  - API Base URL: `http://localhost:5000/api`

---

## 📄 Pages Structure

- `Login` → `/login`
- `Register` → `/register`
- `Dashboard` → `/` (Sidebar: Dashboard link)
- `All Customers` → `/all-customers` (Sidebar: All Customers link)
- `Add Customer` → `/add-customer` (Sidebar: Add Customer link)

Edit/Delete buttons work **automatically** for all customers.

---

## 📂 Folder Structure (Frontend)


---

## 📦 Deploy Options

- **Frontend**:
  - `npm run build` then deploy `build/` folder to Netlify / Vercel / GitHub Pages
- **Backend**:
  - Deploy on platforms like Render, Heroku, or your own server
 
