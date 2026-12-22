
import React, { useState } from "react";
import "./Header.css";

import {
    FiSearch,
    FiShoppingBag,
    FiHeart,
    FiUser,
    FiPlus,
    FiX
} from "react-icons/fi";

import {
    Link,
    useNavigate
} from "react-router-dom";

const Header = () => {

    const [showMenu, setShowMenu] = useState(false);

    const [showSearch, setShowSearch] = useState(false);

    const [searchText, setSearchText] = useState("");

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const toggleSearch = () => {

        setShowSearch(!showSearch);

        if (showSearch) {
            setSearchText("");
        }
    };

    const handleLogout = () => {

        localStorage.removeItem("user");
        localStorage.removeItem("token");

        setShowMenu(false);

        navigate("/login");
    };

    return (

        <>

            <div className="scroll-container">
                <marquee>
                    Free shipping. Easy Exchange Available. 200/-
                </marquee>
            </div>

            <div className="header-container">

                <div>
                    <img
                        src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
                        height="70px"
                        alt="ShoppingZone"
                    />
                </div>

                <div className="menu">

                    <Link to="/">Home</Link>

                    <Link to="/shop">Shop</Link>

                    <Link to="/category">Category</Link>

                </div>

                <div className="icons">

                    {showSearch && (

                        <input
                            type="text"
                            className="header-search-input"
                            placeholder="Search products..."
                            value={searchText}
                            onChange={(e) => {
                                setSearchText(e.target.value);
                                navigate("/shop");
                            }}
                        />

                    )}

                    {showSearch ? (

                        <FiX onClick={toggleSearch} />

                    ) : (

                        <FiSearch onClick={toggleSearch} />

                    )}

                    <div className="profile-dropdown">

                        <FiUser
                            onClick={() => setShowMenu(!showMenu)}
                            style={{ cursor: "pointer" }}
                        />

                        {showMenu && (

                            <div className="dropdown-menu">

                                {!user ? (

                                    <>
                                        <p onClick={() => navigate("/login")}>
                                            User Login
                                        </p>

                                        <p onClick={() => navigate("/register")}>
                                            Register
                                        </p>

                                        <p onClick={() => navigate("/admin-login")}>
                                            Admin Login
                                        </p>
                                    </>

                                ) : (

                                    <>

                                        <p>
                                            {user.name}
                                        </p>

                                        {user.role === "admin" ? (

                                            <>
                                                <p onClick={() => navigate("/admin")}>
                                                    Dashboard
                                                </p>

                                                <p onClick={() => navigate("/admin/orders")}>
                                                    Manage Orders
                                                </p>
                                            </>

                                        ) : (

                                            <p onClick={() => navigate("/order-tracking")}>
                                                My Orders
                                            </p>

                                        )}

                                        <p onClick={handleLogout}>
                                            Logout
                                        </p>

                                    </>

                                )}

                            </div>

                        )}

                    </div>

                    {user?.role !== "admin" && (

                        <>
                            <FiHeart
                                onClick={() => navigate("/wishlist")}
                                style={{ cursor: "pointer" }}
                            />

                            <FiShoppingBag
                                onClick={() => navigate("/cart")}
                                style={{ cursor: "pointer" }}
                            />
                        </>

                    )}

                    {user?.role === "admin" && (

                        <Link
                            to="/add-product"
                            style={{ color: "white" }}
                        >
                            <FiPlus />
                        </Link>

                    )}

                </div>

            </div>

        </>
    );
};

export default Header;
