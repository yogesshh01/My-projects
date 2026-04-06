import React, { createContext, useState } from "react";
import { Link } from "react-router-dom";

import { toast } from "react-toastify";

export const CartContext = createContext();

const CartProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {

     setCartItems(prev => {
    const existing = prev.find(item => item.id === product.id);

     toast.success(
      <div>
          Product added to cart! <n/>
          
          <Link to="/Cart" style={{ color: "black", fontWeight: "bold" }}>
           Go To Cart
          </Link>
        </div>
     );

    if (existing) {
      return prev.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    
    }

    return [...prev, { ...product, quantity: 1 }];
  });
  };


  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
  };

  const updateQuantity = (id, newQuantity) => {

    if (newQuantity < 1) return;

    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  
  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart , updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
