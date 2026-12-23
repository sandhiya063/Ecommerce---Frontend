import React, { useState, useEffect } from "react";
import "./Header.css";
import {
    FiSearch,
    FiShoppingBag,
    FiHeart,
    FiUser,
    FiPlus,
    FiX
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
    const [showMenu, setShowMenu] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [cartCount, setCartCount] = useState(0);
    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem("user") || "null")
    );

    const navigate = useNavigate();

    useEffect(() => {
        const updateCartCount = () => {
            const cart = JSON.parse(localStorage.getItem("cart") || "[]");
            setCartCount(cart.reduce((sum, item) => sum + Number(item.quantity || 1), 0));
        };

        const updateAuth = () => {
            setUser(JSON.parse(localStorage.getItem("user") || "null"));
        };

        updateCartCount();
        window.addEventListener("cartUpdated", updateCartCount);
        window.addEventListener("authChanged", updateAuth);

        return () => {
            window.removeEventListener("cartUpdated", updateCartCount);
            window.removeEventListener("authChanged", updateAuth);
        };
    }, []);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchText(value);
        navigate(`/shop?search=${encodeURIComponent(value)}`);
    };

    const toggleSearch = () => {
        if (showSearch) {
            setSearchText("");
        }
        setShowSearch(!showSearch);
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        window.dispatchEvent(new Event("authChanged"));
        setShowMenu(false);
        navigate("/login", { replace: true });
    };

    return (
        <>
            <div className="scroll-container">
                <span>Free shipping • Easy Exchange Available • Flat ₹200 OFF on first order</span>
            </div>

            <header className="header-container">
                <Link to={user?.role === "admin" ? "/admin" : "/"} className="header-logo">
                    <img
                        src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
                        alt="ShoppingZone"
                    />
                </Link>

                <nav className="menu">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/category">Category</Link>
                </nav>

                <div className="icons">
                    {showSearch && (
                        <input
                            type="text"
                            className="header-search-input"
                            placeholder="Search products..."
                            value={searchText}
                            onChange={handleSearchChange}
                            autoFocus
                        />
                    )}

                    <button className="icon-btn" onClick={toggleSearch} aria-label="Search">
                        {showSearch ? <FiX /> : <FiSearch />}
                    </button>

                    <div className="profile-dropdown">
                        <button
                            className="icon-btn"
                            onClick={() => setShowMenu(!showMenu)}
                            aria-label="Account"
                        >
                            <FiUser />
                        </button>

                        {showMenu && (
                            <div className="dropdown-menu">
                                <p className="dropdown-user-name">{user?.name || "Account"}</p>

                                {user?.role === "admin" ? (
                                    <>
                                        <p onClick={() => { setShowMenu(false); navigate("/admin"); }}>
                                            Dashboard
                                        </p>
                                        <p onClick={() => { setShowMenu(false); navigate("/admin/orders"); }}>
                                            Manage Orders
                                        </p>
                                    </>
                                ) : (
                                    <p onClick={() => { setShowMenu(false); navigate("/order-tracking"); }}>
                                        My Orders
                                    </p>
                                )}

                                <p className="dropdown-logout" onClick={handleLogout}>
                                    Logout
                                </p>
                            </div>
                        )}
                    </div>

                    {user?.role !== "admin" ? (
                        <>
                            <button
                                className="icon-btn"
                                onClick={() => navigate("/wishlist")}
                                aria-label="Wishlist"
                            >
                                <FiHeart />
                            </button>

                            <button
                                className="icon-btn cart-icon-btn"
                                onClick={() => navigate("/cart")}
                                aria-label="Cart"
                            >
                                <FiShoppingBag />
                                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                            </button>
                        </>
                    ) : (
                        <Link to="/add-product" className="icon-btn" aria-label="Add Product">
                            <FiPlus />
                        </Link>
                    )}
                </div>
            </header>
        </>
    );
};

export default Header;
