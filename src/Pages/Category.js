import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Category.css";

const Category = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {
        axios
            .get("https://ecommerce-backend-q66w.vercel.app/

  addProduct")
            .then((res) => {
                const allProducts = res.data;
                setProducts(allProducts);

                const uniqueCategories = [];
                allProducts.forEach((product) => {
                    const categoryName = product.category?.trim();
                    if (
                        categoryName &&
                        !uniqueCategories.some(
                            (item) => item.name.toLowerCase() === categoryName.toLowerCase()
                        )
                    ) {
                        uniqueCategories.push({ name: categoryName, image: product.image });
                    }
                });
                setCategories(uniqueCategories);
            })
            .catch((err) => console.error("Category fetching error:", err));
    }, []);

    const filteredProducts = products.filter(
        (product) =>
            product.category?.trim().toLowerCase() === selectedCategory.trim().toLowerCase()
    );

    return (
        <div className="shop-category-page">
            <div className="category-top-nav">
                <div
                    className={`category-top-item ${selectedCategory === "" ? "active-category" : ""}`}
                    onClick={() => setSelectedCategory("")}
                >
                    All Categories
                </div>

                {categories.map((item, index) => (
                    <div
                        key={index}
                        className={`category-top-item ${selectedCategory === item.name ? "active-category" : ""}`}
                        onClick={() => setSelectedCategory(item.name)}
                    >
                        {item.name}
                    </div>
                ))}
            </div>

            <div className="shop-category-heading">
                <h1>
                    {selectedCategory ? selectedCategory : "Shop by "}
                    {!selectedCategory && <span>Category</span>}
                </h1>
                <div className="shop-category-line" />
            </div>

            {selectedCategory ? (
                <div className="filtered-product-grid">
                    {filteredProducts.map((product, index) => (
                        <div
                            className="filtered-product-card"
                            key={product._id || index}
                            onClick={() =>
                                navigate("/product-details", { state: { product } })
                            }
                        >
                            <div className="filtered-product-image">
                                <img
                                    src={product.image}
                                    alt={product.name || "Product"}
                                    onError={(e) => {
                                        e.target.src = "https://placehold.co/400x300?text=Product";
                                    }}
                                />
                            </div>

                            <div className="filtered-product-info">
                                <h3>{product.name || "Product"}</h3>
                                <p className="product-price">
                                    ₹{product.discountedPrice || product.price}
                                </p>
                                <p className="product-category">{product.category}</p>
                            </div>
                        </div>
                    ))}

                    {filteredProducts.length === 0 && (
                        <p className="no-category">No products available in this category!</p>
                    )}
                </div>
            ) : (
                <div className="shop-category-grid">
                    {categories.map((item, index) => (
                        <div
                            className="shop-category-card"
                            key={index}
                            onClick={() => setSelectedCategory(item.name)}
                        >
                            <div className="shop-category-image">
                                <img src={item.image} alt={item.name} />
                            </div>
                            <div className="shop-category-name">
                                <h3>{item.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Category;
