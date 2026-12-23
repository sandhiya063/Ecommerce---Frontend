# 🛒 ShoppingZone — Full-Stack E-Commerce App

A modern full-stack e-commerce web application built with **React**, **Node.js**, **Express**, and **MongoDB Atlas**, deployed on **Vercel**.

## 🌐 Live Demo
- **Frontend:** https://ecommerce-frontend-nvec-eight.vercel.app/
- **Backend API:** https://ecommerce-backend-q66w.vercel.app/
- **Backend Repository:** https://github.com/sandhiya063/Ecommerce--Backend.git

## ✨ Features

### Customer
- Unified **User / Admin Login** & Registration with JWT authentication
- Browse products on **Home**, **Shop** (search, category, price filter & sort), and **Category** pages
- **Product Details**, **Wishlist**, and **Shopping Cart** with live cart badge & quantity controls
- **Checkout** with Cash on Delivery / UPI options
- **Order Success** & **My Orders** tracking by Order ID

### Admin
- Secure **Admin Dashboard** to view all products
- **Add / Edit / Delete** products
- **Manage Orders** and update order status (`Order Placed`, `Confirmed`, `Shipped`, `Out for Delivery`, `Delivered`, `Cancelled`)

## 🛠️ Tech Stack
- **Frontend:** React, React Router, Material UI (MUI), Axios, React Icons
- **Backend:** Node.js, Express.js, JWT, bcryptjs, CORS, dotenv
- **Database:** MongoDB Atlas (Mongoose)
- **Deployment:** Vercel

## 🚀 Run Locally

### Frontend
```bash
npm install
npm start
```

### Backend
Create a `.env` file with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```
Then run:
```bash
npm install
npm start
```

## 👩‍💻 Author
**Sandhiya Nagarajan** — [@sandhiya063](https://github.com/sandhiya063)
