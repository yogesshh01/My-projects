import React from 'react'
import "./Home.css"
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import shoesanimation from "./assets/shoesanimation.mp4";
import PS1 from "./assets/PS1.jpg"
import BS2 from "./assets/BS2.jpg"
import BS3 from "./assets/BS3.jpg"
import shoesimg4 from "./assets/shoesimg4.jpg";
import shoeshomeimg2 from "./assets/shoeshomeimg2.jpg";
import shoesimg9 from "./assets/shoesimg9.jpg"
import shoesimg8 from "./assets/shoesimg8.jpg"
import shoesimg10 from "./assets/shoesimg10.jpg"

import { useContext } from "react";
import { CartContext } from './CartProvider';


function Home() {
 const { addToCart } = useContext(CartContext);
  const handleAddToCart = (product) => {
    addToCart(product);   
  };


  return (
    <>

      
<Navbar/>
      <div className="bodyContainer">
        <video
          className="bgVideo"
          src={shoesanimation}
          autoPlay
          muted
          loop
          playsInline
        />


        {/* Hero Section */}
        <div className="uperhome">
          <div className="col-lg-12">
            <h1>Step-up Your Stride</h1>
            <div className="uperhomepandbutton">
              <p>Know Your Footwear</p>
              <Link to="/Allproducts"> <button>SHOP NOW</button></Link>
            </div>
          </div>
        </div>
      </div>


      {/* --------------------------------------------------------------------------------------- */}


      <div className="product-section">
  <h3 className="section-title">BEST SELLERS</h3>

  <div className="product-grid">

    {/* Product 1 */}
    <div className="product-card">
      <div className="bestseller">
        <Link to="/Sustainable">
          <img src={PS1} alt="shoes 1" />
        </Link>
        <span>BEST SELLER</span>
      </div>

      <p>
        SUSTAINABLE STRIDER <br /> $150.00
      </p>

      <button
  className="addToCartBtn"
  onClick={() =>
    handleAddToCart({
      id: 1,
      name: "SUSTAINABLE STRIDER",
      price: 150,
      image: PS1
    })
  }
>
  ADD TO CART
</button>
    </div>

    {/* Product 2 */}
    <div className="product-card">
      <div className="bestseller">
        <Link to="/Distanceeligt">
          <img src={BS2} alt="shoes 2" />
        </Link>
        <span>TRENDING</span>
      </div>

      <p>
        DISTANCE ELITE <br /> $120.00
      </p>

      <button
        className="addToCartBtn"
        onClick={() =>
          handleAddToCart({
            id: 2,
            name: "DISTANCE ELITE",
            price: 120,
            image: BS2
          })
        }
      >
        ADD TO CART
      </button>
    </div>

    {/* Product 3 */}
    <div className="product-card">
      <div className="bestseller">
        <Link to="/Sprintchamp">
          <img src={BS3} alt="shoes 3" />
        </Link>
        <span>BEST SELLER</span>
      </div>

      <p>
        SPRINT CHAMP <br /> $90.00
      </p>

      <button
        className="addToCartBtn"
        onClick={() =>
          handleAddToCart({
            id: 3,
            name: "SPRINT CHAMP",
            price: 90.0,
            image: BS3
          })
        }
      >
        ADD TO CART
      </button>
    </div>

    {/* Product 4 */}
    <div className="product-card">
      <div className="bestseller">
        <Link to="/Juniorsport">
          <img src={shoesimg4} alt="shoes 4" />
        </Link>
        <span>SALE</span>
      </div>

      <p>
        JUNIOR SPORT <br /> $77.00
      </p>

      <button
        className="addToCartBtn"
        onClick={() =>
          handleAddToCart({
            id: 4,
            name: "JUNIOR SPORT",
            price: 77,
            image: shoesimg4
          })
        }
      >
        ADD TO CART
      </button>
    </div>

  </div>
</div>



      {/* --------------------------------------------------------------------------------------- */}

      {/* Offer Section */}
      <div className="offonproductsection">
        <img src={shoeshomeimg2} alt="Sports shoes" />

        <div className="offtextonimg">
          <h1>50% Off <br /> Kids Style</h1>
          <p>Exclusive, One time offer</p>
          <Link to="/Allproducts"> <button>SHOP NOW</button></Link>
        </div>

        <div className="imgonimg1">
          <div className="btnonimg">
           <Link to="/Juniorsport"> <img src={shoesimg9} alt="running sports shoes" /> </Link>
            <button className="cartbtnonimg"
             onClick={() =>
              handleAddToCart({
                id: 5,
                name: "JUNIOR SPORT",
                price: 77,
                image: shoesimg9
              })
            }>ADD TO CART</button>
          </div>
        </div>
      </div>


{/* -------------------------------------------------------------------------------------------------------- */}


      <div className="middlepartmain">
  <h2 className="collection-title">Shop By Collection</h2>

  <div className="middlepartlite">

    <div className="limitedaddition">
      <img src={shoesimg4} alt="Performance Series" />
      <Link to="/Performanceseries">
        <button className="middlepartlitebtn">
          PERFORMANCE SERIES
        </button>
      </Link>
    </div>

    <div className="limitedaddition">
      <img src={shoesimg8} alt="Limited Edition" />
      <Link to="/Limitededition">
        <button className="middlepartlitebtn">
          LIMITED EDITION
        </button>
      </Link>
    </div>

    <div className="limitedaddition">
      <img src={shoesimg10} alt="New Collection" />
      <Link to="/Bestseller">
        <button className="middlepartlitebtn">
          BEST SELLER
        </button>
      </Link>
    </div>

  </div>
</div>

      <Footer/>
      
    </>
  )
}

export default Home;


