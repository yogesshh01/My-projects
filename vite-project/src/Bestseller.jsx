import React from "react";
import './Bestseller.css'
import Navbar from "./Navbar";
import Footer from "./Footer";
import shoesimg4 from "./assets/shoesimg4.jpg"
import { Link } from "react-router-dom";
import PS1 from "./assets/PS1.jpg"
import BS2 from "./assets/BS2.jpg"
import BS3 from "./assets/BS3.jpg"

const Bestseller = () => {
    return (
        <>
        <Navbar/>
            <div className="shop-page">

                <div className="sidebar">
                    <h3>Best seller</h3>
                    <h5>Browse by</h5>
                    <hr />

                    <ul>
                       <Link to="/Allproducts"> <li>All Products</li> </Link>
                        <Link to="/Bestseller"><li>Best Sellers</li></Link>
                        <Link to="/Limitededition"><li>Limited Edition</li></Link>
                        <Link to="/Performanceseries"><li>Performance Series</li></Link>
                        
                    </ul>

                    
                    <hr />

                    
                </div>


                <div className="products-section">

                    <div className="shop-topbar">
                
                        <div>Sort by: Recommended</div>
                    </div>

                    <div className="product-grid">

                       <div className="product-card">
                                                 <Link to="/Sustainable"> <img src={PS1} /></Link> 
                                                   <h4>SUSTAINABLE STRIDER</h4>
                                                   <p>$150.00</p>
                                               </div>

                        <div className="product-card">
                                                 <Link to="/Distanceeligt"> <img src={BS2} /></Link> 
                                                   <h4>DISTANCE ELITE</h4>
                                                   <p>$120.00</p>
                                               </div>

                        <div className="product-card">
                                                 <Link to="/Sprintchamp">  <img src={BS3} /></Link>
                                                   <h4>SPRINT CHAMP</h4>
                                                   <p>$90.00</p>
                                               </div>

                        <div className="product-card">
                                                 <Link to="/Juniorsport">   <img src={shoesimg4} /></Link>
                                                    <h4>JUNIOR SPORT</h4>
                                                    <p>$77.00</p>
                                                </div>

                    </div>
                </div>

            </div>
            <Footer/>
        </>
    )
}
export default Bestseller;