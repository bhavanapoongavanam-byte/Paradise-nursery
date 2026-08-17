import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "./CartSlice";

import "./CartItem.css";

function Navbar() {
  const totalQuantity = useSelector(
    (state) => state.cart.totalQuantity
  );

  return (
    <nav className="navbar">
      <div className="nav-logo">
        🌿 Paradise Nursery
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>

        <Link to="/cart" className="cart-link">
          🛒 Cart
          <span className="cart-count">
            {totalQuantity}
          </span>
        </Link>
      </div>
    </nav>
  );
}

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalQuantity = useSelector(
    (state) => state.cart.totalQuantity
  );

  const totalAmount = useSelector(
    (state) => state.cart.totalAmount
  );

  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  const handleDelete = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    alert("Coming Soon! Checkout functionality will be available soon.");
  };

  return (
    <div className="cart-page">
      <Navbar />

      <div className="cart-container">

        <div className="cart-heading">
          <p>YOUR PLANT COLLECTION</p>
          <h1>Shopping Cart 🛒</h1>

          <h3>
            Total Plants: {totalQuantity}
          </h3>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your Cart is Empty 🌱</h2>

            <p>
              Add some beautiful plants to your
              shopping cart.
            </p>

            <Link
              to="/products"
              className="continue-button"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">

            <div className="cart-products">

              {cartItems.map((item) => (
                <div
                  className="cart-product"
                  key={item.id}
                >
                  {/* Plant Thumbnail */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-product-image"
                  />

                  <div className="cart-product-info">

                    {/* Plant Name */}
                    <h2>{item.name}</h2>

                    {/* Unit Price */}
                    <p>
                      Unit Price:
                      <strong>
                        ₹{item.price}
                      </strong>
                    </p>

                    {/* Quantity Controls */}
                    <div className="quantity-section">

                      <button
                        onClick={() =>
                          handleDecrease(item.id)
                        }
                        className="quantity-button"
                      >
                        −
                      </button>

                      <span className="quantity">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          handleIncrease(item.id)
                        }
                        className="quantity-button"
                      >
                        +
                      </button>

                    </div>

                    {/* Total Cost for Plant */}
                    <p className="plant-total">
                      Total:
                      <strong>
                        ₹{item.totalPrice}
                      </strong>
                    </p>

                  </div>

                  {/* Delete Button */}
                  <button
                    className="delete-button"
                    onClick={() =>
                      handleDelete(item.id)
                    }
                  >
                    🗑 Delete
                  </button>

                </div>
              ))}

            </div>

            {/* Cart Summary */}
            <div className="cart-summary">

              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Total Plants</span>
                <strong>
                  {totalQuantity}
                </strong>
              </div>

              <div className="summary-row">
                <span>Total Amount</span>
                <strong>
                  ₹{totalAmount}
                </strong>
              </div>

              <hr />

              <div className="grand-total">
                <span>Grand Total</span>
                <strong>
                  ₹{totalAmount}
                </strong>
              </div>

              {/* Checkout */}
              <button
                className="checkout-button"
                onClick={handleCheckout}
              >
                Checkout
              </button>

              {/* Continue Shopping */}
              <Link
                to="/products"
                className="continue-button"
              >
                Continue Shopping
              </Link>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartItem;
