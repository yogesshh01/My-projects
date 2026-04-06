import React from "react";
import './Allproducts.css'
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import BS1 from "./assets/BS1.jpg"
import BS2 from "./assets/BS2.jpg"
import BS3 from "./assets/BS3.jpg"
import BS4 from "./assets/BS4.jpg"
import BS5 from "./assets/BS5.jpg"
import LE1 from "./assets/LE1.jpg"
import LE2 from "./assets/LE2.jpg"
import LE3 from "./assets/LE3.jpg"
import PS1 from "./assets/PS1.jpg"
import PS2 from "./assets/PS2.jpg"
import shoesimg4 from "./assets/shoesimg4.jpg";

const Allproducts = () => {
    return (
        <>
        <Navbar/>
            <div className="shop-page">

                <div className="sidebar">
                    <h3>All products</h3>
                    <h5>Browse by</h5>
                    <hr />
                    <br></br>
                    
                    <ul>
                        <Link to="/Allproducts"><li>All Products</li></Link>
                        <Link to="/Bestseller"><li>Best Sellers</li></Link>
                        <Link to="/Limitededition"><li>Limited Edition</li></Link>
                        <Link to="/Performanceseries"><li>Performance Series</li></Link>
                       
                    </ul>
                    <br></br>
                    <hr />

                </div>


                <div className="products-section">

                    <div className="shop-topbar">
            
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

                           <div className="product-card">
                           <Link to="/Youngadvanturer"> <img src={LE3} /></Link>
                            <h4>YOUNG ADVENTURER</h4>
                            <p>$105.00</p>
                        </div>

                        <div className="product-card">
                          <Link to='/Activeyouth'>  <img src={BS4} /></Link>
                            <h4>ACTIVE YOUTH</h4>
                            <p>$99.00</p>
                        </div>

                        <div className="product-card">
                           <Link to="/Classiccomfort"><img src={BS5} /></Link> 
                            <h4>CLASSIC COMFORT</h4>
                            <p>$85.00</p>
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
export default Allproducts;