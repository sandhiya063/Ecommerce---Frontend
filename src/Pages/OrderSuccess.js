import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        backgroundColor: "#f4f5f7"
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "48px 36px",
          borderRadius: "20px",
          textAlign: "center",
          maxWidth: "480px",
          width: "100%",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.08)"
        }}
      >
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            backgroundColor: "#dcfce7",
            color: "#16a34a",
            fontSize: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px"
          }}
        >
          ✓
        </div>

        <h1 style={{ color: "#111827", margin: "0 0 10px", fontSize: "28px" }}>
          Order Placed Successfully!
        </h1>

        <p style={{ color: "#6b7280", margin: "0 0 20px", fontSize: "15px" }}>
          Thank you for shopping with ShoppingZone.
        </p>

        {order?.OrderId && (
          <p
            style={{
              background: "#f3f4f6",
              padding: "10px 14px",
              borderRadius: "10px",
              color: "#374151",
              fontSize: "14px",
              marginBottom: "24px"
            }}
          >
            Order ID: <strong>{order.OrderId}</strong>
          </p>
        )}

        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button
            onClick={() => navigate("/order-tracking")}
            style={{
              background: "#f3f4f6",
              color: "#111827",
              padding: "12px 22px",
              border: "none",
              borderRadius: "10px",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Track Orders
          </button>

          <button
            onClick={() => navigate("/shop")}
            style={{
              background: "#111827",
              color: "#ffffff",
              padding: "12px 22px",
              border: "none",
              borderRadius: "10px",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
