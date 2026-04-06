import React from 'react'
import "./About.css"
import Navbar from './Navbar'
import Footer from './Footer'
import ADD1 from "./assets/ADD1.jpg"
import Add2 from "./assets/Add2.jpg"
import Add5 from "./assets/Add5.jpg"

import Add3 from "./assets/Add3.jpg"
import Add4 from "./assets/Add4.jpg"
import Add6 from "./assets/Add6.jpg"
import Add7 from "./assets/Add7.avif"
import Add8 from "./assets/Add8.jpg"




const About = () => {
    return (
        <>
        <Navbar/>
            <div className="hero">

                <div className="bgimgcontainer">
                    <img src={Add7} />
                </div>
                <h1 className="main-heading">About Us</h1>
                <div className="content-box">

                    <h4>EMPOWER YOUR ELEGANCE</h4>
                    <p>
                        I'm a paragraph. Click here to add your own text and edit me.
                        It’s easy. Just click “Edit Text” or double click me to add your own
                        content and make changes to the font. I'm a great place for you
                        to tell a story and let your users know a little more about you.
                    </p>
                </div>
            </div>

            <div className="middleaboutpart">
                <h2>WHAT WE STAND FOR</h2>

                <div className="middleimages">

                    <div className="col-lg-4 middleimg1">
                        <img src={Add3} />
                        <div className="middlecontent-box">

                            <h5>+ SUSTAINABILITY</h5>
                            <p>
                                I'm a paragraph. Click here to add your own text and edit me.
                                 I’m a great place for you to tell a story and let your users 
                                 know a little more about you.
                            </p>
                        </div>
                    </div>

                    <div className="col-lg-4 middleimg1">
                        <img src={Add4} />
                         <div className="middlecontent-box">

                            <h5>+ QUALITY</h5>
                            <p>
                               I'm a paragraph. Click here to add your own text and edit me.
                                I’m a great place for you to tell a story and let your users 
                                know a little more about you.
                            </p>
                        </div>
                    </div>

                    <div className="col-lg-4 middleimg1">
                        <img src={Add5} />
                         <div className="middlecontent-box">

                            <h5>+ INNOVATION</h5>
                            <p>
                               I'm a paragraph. Click here to add your own text and edit me. 
                               I’m a great place for you to tell a story and let your users
                                know a little more about you.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer/>
        </>
    )
}

export default About;
