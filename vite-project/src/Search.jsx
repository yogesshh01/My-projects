import React from 'react'
import "./Search.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from 'react-router-dom';
import BS1 from "./assets/BS1.jpg"
import LE1 from "./assets/LE1.jpg"
import BS3 from "./assets/BS3.jpg"
import PS1 from "./assets/PS1.jpg"
import BS5 from "./assets/BS5.jpg"

const Search = () => {
    return (
        <>

        <Navbar/>
            <div className="searchpagemain">
                <div className="searchingaria">
                    <input type="text" placeholder="Search..." />
                    <Link to="/">  <button>Close</button></Link>
                </div>

                <div className="product-searchgridparent">
                    <h2>Trending products</h2>
                    <div className="product-searchgrid">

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
                                                  <Link to="/Sprintchamp">  <img src={BS3} /></Link>
                                                    <h4>SPRINT CHAMP</h4>
                                                    <p>$90.00</p>
                                                </div>

                    </div>
                  <Link to="/Allproducts"><button>Show All Results</button></Link>
                </div>
            </div>
        </>
    )
}

export default Search;
