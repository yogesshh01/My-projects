import React from "react";
import './Limitededition.css'
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import BS1 from "./assets/BS1.jpg"
import LE1 from "./assets/LE1.jpg"
import PS1 from "./assets/PS1.jpg"


const Limitededition = () => {
    return (
        <>
        <Navbar/>
            <div className="shop-page">

                <div className="sidebar">
                    <h3>Limited edition</h3>
                    <h5>Browse by</h5>
                    <hr />

                    <ul>
                       <Link to="/Allproducts"> <li>All Products</li> </Link>
                       <Link to="/Bestseller"> <li>Best Sellers</li></Link>
                        <Link to="/Limitededition"><li>Limited Edition</li></Link>
                        <Link to="/Performanceseries"><li>Performance Series</li></Link>
                        
                    </ul>

                    <hr />

                </div>


                <div className="products-section">

                    <div className="shop-topbar">
                        <div>3 products</div>
                        <div>Sort by: Recommended</div>
                    </div>

                    <div className="product-grid">

                       <div className="product-card">
                                                <Link to="/Ecorunner"><img src={BS1} /></Link>
                                                   <h4>ECO RUNNER</h4>
                                                   <p>$145.00</p>
                                               </div>

                       <div className="product-card">
                                               <Link to="/Earthsaver"><img src={LE1} /></Link>
                                                  <h4>EARTH SAVER</h4>
                                                  <p>$160.00</p>
                                              </div>

                         <div className="product-card">
                                                  <Link to="/Sustainable"> <img src={PS1} /></Link> 
                                                    <h4>SUSTAINABLE STRIDER</h4>
                                                    <p>$150.00</p>
                                                </div>

                      <div className="product-card">
                                                <Link to="/Greenexplorer">  <img src={BS1} /></Link>
                                                  <h4>GREEN EXPLORER</h4>
                                                  <p>$140.00</p>
                                              </div>                          

                    </div>
                </div>

            </div>


          <Footer/>
        </>
    )
}
export default Limitededition;