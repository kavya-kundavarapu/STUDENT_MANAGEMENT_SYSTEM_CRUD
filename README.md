# 🎓 Student Management System (MERN + React Vite + Bootstrap)

A beginner-friendly **Student Management System** built using:

- **React + Vite** (Frontend)
- **Node.js + Express.js** (Backend)
- **MongoDB** (Database)
- **Bootstrap 5** (UI Framework)
- **Axios** (API calls)

This is a complete CRUD application where you can:

✔ Add Students  
✔ View Students  
✔ Edit Students  
✔ Delete Students  
✔ Display them in a professional Bootstrap Table  

---

## 📌 Features

### 🔹 Frontend Features
- Modern UI using **Bootstrap 5**
- Fully responsive table design
- Edit/Delete from table
- Form validation
- React Router navigation

### 🔹 Backend Features
- REST API (GET, POST, PUT, DELETE)
- MongoDB database connection
- MVC architecture (Model, Controller, Routes)
- Proper error handling

---

## 📂 Folder Structure

```
student-management-system/
│── student-backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── .env
│── student-frontend/
    ├── src/
        ├── components/
        ├── App.jsx
        ├── main.jsx
```

---

## 🚀 Installation & Running the Project

### 👉 1. Clone the repository
```bash
git clone https://github.com/your-username/student-management-system.git
```

---

## 🟦 Backend Setup (Node.js + Express + MongoDB)

```
cd student-backend
npm install
```

Create `.env`:

```
MONGO_URI=mongodb://127.0.0.1:27017/student
PORT=5000
```

Start backend:
```
npm start
```

---

## 🟩 Frontend Setup (React + Vite)

```
cd student-frontend
npm install
npm run dev
```

---

## 📡 API Endpoints (For Interview)

| Method | Endpoint              | Description         |
|--------|------------------------|---------------------|
| GET    | /api/students          | Get all students   |
| GET    | /api/students/:id      | Get single student |
| POST   | /api/students          | Create student     |
| PUT    | /api/students/:id      | Update student     |
| DELETE | /api/students/:id      | Delete student     |

---

## 📸 Screenshots (UI Layout)
                                                               ----Home Page-----
<img width="1919" height="699" alt="Screenshot 2025-11-29 184648" src="https://github.com/user-attachments/assets/afb4a813-67b7-47fe-9631-6fe2d81c645b" />
                                                               -----EDIT Page------
<img width="1919" height="746" alt="Screenshot 2025-11-29 185210" src="https://github.com/user-attachments/assets/578f44e0-d85d-47ac-bd47-c6da1966fff3" />



### Dashboard Table View
```
------------------------------------------------------------
| # | Name     | Email            | Course | Age | Actions |
------------------------------------------------------------
| 1 | Kavya    | kavya@mail.com   | React  | 22  | Edit 📝 |
| 2 | Mani     | mani@mail.com    | Node   | 23  | Delete |
------------------------------------------------------------
```

### Add Student Form
```
-------------------------------------
| Name:   [__________]              |
| Email:  [__________]              |
| Course: [__________]              |
| Age:    [__]                      |
|  [Submit]                          |
-------------------------------------
```

---

## 🟣 Deployment Steps

### Backend → Render
- Create new service
- Select repository
- Add environment variables
- Deploy

### Frontend → Vercel
- Import GitHub project
- Set `"vite"` as framework
- Deploy

---

## 🎤 How to Explain in Interview (Short Answer)

**“This is a full-stack Student Management System using MERN.  
It performs CRUD operations using REST APIs.  
Frontend is React (Vite) with Bootstrap.  
Backend is Express with MVC architecture.  
MongoDB is used for persistent storage."**

---

## ⭐ Author
Kavya  
MCA Student | MERN Developer | React Beginner

