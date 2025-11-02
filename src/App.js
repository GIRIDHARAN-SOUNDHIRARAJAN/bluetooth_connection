import React from "react";

function App() {
  const items = [
    { name: "Fried Rice", price: 120 },
    { name: "Paneer Butter Masala", price: 150 },
    { name: "Tandoori Roti", price: 30 },
  ];

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const gst = subtotal * 0.05;
  const grandTotal = subtotal + gst;

  return (
    <div
      style={{
        width: "300px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ccc",
        fontFamily: "monospace",
        lineHeight: "1.6",
      }}
    >
      {/* Title */}
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
        🍽️ Hotel Foodie Palace
      </h2>
      <hr />

      {/* Items List */}
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "4px",
          }}
        >
          <span>{item.name}</span>
          <span>₹{item.price}</span>
        </div>
      ))}

      <hr style={{ borderStyle: "dashed" }} />

      {/* Subtotal and GST */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>Subtotal</span>
        <span>₹{subtotal.toFixed(2)}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>GST (5%)</span>
        <span>₹{gst.toFixed(2)}</span>
      </div>

      <hr />

      {/* Grand Total */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        <span>Grand Total</span>
        <span>₹{grandTotal.toFixed(2)}</span>
      </div>

      <hr style={{ borderStyle: "solid" }} />

      {/* Footer */}
      <p style={{ textAlign: "center", marginTop: "20px" }}>
        Thank you! Visit Again 🙏
      </p>

      {/* Print Button */}
      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => window.print()}
          style={{
            marginTop: "10px",
            padding: "8px 16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Print Bill
        </button>
      </div>
    </div>
  );
}

export default App;
