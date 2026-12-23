
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Paper,
    Typography,
    Button,
    MenuItem,
    TextField
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const AdminOrders = () => {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");

    const statuses = [
        "Order Placed",
        "Confirmed",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled"
    ];

    const fetchOrders = async () => {

        try {

            const response = await axios.get(
                "https://ecommerce-backend-q66w.vercel.app/

  orders",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setOrders(response.data);

        } catch (error) {

            console.log(error.response || error);

            setMessage(
                error.response?.data?.message ||
                "Unable to load orders"
            );

        }

    };

    useEffect(() => {

        const user = JSON.parse(
            localStorage.getItem("user") || "null"
        );

        if (!token || !user || user.role !== "admin") {
            navigate("/admin-login");
            return;
        }

        fetchOrders();
// eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigate, token]);

    const updateStatus = async (id, status) => {

        try {

            await axios.put(
                `https://ecommerce-backend-q66w.vercel.app/

  orders/${id}`,
                {
                    Status: status
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Order status updated successfully");

            fetchOrders();

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Unable to update order"
            );

        }

    };

    return (

        <div style={{ maxWidth: 1100, margin: "40px auto", padding: 20 }}>

            <Typography variant="h4" mb={3}>
                Customer Orders
            </Typography>

            <Button
                variant="outlined"
                onClick={() => navigate("/admin")}
                sx={{ mb: 3 }}
            >
                Back to Dashboard
            </Button>

            {message && (
                <Typography sx={{ mb: 2 }}>
                    {message}
                </Typography>
            )}

            {orders.length === 0 && (
                <Typography>No orders available.</Typography>
            )}

            {orders.map((order) => (

                <Paper
                    key={order._id}
                    elevation={3}
                    sx={{ p: 3, mb: 3 }}
                >

                    <Typography variant="h6">
                        Order ID: {order.OrderId}
                    </Typography>

                    <Typography>
                        Customer: {order.customerName}
                    </Typography>

                    <Typography>
                        Email: {order.userId?.email || "Not available"}
                    </Typography>

                    <Typography>
                        Product: {order.ProductName}
                    </Typography>

                    <Typography>
                        Amount: ₹{order.OrderPrice}
                    </Typography>

                    <Typography>
                        Phone: {order.phone}
                    </Typography>

                    <Typography>
                        Address: {order.address}
                    </Typography>

                    <Typography>
                        Payment: {order.payment}
                    </Typography>

                    <Typography sx={{ mt: 2 }}>
                        Update Order Status
                    </Typography>

                    <TextField
                        select
                        value={order.Status}
                        onChange={(e) => {
                            updateStatus(order._id, e.target.value);
                        }}
                        sx={{ mt: 1, minWidth: 220 }}
                    >

                        {statuses.map((status) => (

                            <MenuItem
                                key={status}
                                value={status}
                            >
                                {status}
                            </MenuItem>

                        ))}

                    </TextField>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 2 }}
                    >
                        Ordered on: {
                            new Date(order.createdAt).toLocaleString()
                        }
                    </Typography>

                </Paper>

            ))}

        </div>

    );

};

export default AdminOrders;

