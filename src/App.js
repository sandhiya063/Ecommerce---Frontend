import React from "react";
import "./App.css";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Header from "./Header";
import Footer from "./Pages/Footer";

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
import ProtectedRoute from "./ProtectedRoute";

function App() {
    const location = useLocation();
    const isAuthPage =
        location.pathname === "/login" ||
        location.pathname === "/register" ||
        location.pathname === "/admin-login";

    return (
        <div className="app-shell">
            {!isAuthPage && <Header />}

            <main className="app-main">
                <Routes>
                    {/* UNIFIED AUTH PAGES */}
                    <Route path="/login" element={<Login defaultRole="user" />} />
                    <Route path="/admin-login" element={<Login defaultRole="admin" />} />
                    <Route path="/register" element={<Register />} />

                    {/* CUSTOMER & SHOP PAGES (REQUIRE LOGIN) */}
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/shop"
                        element={
                            <ProtectedRoute>
                                <Shop />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/category"
                        element={
                            <ProtectedRoute>
                                <Category />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/product-details"
                        element={
                            <ProtectedRoute>
                                <ProductDetails />
                            </ProtectedRoute>
                        }
                    />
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

                    {/* FALLBACK */}
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </main>

            {!isAuthPage && <Footer />}
        </div>
    );
}

export default App;
