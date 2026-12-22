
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
    FormLabel
} from "@mui/material";

import { useLocation, useNavigate } from "react-router-dom";

const CheckOut = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    // GET PRODUCTS FROM CART OR BUY NOW

    const getProducts = () => {

        if (
            location.state?.products &&
            location.state.products.length > 0
        ) {
            return location.state.products;
        }

        if (location.state?.product) {
            return [
                {
                    ...location.state.product,
                    quantity: 1
                }
            ];
        }

        // Get cart from localStorage if navigation state is missing
        return JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

    };

    const products = getProducts();

    // CALCULATE TOTAL PRICE

    const total = products.reduce((sum, item) => {

        const price = Number(
            item.discountedPrice || item.price || 0
        );

        const quantity = Number(item.quantity || 1);

        return sum + price * quantity;

    }, 0);

    // CUSTOMER DETAILS

    const [customerName, setCustomerName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    const [payment, setPayment] = useState("Cash on Delivery");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // PLACE ORDER

    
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

    if (!customerName || !phone || !address) {
        setMessage("Please fill all required details.");
        return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
        setMessage("Enter a valid 10-digit mobile number.");
        return;
    }

    const orderDetails = {
        OrderId: Date.now(),
        ProductName: products.map(item => item.name).join(", "),
        OrderPrice: String(total),
        customerName,
        phone,
        address,
        payment
    };

    try {

        setLoading(true);

        const response = await axios.post(
            "http://localhost:5000/orders",
            orderDetails,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (response.data.success) {

            localStorage.removeItem("cart");

            window.dispatchEvent(
                new Event("cartUpdated")
            );

            navigate("/order-success", {
                state: {
                    order: response.data.data
                }
            });

        } else {

            setMessage("Order was not confirmed. Please try again.");

        }

    } catch (error) {

        console.log("Order Error:", error.response?.data || error);

        if (error.response?.status === 401) {
            setMessage("Your session expired. Please login again.");
        } else {
            setMessage(
                error.response?.data?.message ||
                "Order failed. Please try again."
            );
        }

    } finally {

        setLoading(false);

    }

};


    return (

        <div className="checkout-page">

            <Paper
                elevation={4}
                sx={{
                    maxWidth: "650px",
                    margin: "40px auto",
                    padding: "30px"
                }}
            >

                <Typography variant="h4" gutterBottom>
                    Checkout
                </Typography>

                {/* ORDER SUMMARY */}

                <Typography variant="h6" sx={{ mb: 2 }}>
                    Order Summary
                </Typography>

                {products.map((item, index) => (

                    <div key={item._id || index}>

                        <Typography>
                            {item.name}
                        </Typography>

                        <Typography color="text.secondary">
                            Quantity: {item.quantity || 1}
                        </Typography>

                        <Typography>
                            ₹{Number(
                                item.discountedPrice || item.price || 0
                            ) * Number(item.quantity || 1)}
                        </Typography>

                    </div>

                ))}

                <Typography
                    variant="h6"
                    sx={{ mt: 3, mb: 3 }}
                >
                    Total Amount: ₹{total}
                </Typography>

                {/* CUSTOMER DETAILS */}

                <form onSubmit={handleSubmit}>

                    <TextField
                        label="Customer Name"
                        value={customerName}
                        onChange={(e) =>
                            setCustomerName(e.target.value)
                        }
                        fullWidth
                        margin="normal"
                        required
                    />

                    <TextField
                        label="Mobile Number"
                        value={phone}
                        onChange={(e) =>
                            setPhone(e.target.value)
                        }
                        fullWidth
                        margin="normal"
                        inputProps={{
                            maxLength: 10
                        }}
                        required
                    />

                    <TextField
                        label="Delivery Address"
                        value={address}
                        onChange={(e) =>
                            setAddress(e.target.value)
                        }
                        fullWidth
                        margin="normal"
                        multiline
                        rows={3}
                        required
                    />

                    {/* PAYMENT METHOD */}

                    <FormLabel sx={{ mt: 3 }}>
                        Payment Method
                    </FormLabel>

                    <RadioGroup
                        value={payment}
                        onChange={(e) =>
                            setPayment(e.target.value)
                        }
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
                            sx={{ mt: 2 }}
                        >
                            {message}
                        </Typography>

                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{ mt: 3 }}
                        disabled={loading}
                    >
                        {loading
                            ? "Placing Order..."
                            : "Place Order"}
                    </Button>

                </form>

            </Paper>

        </div>

    );

};

export default CheckOut;
