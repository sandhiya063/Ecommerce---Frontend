
import React, { useEffect, useState } from "react";
import axios from "axios";

const OrderTracking = () => {

    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        axios.get("http://localhost:5000/my-orders", {
            headers: {
                Authorization:
                    `Bearer ${localStorage.getItem("token")}`
            }
        })
        .then((res) => {
            setData(res.data);
        })
        .catch((err) => {
            console.log(err);
        });

    }, []);

    const filteredValue = data.filter((i) =>
        !search ||
        i.OrderId?.toString().includes(search)
    );

    return (

        <div style={{ padding: "30px" }}>

            <h1>My Orders</h1>

            <input
                type="text"
                placeholder="Search by Order ID"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: "12px",
                    width: "250px"
                }}
            />

            {filteredValue.length === 0 ? (

                <p>No orders found.</p>

            ) : (

                filteredValue.map((i) => (

                    <div
                        key={i._id}
                        style={{
                            border: "1px solid #ddd",
                            padding: "20px",
                            marginTop: "20px",
                            borderRadius: "10px"
                        }}
                    >

                        <h3>Order ID: {i.OrderId}</h3>

                        <p>
                            Product: {i.ProductName}
                        </p>

                        <p>
                            Price: ₹{i.OrderPrice}
                        </p>

                        <p>
                            Customer: {i.customerName}
                        </p>

                        <p>
                            Payment: {i.payment}
                        </p>

                        <h3 style={{ color: "green" }}>
                            Status: {i.Status}
                        </h3>

                    </div>

                ))

            )}

        </div>
    );
};

export default OrderTracking;
