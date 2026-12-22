
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    TextField,
    Button,
    Card,
    CardContent,
    CardMedia,
    Typography,
    MenuItem
} from "@mui/material";

import { useNavigate, useLocation } from "react-router-dom";
import "./Shop.css";

const Shop = () => {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {

        fetchProducts();

    }, []);

    useEffect(() => {

        const params = new URLSearchParams(location.search);

        const selectedCategory = params.get("category");

        if (selectedCategory) {
            setCategory(selectedCategory);
        }

    }, [location.search]);

    const fetchProducts = async () => {

        try {

            const response = await axios.get(
                "http://localhost:5000/addProduct"
            );

            setProducts(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const categories = [
        "All",
        ...new Set(
            products.map((item) => item.category).filter(Boolean)
        )
    ];

    const filteredProducts = products
        .filter((item) => {

            const searchMatch = item.name
                ?.toLowerCase()
                .includes(search.toLowerCase());

            const categoryMatch =
                category === "All" ||
                item.category === category;

            const priceMatch =
                maxPrice === "" ||
                Number(item.discountedPrice || item.price) <= Number(maxPrice);

            return searchMatch && categoryMatch && priceMatch;

        })
        .sort((a, b) => {

            if (sort === "low-high") {
                return Number(a.discountedPrice || a.price) -
                    Number(b.discountedPrice || b.price);
            }

            if (sort === "high-low") {
                return Number(b.discountedPrice || b.price) -
                    Number(a.discountedPrice || a.price);
            }

            return 0;

        });

    const addToCart = (product) => {

        const cart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        const existingProduct = cart.find(
            (item) => item._id === product._id
        );

        if (existingProduct) {

            existingProduct.quantity =
                Number(existingProduct.quantity || 1) + 1;

        } else {

            cart.push({
                ...product,
                quantity: 1
            });

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        window.dispatchEvent(
            new Event("cartUpdated")
        );

        alert("Product added to cart!");

    };

    const viewProduct = (product) => {

        navigate("/product-details", {
            state: {
                product: product
            }
        });

    };

    return (

        <div className="shop-page">

            <div className="shop-banner">

                <Typography variant="h3">
                    Explore Our Products
                </Typography>

                <Typography>
                    Find your favourite products at the best prices.
                </Typography>

            </div>

            <div className="shop-layout">

                <div className="filter-sidebar">

                    <Typography variant="h5">
                        Filters
                    </Typography>

                    <TextField
                        label="Search Product"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        fullWidth
                        margin="normal"
                    />

                    <TextField
                        select
                        label="Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        fullWidth
                        margin="normal"
                    >

                        {categories.map((item) => (

                            <MenuItem
                                key={item}
                                value={item}
                            >
                                {item}
                            </MenuItem>

                        ))}

                    </TextField>

                    <TextField
                        label="Maximum Price"
                        type="number"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        fullWidth
                        margin="normal"
                    />

                    <TextField
                        select
                        label="Sort By Price"
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        fullWidth
                        margin="normal"
                    >

                        <MenuItem value="">
                            Default
                        </MenuItem>

                        <MenuItem value="low-high">
                            Low to High
                        </MenuItem>

                        <MenuItem value="high-low">
                            High to Low
                        </MenuItem>

                    </TextField>

                    <Button
                        variant="outlined"
                        fullWidth
                        sx={{ mt: 2 }}
                        onClick={() => {
                            setSearch("");
                            setCategory("All");
                            setSort("");
                            setMaxPrice("");
                        }}
                    >
                        Clear Filters
                    </Button>

                </div>

                <div className="shop-products">

                    <Typography variant="h5" sx={{ mb: 3 }}>
                        Products ({filteredProducts.length})
                    </Typography>

                    <div className="shop-product-grid">

                        {filteredProducts.map((item) => (

                            <Card
                                className="shop-product-card"
                                key={item._id}
                            >

                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={item.image}
                                    alt={item.name}
                                    sx={{ objectFit: "contain", p: 1 }}
                                />

                                <CardContent>

                                    <Typography variant="h6">
                                        {item.name}
                                    </Typography>

                                    <Typography color="text.secondary">
                                        {item.category}
                                    </Typography>

                                    <Typography>
                                        ⭐ {item.ratings || 0}
                                    </Typography>

                                    <Typography
                                        variant="h6"
                                        color="primary"
                                    >
                                        ₹{item.discountedPrice || item.price}
                                    </Typography>

                                    {item.discountedPrice && item.price && (
                                        <Typography
                                            sx={{
                                                textDecoration: "line-through",
                                                color: "gray"
                                            }}
                                        >
                                            ₹{item.price}
                                        </Typography>
                                    )}

                                    <Typography>
                                        {item.offerPercentage || 0}% OFF
                                    </Typography>

                                    <Button
                                        variant="contained"
                                        fullWidth
                                        sx={{ mt: 1 }}
                                        onClick={() => viewProduct(item)}
                                    >
                                        View Product
                                    </Button>

                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        sx={{ mt: 1 }}
                                        onClick={() => addToCart(item)}
                                    >
                                        Add to Cart
                                    </Button>

                                </CardContent>

                            </Card>

                        ))}

                    </div>

                    {filteredProducts.length === 0 && (

                        <Typography sx={{ mt: 3 }}>
                            No products found.
                        </Typography>

                    )}

                </div>

            </div>

        </div>

    );

};

export default Shop;
