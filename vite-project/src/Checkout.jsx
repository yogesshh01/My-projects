import React, { useContext, useState } from 'react'
import CartProvider from './CartProvider'
import { CartContext } from './CartProvider';
import { useNavigate } from 'react-router-dom';


const Checkout = () => {

    const navigate = useNavigate();

    const {cartItems,removeFromCart} = useContext(CartContext);

     const[loading , setLoading] = useState(false);

     const totalamount = cartItems.reduce(
        (sum , item) => sum+item.price * (item.quantity || 1),0
     )


     const handlePayment= async()=>{


        setLoading(true);

        const res = await fetch("http://localhost:2001/fakepayment",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({userid:'12345',products:cartItems,totalamount})
        })

       const data = await res.json();
       console.log(data);
       setLoading(false);

       if(data.success){
        removeFromCart();
        navigate ("/Success");
       }
      
     }


    return (
   <>
   <div>
    <h1> Checkout</h1>
    <h2>Total:${totalamount}</h2>
        <button onClick={handlePayment} disabled={loading}>
            {loading ? "processing...." : "pay now"}
        </button>
   </div>
   </>
  )
}

export default Checkout
