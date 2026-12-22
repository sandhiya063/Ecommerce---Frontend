
import React from "react";
import "./App.css";

import { Routes, Route } from "react-router-dom";

import Header from "./Header";
import Footer from "./Pages//Footer";

import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Category from "./Pages/Category";
import AddProduct from "./Pages/AddProduct";
import ProductDetails from "./Pages/ProductDetails";
import Checkout from "./Pages/CheckOut";
import OrderSuccess from "./Pages/OrderSuccess";
import Cart from "./Pages/Cart";
import Wishlist from "./Pages/Wishlist";

import AdminDashboard from "./Pages/AdminDashboard";
import OrderTracking from "./Pages/OrderTracking";
import AdminOrders from "./Pages/AdminOrders";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import AdminLogin from "./Pages/AdminLogin";

import ProtectedRoute from "./ProtectedRoute";

function App() {

    return (

        <div>

            <Header />

            <Routes>

                {/* PUBLIC PAGES */}

                <Route path="/" element={<Home />} />

                <Route path="/shop" element={<Shop />} />

                <Route path="/category" element={<Category />} />

                <Route path="/product-details" element={<ProductDetails />} />

                {/* AUTHENTICATION */}

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/admin-login" element={<AdminLogin />} />

                {/* CUSTOMER PAGES */}

                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/wishlist"
                    element={
                        <ProtectedRoute>
                            <Wishlist />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/checkout"
                    element={
                        <ProtectedRoute>
                            <Checkout />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/order-success"
                    element={
                        <ProtectedRoute>
                            <OrderSuccess />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/order-tracking"
                    element={
                        <ProtectedRoute>
                            <OrderTracking />
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN PAGES */}

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute adminOnly>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-product"
                    element={
                        <ProtectedRoute adminOnly>
                            <AddProduct />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/orders"
                    element={
                        <ProtectedRoute adminOnly>
                            <AdminOrders />
                        </ProtectedRoute>
                    }
                />

            </Routes>

            <Footer />

        </div>
    );
}

export default App;
