import React from "react";
import "./Navbar.css";
import { Menu, Search, HeartPlus, ShoppingCart } from 'lucide-react'
import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Navbar */}
      <div className="navbar">

        <div className="col-lg-4 d-flex" style={{ position: "relative" }}>
           <Menu onClick={() => setOpen(!open)} /> 
          <h2>Runway</h2>

          {open && (
            <div className="dropdown">
              <Link to="/"  onClick={() => setOpen(false)}><p>Home </p></Link>
               <Link to='/Allproducts' onClick={() => setOpen(false)}> <p>Shop</p></Link>
              <Link to="/About" onClick={() => setOpen(false)}><p>About</p></Link>
            </div>
          )}
        </div>

        <div className="col-lg-4 d-flex ">
          <input type="text" placeholder="Search here" />
          <Link to="/Search"> <Search /></Link>
        </div>

        <div className="col-lg-4 d-flex">
         <Link to="/Addtofav"> <HeartPlus /> </Link>
         <Link to="/cart"><ShoppingCart /></Link>
        <Link to="/Signin"><button>SIGN UP</button></Link>
        </div>
      </div>

    </>
  )
}

export default Navbar;