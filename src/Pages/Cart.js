
import React, { useState, useEffect } from "react";
import {
    Box,
    Paper,
    Typography,
    Divider,
    Button
} from "@mui/material";

import { FaRupeeSign } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Cart = () => {

    const [cart, setCart] = useState([]);
    const navigate = useNavigate();

    const fetchCart = () => {

        const savedCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        setCart(savedCart);

    };

    useEffect(() => {

        fetchCart();

        window.addEventListener("cartUpdated", fetchCart);

        return () => {
            window.removeEventListener("cartUpdated", fetchCart);
        };

    }, []);

    // UPDATE QUANTITY

    const updateQuantity = (id, change) => {

        const updatedCart = cart.map((item) => {

            if (item._id === id) {

                const quantity = Math.max(
                    1,
                    Number(item.quantity || 1) + change
                );

                return {
                    ...item,
                    quantity
                };

            }

            return item;

        });

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

        window.dispatchEvent(new Event("cartUpdated"));

    };

    // REMOVE PRODUCT

    const removeCart = (id) => {

        const updatedCart = cart.filter(
            (item) => item._id !== id
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

        window.dispatchEvent(new Event("cartUpdated"));

    };

    // TOTAL PRICE

    const totalPrice = cart.reduce(
        (total, item) =>
            total +
            Number(item.discountedPrice || item.price || 0) *
            Number(item.quantity || 1),
        0
    );

    // PROCEED TO CHECKOUT

    const handleCheckout = () => {

        navigate("/checkout", {
            state: {
                products: cart,
                totalAmount: totalPrice
            }
        });

    };

    return (

        <Box sx={{
            maxWidth: 1000,
            mx: "auto",
            p: 3,
            minHeight: "70vh"
        }}>

            <Typography variant="h4" fontWeight="bold" mb={3}>
                My Cart ({cart.length})
            </Typography>

            {cart.length === 0 ? (

                <Paper sx={{ p: 4, textAlign: "center" }}>

                    <Typography mb={2}>
                        Your cart is empty!
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={() => navigate("/shop")}
                    >
                        Continue Shopping
                    </Button>

                </Paper>

            ) : (

                <>

                    {cart.map((item) => (

                        <Paper
                            key={item._id}
                            sx={{
                                p: 2.5,
                                mb: 2,
                                borderRadius: 2,
                                display: "flex",
                                alignItems: "center",
                                gap: 3,
                                flexWrap: "wrap"
                            }}
                        >

                            <img
                                src={item.image}
                                alt={item.name}
                                onError={(e) => {
                                    e.target.src =
                                        "https://placehold.co/150x150";
                                }}
                                style={{
                                    width: 120,
                                    height: 120,
                                    objectFit: "contain"
                                }}
                            />

                            <Box sx={{ flexGrow: 1 }}>

                                <Typography variant="h6" fontWeight="bold">
                                    {item.name}
                                </Typography>

                                <Typography color="text.secondary">
                                    {item.category}
                                </Typography>

                                <Typography color="success.main" fontWeight="bold">
                                    ₹{item.discountedPrice || item.price}
                                </Typography>

                                <Box sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    mt: 2
                                }}>

                                    <Button
                                        variant="outlined"
                                        onClick={() => updateQuantity(item._id, -1)}
                                    >
                                        -
                                    </Button>

                                    <Typography>
                                        {item.quantity || 1}
                                    </Typography>

                                    <Button
                                        variant="outlined"
                                        onClick={() => updateQuantity(item._id, 1)}
                                    >
                                        +
                                    </Button>

                                </Box>

                            </Box>

                            <Button
                                variant="outlined"
                                color="error"
                                onClick={() => removeCart(item._id)}
                            >
                                Remove
                            </Button>

                        </Paper>

                    ))}

                    <Paper sx={{ p: 3, mt: 3 }}>

                        <Divider sx={{ mb: 2 }} />

                        <Typography
                            variant="h5"
                            fontWeight="bold"
                            textAlign="right"
                        >
                            Total: ₹{totalPrice}
                        </Typography>

                        <Button
                            fullWidth
                            variant="contained"
                            color="success"
                            sx={{ mt: 3 }}
                            onClick={handleCheckout}
                        >
                            Proceed to Checkout
                        </Button>

                    </Paper>

                </>

            )}

        </Box>

    );

};

export default Cart;
