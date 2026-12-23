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
        axios
            .get("https://ecommerce-backend-q66w.vercel.app/

  addProduct")
            .then((res) => setProducts(res.data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const selectedCategory = params.get("category");
        const query = params.get("search");

        if (selectedCategory) setCategory(selectedCategory);
        if (query !== null) setSearch(query);
    }, [location.search]);

    const categories = [
        "All",
        ...new Set(products.map((item) => item.category).filter(Boolean))
    ];

    const filteredProducts = products
        .filter((item) => {
            const searchMatch = item.name?.toLowerCase().includes(search.toLowerCase());
            const categoryMatch = category === "All" || item.category === category;
            const priceMatch =
                maxPrice === "" ||
                Number(item.discountedPrice || item.price) <= Number(maxPrice);
            return searchMatch && categoryMatch && priceMatch;
        })
        .sort((a, b) => {
            if (sort === "low-high") {
                return Number(a.discountedPrice || a.price) - Number(b.discountedPrice || b.price);
            }
            if (sort === "high-low") {
                return Number(b.discountedPrice || b.price) - Number(a.discountedPrice || a.price);
            }
            return 0;
        });

    const addToCart = (product) => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const existingProduct = cart.find((item) => item._id === product._id);

        if (existingProduct) {
            existingProduct.quantity = Number(existingProduct.quantity || 1) + 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        window.dispatchEvent(new Event("cartUpdated"));
        alert("Product added to cart!");
    };

    const viewProduct = (product) => {
        navigate("/product-details", { state: { product } });
    };

    return (
        <div className="shop-page">
            <div className="shop-banner">
                <Typography variant="h3" fontWeight={700}>
                    Explore Our Products
                </Typography>
                <Typography color="text.secondary">
                    Find your favourite products at the best prices.
                </Typography>
            </div>

            <div className="shop-layout">
                <div className="filter-sidebar">
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                        Filters
                    </Typography>

                    <TextField
                        label="Search Product"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        fullWidth
                        size="small"
                        margin="normal"
                    />

                    <TextField
                        select
                        label="Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        fullWidth
                        size="small"
                        margin="normal"
                    >
                        {categories.map((item) => (
                            <MenuItem key={item} value={item}>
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
                        size="small"
                        margin="normal"
                    />

                    <TextField
                        select
                        label="Sort By Price"
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        fullWidth
                        size="small"
                        margin="normal"
                    >
                        <MenuItem value="">Default</MenuItem>
                        <MenuItem value="low-high">Low to High</MenuItem>
                        <MenuItem value="high-low">High to Low</MenuItem>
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
                    <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
                        Products ({filteredProducts.length})
                    </Typography>

                    <div className="shop-grid">
                        {filteredProducts.map((item) => (
                            <Card className="shop-card" key={item._id}>
                                <div className="product-image-box">
                                    {Number(item.offerPercentage) > 0 && (
                                        <span className="discount-chip">
                                            {item.offerPercentage}% OFF
                                        </span>
                                    )}
                                    <CardMedia
                                        component="img"
                                        image={item.image}
                                        alt={item.name}
                                    />
                                </div>

                                <CardContent className="shop-card-details">
                                    <Typography variant="h6" fontWeight={700}>
                                        {item.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {item.category}
                                    </Typography>
                                    <Typography variant="body2" sx={{ my: 0.5 }}>
                                        ⭐ {item.ratings || 0}
                                    </Typography>
                                    <Typography variant="h6" color="primary" fontWeight={700}>
                                        ₹{item.discountedPrice || item.price}
                                        {item.discountedPrice && item.price && (
                                            <span
                                                style={{
                                                    textDecoration: "line-through",
                                                    color: "#9ca3af",
                                                    fontSize: 14,
                                                    marginLeft: 8,
                                                    fontWeight: 400
                                                }}
                                            >
                                                ₹{item.price}
                                            </span>
                                        )}
                                    </Typography>

                                    <Button
                                        variant="contained"
                                        fullWidth
                                        sx={{ mt: 1.5, bgcolor: "#111827" }}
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
                        <Typography sx={{ mt: 3 }} color="text.secondary">
                            No products found.
                        </Typography>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
