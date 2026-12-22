
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    TextField,
    Button,
    Paper,
    Typography,
    MenuItem
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import "./AddProduct.css";

const API = "http://localhost:5000/addProduct";

const emptyProduct = {
    name: "",
    category: "",
    price: "",
    discountedPrice: "",
    offerPercentage: "",
    ratings: "",
    ratingUsers: "",
    image: "",
    description: "",
    stock: ""
};

const AddProduct = () => {

    const [product, setProduct] = useState(emptyProduct);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();
    const location = useLocation();

    const editProduct = location.state?.product;

    const token = localStorage.getItem("token");

    useEffect(() => {

        const user = JSON.parse(localStorage.getItem("user"));

        if (!token || !user || user.role !== "admin") {
            navigate("/admin-login");
            return;
        }

        if (editProduct) {
            setProduct({
                ...emptyProduct,
                ...editProduct
            });
        }

    }, [editProduct, navigate, token]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setProduct({
            ...product,
            [name]: value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            !product.name ||
            !product.category ||
            !product.price ||
            !product.discountedPrice ||
            !product.image
        ) {
            setMessage("Please fill all required fields");
            return;
        }

        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };

        const productData = {
            ...product,
            price: Number(product.price),
            discountedPrice: Number(product.discountedPrice),
            offerPercentage: Number(product.offerPercentage || 0),
            ratings: Number(product.ratings || 0),
            ratingUsers: Number(product.ratingUsers || 0),
            stock: Number(product.stock || 0)
        };

        try {

            if (editProduct) {

                await axios.put(
                    `${API}/${editProduct._id}`,
                    productData,
                    config
                );

                setMessage("Product updated successfully!");

            } else {

                await axios.post(
                    API,
                    productData,
                    config
                );

                setMessage("Product added successfully!");

            }

            setProduct(emptyProduct);

            setTimeout(() => {
                navigate("/admin");
            }, 1000);

        } catch (error) {

            console.log(error);

            setMessage(
                error.response?.data?.message ||
                "Unable to save product"
            );

        }

    };

    return (

        <div className="add-product-page">

            <Paper className="add-product-form" elevation={4}>

                <Typography variant="h4" gutterBottom>
                    {editProduct ? "Update Product" : "Add New Product"}
                </Typography>

                <form onSubmit={handleSubmit}>

                    <TextField
                        label="Product Name"
                        name="name"
                        value={product.name}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                    />

                    <TextField
                        select
                        label="Category"
                        name="category"
                        value={product.category}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                    >
                        <MenuItem value="Electronics">Electronics</MenuItem>
                        <MenuItem value="Fashion">Fashion</MenuItem>
                        <MenuItem value="Beauty">Beauty</MenuItem>
                        <MenuItem value="Home">Home</MenuItem>
                        <MenuItem value="Books">Books</MenuItem>
                        <MenuItem value="Accessories">Accessories</MenuItem>
                    </TextField>

                    <TextField
                        label="Original Price"
                        name="price"
                        type="number"
                        value={product.price}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                    />

                    <TextField
                        label="Discounted Price"
                        name="discountedPrice"
                        type="number"
                        value={product.discountedPrice}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                    />

                    <TextField
                        label="Offer Percentage"
                        name="offerPercentage"
                        type="number"
                        value={product.offerPercentage}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />

                    <TextField
                        label="Ratings"
                        name="ratings"
                        type="number"
                        value={product.ratings}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />

                    <TextField
                        label="Number of Rating Users"
                        name="ratingUsers"
                        type="number"
                        value={product.ratingUsers}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />

                    <TextField
                        label="Stock"
                        name="stock"
                        type="number"
                        value={product.stock}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />

                    <TextField
                        label="Product Image URL"
                        name="image"
                        value={product.image}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                    />

                    <TextField
                        label="Description"
                        name="description"
                        value={product.description}
                        onChange={handleChange}
                        fullWidth
                        multiline
                        rows={4}
                        margin="normal"
                    />

                    {message && (
                        <Typography color="primary" sx={{ mt: 2 }}>
                            {message}
                        </Typography>
                    )}

                    <div className="form-buttons">

                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                        >
                            {editProduct ? "Update Product" : "Add Product"}
                        </Button>

                        <Button
                            variant="outlined"
                            color="secondary"
                            onClick={() => navigate("/admin")}
                        >
                            Cancel
                        </Button>

                    </div>

                </form>

            </Paper>

        </div>

    );

};

export default AddProduct;
