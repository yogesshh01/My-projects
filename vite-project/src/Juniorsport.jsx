import React from 'react'
import "./Sustainable.css"
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from 'react-router-dom';
import shoesimg4 from "./assets/shoesimg4.jpg";
import { HeartPlus } from 'lucide-react';
import { useState } from 'react';

import { useContext } from "react";
import { CartContext } from './CartProvider';

const Juniorsport = () => {
    const [open, setOpen] = useState(false);
    const { addToCart } = useContext(CartContext);

    const handleAddToCart =(product)=>{
        addToCart(product);
     }

    return (
        <>
        <Navbar/>

            <div className="sustainfstpart1">
                <div>
                    Home / All Products / <strong>JUNIOR SPORT</strong>
                </div>
                <div className="prevnextbtn">
                    ‹ Prev | Next ›
                </div>
            </div>



            <div className="product-details">

                <div className="col-lg-8 product-slidephoto">
                    <img src={shoesimg4} alt="" />
                </div>
                <div className="col-lg-4 product-customdetails">
                    <h3>JUNIOR SPORT</h3>

                    <div className="productrating">
                        ★ ★ ★ ★ ☆
                        <span> 4.7 | 10 reviews</span>
                    </div>

                    <p className="sku">SKU: 9</p>

                    <h3>price : $77</h3>

                    <div className="addtocartandfavbtn"
                    onClick={() =>
                                  handleAddToCart({
                                    id: 66,
                                    name: "JUNIOR SPORT",
                                    price: 77,
                                    image: shoesimg4
                                  })
                                }>
                        <button>ADD TO CART</button>
                        <div className="sustainfavicon">
                         <Link to="/Addtofav"><button><HeartPlus /></button></Link>
                        </div>
                    </div>
                    <div className="sustainbuynow">
                        <button>BUY NOW</button>
                    </div>
                </div>
            </div>

            {/* ----------------------------------------------------------------------------------------------------------------------------------*/}

            <div className="imformationcontainer11">

                <div className="accordion-item">
                    <input type="checkbox" id="item1" />
                    <label htmlFor="item1" className="accordion-label">
                        PRODUCT INFO
                        <span className="icon"></span>
                    </label>
                    <div className="content">
                        <p>
                            • I'm a product detail. I'm a great place to add more information
                            about your product such as sizing, material, care and cleaning
                            instructions. This is also a great space to write what makes this
                            product special and how your customers can benefit from this item.
                        </p>
                    </div>
                </div>

                <div className="accordion-item">
                    <input type="checkbox" id="item2" />
                    <label htmlFor="item2" className="accordion-label">
                        RETURN & REFUND POLICY
                        <span className="icon"></span>
                    </label>
                    <div className="content">
                        <p>
                            • I’m a Return and Refund policy. I’m a great place to let your customers
                            know what to do in case they are dissatisfied with their purchase. Having
                            a straightforward refund or exchange policy is a great way to build trust
                            and reassure your customers that they can buy with confidence.
                        </p>
                    </div>
                </div>

                <div className="accordion-item">
                    <input type="checkbox" id="item3" />
                    <label htmlFor="item3" className="accordion-label">
                        SHIPPING INFO
                        <span className="icon"></span>
                    </label>
                    <div className="content">
                        <p>
                            • I'm a shipping policy. I'm a great place to add more information about your
                            shipping methods, packaging and cost. Providing straightforward information
                            about your shipping policy is a great way to build trust and reassure your
                            customers that they can buy from you with confidence.
                        </p>
                    </div>
                </div>

            </div>


            {/* ---------------------------------------------------------------------------------------------------------------------------------- */}



            <div className="reviews-section">


                <div className="reviews-left">
                    <h2>Reviews</h2>

                    <div className="rating-summary">
                        <div className="stars">
                            ★ ★ ★ ★ ★
                        </div>
                        <span className="rating-number">4.7</span>
                    </div>

                    <p className="based-text">Based on 10 reviews</p>

                    <button className="review-btn">Leave a Review</button>
                </div>


                <div className="reviews-right">

                    <div className="rating-row">
                        <span>5 stars</span>
                        <div className="bar">
                            <div className="fill" ></div>
                        </div>
                        <span>7</span>
                    </div>

                    <div className="rating-row">
                        <span>4 stars</span>
                        <div className="bar">
                            <div className="fill"></div>
                        </div>
                        <span>3</span>
                    </div>

                    <div className="rating-row">
                        <span>3 stars</span>
                        <div className="bar"></div>
                        <span>0</span>
                    </div>

                    <div className="rating-row">
                        <span>2 stars</span>
                        <div className="bar"></div>
                        <span>0</span>
                    </div>

                    <div className="rating-row">
                        <span>1 star</span>
                        <div className="bar"></div>
                        <span>0</span>
                    </div>

                </div>
            </div>


            {/* -----------------------------------------------------user reviews----------------------------------------------------------------------- */}

            <div className="reviews-wrapper">

                {/* HEADER */}
                <div className="reviews-top">
                    <h3>10 reviews</h3>

                    <div className="top-controls">
                        <div className="filter-box">
                            <button onClick={() => setOpen(!open)}>
                                Filter by rating: All stars ▾
                            </button>

                            {open && (
                                <div className="filter-dropdown">
                                    <p>All stars</p>
                                    <p>5 stars</p>
                                    <p>4 stars</p>
                                    <p>3 stars</p>
                                    <p>2 stars</p>
                                    <p>1 star</p>
                                </div>
                            )}
                        </div>

                        <div className="sort-text">
                            Sort by: Most Relevant ▾
                        </div>
                    </div>
                </div>

                {/* GRID */}
                <div className="reviews-grid">

                    {/* LEFT SIDE */}
                    <div className="left-column">

                        <div className="review-card">
                            <div className="card-header">
                                <span>Ava Howard • Apr 25, 2022</span>
                                <span>⋮</span>
                            </div>

                            <div className="stars">★★★★☆ ✓ Verified</div>

                            <h4>Highly recommend</h4>

                            <p>
                                The online shopping experience was very easy and smooth.
                                Though there is a lot of relevant information on their site
                                I still wanted to double-check some product specs.
                                Overall, I am quite satisfied with their quality.
                            </p>

                            <div className="helpful">
                                Was this helpful? 👍 Yes (1)
                            </div>

                            <div className="owner-reply">
                                <strong>Store Owner • Apr 26, 2022</strong>
                                <p>Thank you so much!</p>
                            </div>
                        </div>


                        <div className="review-card2">
                            <div className="card-header">
                                <span>Sunny Singhdu • Apr 22, 2022</span>
                                <span>⋮</span>
                            </div>

                            <div className="stars">★★★★★</div>

                            <h4>Lovely decoration</h4>

                            <p>
                                I use this as decoration in my living room and everyone loves it.
                                Adds a little bit of fun as decoration and still looks smart.
                            </p>

                            <div className="helpful">
                                Was this helpful? 👍 Yes  💬 Reply
                            </div>
                        </div>

                    </div>


                    {/* RIGHT SIDE */}
                    <div className="right-column">

                        <div className="review-card">
                            <div className="card-header">
                                <span>Dan Terez • Apr 22, 2022</span>
                                <span>⋮</span>
                            </div>

                            <div className="stars">★★★★★ ✓ Verified</div>

                            <h4>Amazing product</h4>

                            <p>
                                This product is amazing. I bought it twice already.
                                Highly recommend this to everyone!
                            </p>

                            <div className="helpful">
                                Was this helpful? 👍 Yes
                            </div>

                            <div className="reply-box">
                                <textarea placeholder="Write your reply here. Your reply will only go live if the review is published."></textarea>

                                <div className="reply-buttons">
                                    <button className="cancel-btn">Cancel</button>
                                    <button className="publish-btn">Publish</button>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
            <Footer/>
        </>
    )
}

export default Juniorsport;
