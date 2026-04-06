import { BrowserRouter } from "react-router-dom";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ScrollToTop from "./ScrollToTop";
import CartProvider from "./CartProvider";



ReactDOM.createRoot(document.getElementById("root")).render(
  
  <CartProvider>
    <BrowserRouter>
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </CartProvider>
);
