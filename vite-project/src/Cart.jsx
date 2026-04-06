import React, { useContext, useState } from "react";
import { CartContext } from "./CartProvider";
import "./Cart.css"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Cart() {

    const { cartItems, removeFromCart , updateQuantity} = useContext(CartContext);

    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity , 0);

    const navigate = useNavigate();

    const handleBuyNow = () =>{
        const token = localStorage.getItem("token");

  if(!token){
    navigate("/Signin");  
  }
  else{
    navigate("/buypage");  
  }
    }

    return (

        <>

            <div className="cart-page">

                <h2 className="cart-title">Your Cart</h2>

                {cartItems.length === 0 ? (
                    <p className="empty-cart">Cart is empty</p>
                ) : (
                    <div className="cart-container">

                        {/* LEFT SIDE - ITEMS */}
                        <div className="cart-items">
                            {cartItems.map((item) => (
                                <div className="cart-card" key={item.id}>

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="cart-img"
                                    />

                                    <div className="cart-details">
                                        <h4>{item.name}</h4>
                                        <p className="price">${item.price}</p>

                                        <div className="d-flex">
                                            <h3 className="m-0 border p-0 px-2 py-1 rounded cartincrementdecrement" onClick={()=> updateQuantity (item.id , item.quantity - 1) }>-</h3>
                                            <h3 className="m-0 p-0 px-2 py-1 rounded">{item.quantity}</h3>
                                            <h3 className="m-0 border p-0 px-2 py-1 rounded cartincrementdecrement" onClick={()=> updateQuantity (item.id , item.quantity + 1) }>+</h3>
                                        </div>

                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        Remove
                                    </button>

                                </div>
                            ))}
                        </div>

                        {/* RIGHT SIDE - SUMMARY */}
                        <div className="cart-summary">
                            <h3>Order Summary</h3>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>

                            <div className="summary-row total">
                                <span>Total</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>

                        <Link to="/Checkout">  <button className="checkout-btn" onClick={handleBuyNow}>Checkout</button></Link>
                        </div>

                    </div>
                )}

            </div>
        </>
    );
}

export default Cart;
