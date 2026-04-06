import React from 'react'
import { Link } from 'react-router-dom'

function Success() {
  return (
    <>
    <div>
        <h1>Payment Sucessfull</h1>
        <p>Your order is placed .</p>

       <Link to="/"> Go to Home Page</Link>
    </div>

    </>
  )
}

export default Success
