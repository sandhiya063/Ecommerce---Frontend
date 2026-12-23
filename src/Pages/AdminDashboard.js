import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Card, CardContent, CardMedia, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const API = "https://ecommerce-backend-q66w.vercel.app/

  addProduct";

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const fetchProducts = async () => {
        try {
            const response = await axios.get(API);
            setProducts(response.data);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load products");
        }
    };

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user") || "null");
        if (!token || !user || user.role !== "admin") {
            navigate("/login");
            return;
        }
        fetchProducts();
    }, [navigate, token]);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;

        try {
            await axios.delete(`${API}/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage("Product deleted successfully");
            fetchProducts();
        } catch (error) {
            console.error(error);
            setMessage("Unable to delete product");
        }
    };

    const handleEdit = (product) => {
        navigate("/add-product", { state: { product } });
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.dispatchEvent(new Event("authChanged"));
        navigate("/login");
    };

    return (
        <Box sx={{ maxWidth: 1300, mx: "auto", p: 4 }}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                    mb: 3
                }}
            >
                <Typography variant="h4" fontWeight={800}>
                    Admin Dashboard
                </Typography>

                <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                    <Button
                        variant="contained"
                        sx={{ bgcolor: "#581c87" }}
                        onClick={() => navigate("/add-product")}
                    >
                        Add Product
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={() => navigate("/admin/orders")}
                    >
                        Manage Orders
                    </Button>
                    <Button color="error" variant="outlined" onClick={handleLogout}>
                        Logout
                    </Button>
                </Box>
            </Box>

            {message && (
                <Typography sx={{ mb: 2 }} color="primary" fontWeight={600}>
                    {message}
                </Typography>
            )}

            <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
                All Products ({products.length})
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                    gap: 3
                }}
            >
                {products.map((item) => (
                    <Card key={item._id} sx={{ borderRadius: 3, boxShadow: 2 }}>
                        <CardMedia
                            component="img"
                            height="180"
                            image={item.image}
                            alt={item.name}
                        />
                        <CardContent>
                            <Typography variant="h6" fontWeight={700}>
                                {item.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {item.category}
                            </Typography>
                            <Typography sx={{ mt: 1 }}>
                                Price: <strong>₹{item.price}</strong>
                            </Typography>
                            <Typography>
                                Discount: <strong>₹{item.discountedPrice}</strong>
                            </Typography>
                            <Typography>Stock: {item.stock}</Typography>

                            <Box sx={{ display: "flex", gap: 1.5, mt: 2 }}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={() => handleEdit(item)}
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant="contained"
                                    color="error"
                                    fullWidth
                                    onClick={() => handleDelete(item._id)}
                                >
                                    Delete
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            {products.length === 0 && (
                <Typography sx={{ mt: 3 }} color="text.secondary">
                    No products available.
                </Typography>
            )}
        </Box>
    );
};

export default AdminDashboard;
