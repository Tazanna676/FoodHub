import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart({ cart, setCart }) {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [ordered, setOrdered] = useState(false);

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const itemTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const deliveryFee = 43;
  const platformFee = 5;
  const gst = Math.round(itemTotal * 0.05);
  const total = itemTotal + deliveryFee + platformFee + gst;

  /* ── Order Success ── */
  if (ordered) {
    return (
      <div className="page-wrapper cart-success">
        <div className="cart-success-icon">🎉</div>
        <h2 className="cart-success-title">Order Placed!</h2>
        <p className="cart-success-sub">
          Your food is being prepared and will arrive in 30–40 minutes.
        </p>
        <button
          className="btn-primary"
          onClick={() => {
            setOrdered(false);
            setCart([]);
            navigate("/");
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  /* ── Empty Cart ── */
  if (cart.length === 0) {
    return (
      <div className="page-wrapper cart-success">
        <div className="cart-success-icon">🛒</div>
        <h2 className="cart-success-title">Your cart is empty</h2>
        <p className="cart-success-sub">
          Add items from a restaurant to get started.
        </p>
        <button className="btn-primary" onClick={() => navigate("/")}>
          Browse Restaurants
        </button>
      </div>
    );
  }

  /* ── Cart Content ── */
  return (
    <div className="cart-bg">
      <div className="cart-layout">
        {/* ── Left Column ── */}
        <div className="cart-left">
          {/* Account */}
          <div className="cart-card">
            <div className="cart-account-row">
              <div className="cart-account-info">
                <h2 className="cart-card-title">Account</h2>
                {loggedIn ? (
                  <div>
                    <p className="cart-logged-in">✓ Logged in as {email}</p>
                    <button
                      className="cart-logout-btn"
                      onClick={() => setLoggedIn(false)}
                    >
                      Log out
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="cart-card-sub">
                      To place your order now, log in to your existing account or sign up
                    </p>
                    {showLoginForm ? (
                      <div className="login-form">
                        <input
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email address"
                          className="login-input"
                        />
                        <div className="login-form-btns">
                          <button
                            className="btn-primary"
                            onClick={() => {
                              if (email) {
                                setLoggedIn(true);
                                setShowLoginForm(false);
                              }
                            }}
                          >
                            LOG IN
                          </button>
                          <button
                            className="btn-outline"
                            onClick={() => setShowLoginForm(false)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="auth-btns">
                        <button
                          className="auth-btn auth-btn-outline"
                          onClick={() => setShowLoginForm(true)}
                        >
                          <span className="auth-btn-label">Have an Account</span>
                          <span className="auth-btn-action">LOG IN</span>
                        </button>
                        <button
                          className="auth-btn auth-btn-fill"
                          onClick={() => setShowLoginForm(true)}
                        >
                          <span className="auth-btn-label">New To Food Web?</span>
                          <span className="auth-btn-action">SIGN UP</span>
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
              <img
                src="https://cdn-icons-png.flaticon.com/512/3652/3652191.png"
                alt="food"
                className="cart-account-img"
              />
            </div>
          </div>

          {/* Delivery Address */}
          <div className={`cart-card ${!loggedIn ? "cart-card-disabled" : ""}`}>
            <h2
              className="cart-card-title"
              style={{ color: !loggedIn ? "#93959f" : "#1c1c1c" }}
            >
              Delivery Address
            </h2>
            {loggedIn && (
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full delivery address"
                className="login-input"
                style={{ marginTop: 12 }}
              />
            )}
          </div>

          {/* Payment */}
          <div className={`cart-card ${!loggedIn ? "cart-card-disabled" : ""}`}>
            <h2 className="cart-card-title">Payment</h2>
            <p className="cart-card-sub">
              {loggedIn
                ? "Click Pay Now to place your order"
                : "To place your order now, log in to your existing account or sign up"}
            </p>
            <button
              className="pay-btn"
              disabled={!loggedIn || !address}
              style={{
                background:
                  loggedIn && address ? "#60b246" : "#d4d5d9",
                cursor: loggedIn && address ? "pointer" : "not-allowed",
              }}
              onClick={() => {
                if (loggedIn && address) setOrdered(true);
              }}
            >
              Pay Now{loggedIn && address ? ` • ₹${total}` : ""}
            </button>
          </div>
        </div>

        {/* ── Right Column ── */}
        <div className="cart-right">
          {/* Items */}
          <div className="cart-card">
            <h3 className="cart-items-title">Items in Cart</h3>

            {cart.map((item, i) => (
              <div
                key={item.id}
                className="cart-item-row"
                style={{
                  borderBottom:
                    i < cart.length - 1 ? "1px solid #f0f0f0" : "none",
                }}
              >
                <span className="cart-item-name">{item.name}</span>
                <div className="cart-item-controls">
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(item.id, -1)}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.qty}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(item.id, 1)}
                  >
                    +
                  </button>
                  <span className="cart-item-price">
                    ₹ {item.price * item.qty}
                  </span>
                </div>
              </div>
            ))}

            {/* Bill */}
            <div className="bill-section">
              <p className="bill-title">Bill details</p>
              {[
                ["Item Total", `₹ ${itemTotal}`],
                ["Delivery Fee | 3.0 kms", `₹ ${deliveryFee}`],
                ["Platform fee", `₹ ${platformFee}`],
                ["GST & Restaurant Charges", `₹ ${gst}`],
              ].map(([label, value]) => (
                <div key={label} className="bill-row">
                  <span className="bill-label">{label}</span>
                  <span className="bill-value">{value}</span>
                </div>
              ))}
              <div className="bill-total-row">
                <span className="bill-total-label">TO PAY</span>
                <span className="bill-total-value">₹ {total}</span>
              </div>
            </div>
          </div>

          {/* Notice */}
          <div className="cart-card cart-notice">
            <p className="cart-notice-title">
              Review your order and address details to avoid cancellations
            </p>
            <p className="cart-notice-body">
              <span className="cart-notice-note">Note: </span>
              If you cancel within 60 seconds of placing your order, a 100%
              refund will be issued. No refund for cancellations made after 60
              seconds.
            </p>
            <p className="cart-notice-footer">
              Avoid cancellation as it leads to food wastage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
