"use client";
import React from "react";

const RazorpayButton = ({ amount, description, label, type }) => {
  const handlePayment = async () => {
    const res = await fetch("/api/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, type }),
    });

    const data = await res.json();
    if (!data.order) {
      alert("Failed to create order");
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: data.order.amount,
      currency: "INR",
      name: "LearnMade",
      description,
      order_id: data.order.id,
      handler: function (response) {
        window.location.href = "/success";
      },
      prefill: {
        name: "LearnMade User",
        email: "user@example.com",
      },
      theme: { color: "#1E40AF" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <button
      onClick={handlePayment}
      className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
    >
      {label}
    </button>
  );
};

export default RazorpayButton;
