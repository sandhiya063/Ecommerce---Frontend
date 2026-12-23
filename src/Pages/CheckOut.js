import React, { useState } from "react";
import axios from "axios";
import {
    TextField,
    Button,
    Paper,
    Typography,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormLabel,
    Divider,
    Box
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const CheckOut = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const getProducts = () => {
        if (location.state?.products?.length > 0) {
            return location.state.products;
        }
        if (location.state?.product) {
            return [{ ...location.state.product, quantity: 1 }];
        }
        return JSON.parse(localStorage.getItem("cart") || "[]");
    };

    const products = getProducts();

    const total = products.reduce((sum, item) => {
        const price = Number(item.discountedPrice || item.price || 0);
        const quantity = Number(item.quantity || 1);
        return sum + price * quantity;
    }, 0);

    const [customerName, setCustomerName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [payment, setPayment] = useState("Cash on Delivery");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const token = localStorage.getItem("token");

        if (!token) {
            setMessage("Please login before placing your order.");
            navigate("/login");
            return;
        }

        if (products.length === 0) {
            setMessage("Your cart is empty.");
            return;
        }

        if (!customerName.trim() || !phone.trim() || !address.trim()) {
            setMessage("Please fill all required details.");
            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone.trim())) {
            setMessage("Enter a valid 10-digit mobile number.");
            return;
        }

        const uniqueOrderId = Date.now();

        const orderDetails = {
            OrderId: uniqueOrderId,
            orderId: String(uniqueOrderId), // Fixes MongoDB E11000 duplicate key error on orderId: null
            ProductName: products.map((item) => item.name).join(", "),
            OrderPrice: String(total),
            customerName: customerName.trim(),
            phone: phone.trim(),
            address: address.trim(),
            payment,
            Status: "Order Placed"
        };

        try {
            setLoading(true);

            const response = await axios.post(
                "https://ecommerce-backend-q66w.vercel.app/

  orders",
                orderDetails,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            const isSuccess =
                response.status === 200 ||
                response.status === 201 ||
                response.data?.success === true;

            if (isSuccess) {
                localStorage.removeItem("cart");
                window.dispatchEvent(new Event("cartUpdated"));
                navigate("/order-success", {
                    state: {
                        order: response.data?.data || response.data
                    }
                });
            } else {
                setMessage(
                    response.data?.message || "Order was not confirmed. Please try again."
                );
            }
        } catch (error) {
            console.error("Order Error:", error.response?.data || error);

            if (error.response?.status === 401) {
                setMessage("Your session expired. Please login again.");
            } else if (!error.response) {
                setMessage("Cannot connect to server (https://ecommerce-backend-q66w.vercel.app/). Make sure your backend is running.");
            } else {
                setMessage(
                    error.response?.data?.message ||
                    error.response?.data?.error ||
                    `Order failed (${error.response.status}). Check your backend console.`
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ maxWidth: 680, mx: "auto", my: 5, px: 2 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                <Typography variant="h4" fontWeight={700} gutterBottom>
                    Checkout
                </Typography>

                <Typography variant="h6" sx={{ mt: 2, mb: 1.5 }}>
                    Order Summary
                </Typography>

                {products.length === 0 ? (
                    <Typography color="text.secondary">No items in checkout.</Typography>
                ) : (
                    products.map((item, index) => (
                        <Box
                            key={item._id || index}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                py: 1,
                                borderBottom: "1px solid #f0f0f0"
                            }}
                        >
                            <Box>
                                <Typography fontWeight={600}>{item.name}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Qty: {item.quantity || 1}
                                </Typography>
                            </Box>
                            <Typography fontWeight={600}>
                                ₹{Number(item.discountedPrice || item.price || 0) * Number(item.quantity || 1)}
                            </Typography>
                        </Box>
                    ))
                )}

                <Divider sx={{ my: 2 }} />

                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                    Total Amount: ₹{total}
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Customer Name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                    />

                    <TextField
                        label="Mobile Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        fullWidth
                        margin="normal"
                        inputProps={{ maxLength: 10 }}
                        required
                    />

                    <TextField
                        label="Delivery Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        fullWidth
                        margin="normal"
                        multiline
                        rows={3}
                        required
                    />

                    <FormLabel sx={{ mt: 2, display: "block" }}>
                        Payment Method
                    </FormLabel>

                    <RadioGroup
                        row
                        value={payment}
                        onChange={(e) => setPayment(e.target.value)}
                    >
                        <FormControlLabel
                            value="Cash on Delivery"
                            control={<Radio />}
                            label="Cash on Delivery"
                        />
                        <FormControlLabel
                            value="UPI"
                            control={<Radio />}
                            label="UPI"
                        />
                    </RadioGroup>

                    {message && (
                        <Typography
                            color="error"
                            sx={{
                                mt: 2,
                                p: 1.5,
                                bgcolor: "#fef2f2",
                                borderRadius: 2,
                                fontSize: 14
                            }}
                        >
                            {message}
                        </Typography>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        sx={{
                            mt: 3,
                            py: 1.5,
                            bgcolor: "#111827",
                            "&:hover": { bgcolor: "#581c87" }
                        }}
                        disabled={loading}
                    >
                        {loading ? "Placing Order..." : "Place Order"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CheckOut;
