import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaRupeeSign, FaStar, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [wishlist, setWishlist] = useState(() =>
        JSON.parse(localStorage.getItem("wishlist") || "[]")
    );

    useEffect(() => {
        axios
            .get("https://ecommerce-backend-q66w.vercel.app/

  addProduct")
            .then((res) => setProducts(res.data))
            .catch((err) => {
                console.error(err);
                setError("Could not load products. Please make sure the server is running.");
            });
    }, []);

    const handleWishlist = (e, product) => {
        e.stopPropagation();
        const exists = wishlist.some((item) => item._id === product._id);
        const updatedWishlist = exists
            ? wishlist.filter((item) => item._id !== product._id)
            : [...wishlist, product];

        setWishlist(updatedWishlist);
        localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    };

    const getDiscountPercent = (price, discountedPrice) => {
        const p = Number(price);
        const d = Number(discountedPrice);
        if (!p || !d || d >= p) return 0;
        return Math.round(((p - d) / p) * 100);
    };

    return (
        <div className="home-page">
            <h1 className="title">Trending Products</h1>

            {error && <p className="home-error">{error}</p>}

            <div className="category-container">
                {products.map((i) => {
                    const discount = getDiscountPercent(i.price, i.discountedPrice);
                    const isWished = wishlist.some((item) => item._id === i._id);

                    return (
                        <div className="category-card" key={i._id}>
                            <button
                                className="wishlist-heart"
                                onClick={(e) => handleWishlist(e, i)}
                                aria-label="Toggle wishlist"
                            >
                                <FaHeart color={isWished ? "#ff3b5c" : "#ffffff"} />
                            </button>

                            <img
                                src={i.image}
                                alt={i.name}
                                onError={(e) => {
                                    e.target.src = "https://placehold.co/400x300?text=Product";
                                }}
                            />

                            <div className="card-body">
                                <h3>{i.name}</h3>

                                <div className="product-price">
                                    <span className="discounted-price">
                                        <FaRupeeSign />
                                        {i.discountedPrice || i.price}
                                    </span>

                                    {i.price && i.discountedPrice && Number(i.price) > Number(i.discountedPrice) && (
                                        <span className="original-price">
                                            <FaRupeeSign />
                                            {i.price}
                                        </span>
                                    )}

                                    {discount > 0 && (
                                        <span className="discount-label">{discount}% OFF</span>
                                    )}
                                </div>

                                <p className="rating">
                                    <FaStar style={{ color: "#fbbf24" }} /> {i.ratings || 0}
                                </p>

                                <p className="card-desc">{i.description}</p>

                                <button
                                    className="buy-now-btn"
                                    onClick={() =>
                                        navigate("/product-details", { state: { product: i } })
                                    }
                                >
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Home;
