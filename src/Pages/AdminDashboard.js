
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Button,
    Card,
    CardContent,
    CardMedia,
    Typography
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/addProduct";

const AdminDashboard = () => {

    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    useEffect(() => {

        const user = JSON.parse(localStorage.getItem("user"));

        if (!token || !user || user.role !== "admin") {
            navigate("/admin-login");
            return;
        }

        fetchProducts();

    }, [navigate, token]);

    const fetchProducts = async () => {

        try {

            const response = await axios.get(API);

            setProducts(response.data);

        } catch (error) {

            console.log(error);
            setMessage("Unable to load products");

        }

    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await axios.delete(
                `${API}/${id}`,
                config
            );

            setMessage("Product deleted successfully");

            fetchProducts();

        } catch (error) {

            console.log(error);
            setMessage("Unable to delete product");

        }

    };

    const handleEdit = (product) => {

        navigate("/add-product", {
            state: {
                product: product
            }
        });

    };

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/admin-login");

    };

    return (

        <div className="admin-page">

            <div className="admin-header">

                <Typography variant="h4">
                    Admin Dashboard
                </Typography>

                <div>

                    <Button
                        variant="contained"
                        onClick={() => navigate("/add-product")}
                    >
                        Add Product
                    </Button>

                    <Button
                        variant="outlined"
                        onClick={() => navigate("/admin-orders")}
                        sx={{ ml: 2 }}
                    >
                        Manage Orders
                    </Button>

                    <Button
                        color="error"
                        onClick={handleLogout}
                        sx={{ ml: 2 }}
                    >
                        Logout
                    </Button>

                </div>

            </div>

            {message && (
                <Typography sx={{ mt: 2 }}>
                    {message}
                </Typography>
            )}

            <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
                All Products ({products.length})
            </Typography>

            <div className="admin-product-grid">

                {products.map((item) => (

                    <Card
                        className="admin-product-card"
                        key={item._id}
                    >

                        <CardMedia
                            component="img"
                            height="180"
                            image={item.image}
                            alt={item.name}
                        />

                        <CardContent>

                            <Typography variant="h6">
                                {item.name}
                            </Typography>

                            <Typography>
                                Category: {item.category}
                            </Typography>

                            <Typography>
                                Price: ₹{item.price}
                            </Typography>

                            <Typography>
                                Discount Price: ₹{item.discountedPrice}
                            </Typography>

                            <Typography>
                                Stock: {item.stock}
                            </Typography>

                            <div className="admin-actions">

                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => handleEdit(item)}
                                >
                                    Edit
                                </Button>

                                <Button
                                    variant="contained"
                                    color="error"
                                    onClick={() => handleDelete(item._id)}
                                >
                                    Delete
                                </Button>

                            </div>

                        </CardContent>

                    </Card>

                ))}

            </div>

            {products.length === 0 && (
                <Typography sx={{ mt: 3 }}>
                    No products available.
                </Typography>
            )}

        </div>

    );

};

export default AdminDashboard;
