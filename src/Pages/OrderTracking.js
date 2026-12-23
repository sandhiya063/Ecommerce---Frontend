import React, { useEffect, useState } from "react";
import axios from "axios";
import "./OrderTracking.css";

const OrderTracking = () => {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get("https://ecommerce-backend-q66w.vercel.app/

  my-orders", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            .then((res) => setData(res.data))
            .catch((err) => {
                console.error(err);
                setError("Unable to load your orders.");
            });
    }, []);

    const filteredValue = data.filter(
        (i) => !search || i.OrderId?.toString().includes(search.trim())
    );

    return (
        <div className="tracking-page">
            <div className="tracking-heading">
                <h1>My Orders</h1>
                <p>Track all your ShoppingZone orders in one place</p>
            </div>

            <div className="tracking-search">
                <input
                    type="text"
                    placeholder="Search by Order ID"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {error && <p className="tracking-message">{error}</p>}

            {filteredValue.length === 0 ? (
                <p style={{ textAlign: "center", color: "#666" }}>No orders found.</p>
            ) : (
                filteredValue.map((i) => (
                    <div className="order-result" key={i._id}>
                        <div className="order-details">
                            <h3>Order ID: {i.OrderId}</h3>
                            <p><strong>Product:</strong> {i.ProductName}</p>
                            <p><strong>Price:</strong> ₹{i.OrderPrice}</p>
                            <p><strong>Customer:</strong> {i.customerName}</p>
                            <p><strong>Payment:</strong> {i.payment}</p>
                            <h3 style={{ color: "#198754", marginTop: 10 }}>
                                Status: {i.Status}
                            </h3>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default OrderTracking;
