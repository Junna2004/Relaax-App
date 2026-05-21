import { useState } from "react";

// import CouponCard from "../CouponCard/CouponCard";
import CouponCard from "../CouponCard";

import "./index.css";

function OrderSummary() {

  const [selectedCoupon, setSelectedCoupon] =
    useState("WELCOME20");

  const subtotal = 14999;
  const tax = 1079;

  const total = subtotal + tax;

  return (
    <div className="order-summary">

      <h2>Order Summary</h2>

      <div className="plan-card">

        <div>
          <h1>₹4,999</h1>
          <p>/month</p>
        </div>

        <div>
          <h3>Startup</h3>
        </div>

      </div>

      <button className="upgrade-plan-btn">
        Upgrade to Growth Plan
      </button>

      <div className="wallet-card">

        <div>
          <h4>Wallet Balance</h4>
          <p>₹500 available</p>
        </div>

        <button>
          Apply
        </button>

      </div>

      <div className="coupon-section">

        <h4>Apply Coupon</h4>

        <input
          type="text"
          placeholder="Enter coupon code"
          className="coupon-input"
        />

        <CouponCard
          title="WELCOME20"
          description="20% off first month"
          active={selectedCoupon === "WELCOME20"}
        />

        <CouponCard
          title="ANNUAL50"
          description="50% off annual plans"
          active={selectedCoupon === "ANNUAL50"}
        />

      </div>

      <div className="price-section">

        <div className="price-row">
          <p>Subtotal</p>
          <p>₹{subtotal}</p>
        </div>

        <div className="price-row">
          <p>Tax</p>
          <p>₹{tax}</p>
        </div>

        <div className="price-row total-row">
          <h3>Total</h3>
          <h2>₹{total}</h2>
        </div>

      </div>

      <button className="payment-btn">
        Proceed to Payment
      </button>

    </div>
  );
}

export default OrderSummary;