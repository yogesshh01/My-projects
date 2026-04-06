import React from 'react'
import "./Signin.css"
import { Link } from 'react-router-dom'
import { useState } from 'react'


const Signin = () => {

  const [data, setdata] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleClick = (e) => {
    setdata({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const responce = await fetch("http://localhost:2001/userdata", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      })

      const datashow = await responce.json();
      console.log(datashow);

      if(datashow.success){
        alert('signup successfull')
      }
      else{
        alert(datashow.message)
      }
      // alert("Signup Successful ✅");

      setdata({})
      e.target.reset();
    }

    catch(error) {
      console.log("error", error);
    }
  }


  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="signinContainer">
          <div className="signinbox">
            <h2>SIGN UP </h2>

            <hr />

            <label>Name</label><br></br>
            <input type="text" placeholder='Enter your name' name='name' onChange={handleClick} /><br></br><br></br>

            <label>Email</label><br></br>
            <input type="email" placeholder='Enter your email' name='email' onChange={handleClick} /><br></br><br></br>

            <label>Password</label><br></br>
            <input type="password" placeholder='Enter password' name='password' onChange={handleClick} /><br></br> <br></br>

            <button type='submit'>Sign Up</button>

            <hr />

            <Link to="/Login"><p>You are already SignUp ?</p></Link>
          </div>
        </div>
      </form>
    </>
  )
}

export default Signin;
