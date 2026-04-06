import React from "react";
import './Performanceseries.css'
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import LE2 from "./assets/LE2.jpg"
import BS2 from "./assets/BS2.jpg"
import PS2 from "./assets/PS2.jpg"
import BS3 from "./assets/BS3.jpg"



const Performanceseries = () => {
    return (
        <>
        <Navbar/>
            <div className="shop-page">

                <div className="sidebar">
                    <h3>Performance series</h3>
                    <h5>Browse by</h5>
                    <hr />

                    <ul>
                        <Link to="/Allproducts"><li>All Products</li></Link>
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
                                                 <Link to="/Speedpro">  <img src={LE2} /></Link>
                                                   <h4>SPEED PRO</h4>
                                                   <p>$145.00</p>
                                               </div>

                        <div className="product-card">
                                                  <Link to="/Distanceeligt"> <img src={BS2} /></Link> 
                                                    <h4>DISTANCE ELITE</h4>
                                                    <p>$120.00</p>
                                                </div>

                       <div className="product-card">
                                                 <Link to="/Marathonmaster">  <img src={PS2} /></Link>
                                                   <h4>MARATHONE MASTER</h4>
                                                   <p>$150.00</p>
                                               </div>

                        <div className="product-card">
                                                  <Link to="/Sprintchamp">  <img src={BS3} /></Link>
                                                    <h4>SPRINT CHAMP</h4>
                                                    <p>$90.00</p>
                                                </div>


                    </div>
                </div>

            </div>

            <Footer/>
        </>
    )
}
export default Performanceseries;