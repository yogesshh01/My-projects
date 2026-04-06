import React from 'react'
import "./Signin.css"
import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

const Login=()=> {

  const navigate = useNavigate();

  const [clintdata , setclintdata]=useState({
    email:"",
    password:""
  })

const handleChange=(e)=>{
  setclintdata({
    ...clintdata,
    [e.target.name]:e.target.value

})
}


const handleSubmit = async(e)=>{
  e.preventDefault();

  try{
    const responce = await fetch("http://localhost:2001/login",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(clintdata)
    })
    
  const savedata = await responce.json();

  if(responce.ok){
    localStorage.setItem("token", savedata.token);
    alert("Login successfull")
    console.log(savedata)
    navigate("/");
  }else{
    alert(savedata.message)
  }

  }catch(error){
    console.log("error",error)
  }

}

  return (
    <>
    <form onSubmit={handleSubmit}>
    <div className="signinContainer">
        <div className="signinbox">
        <h2> LOGIN </h2>

        <hr />

        <label>Email</label><br></br>
        <input type="email" placeholder='Enter your email' name="email" onChange={handleChange} /><br></br><br></br>

        <label>Password</label><br></br>
        <input type="password" placeholder='Enter password'  name ="password"  onChange={handleChange} /><br></br> <br></br>

        <button type='Submit'>Login</button>

        <hr />
        <p style={{fontSize:"13px" , fontWeight:"500"}}>DON'T HAVE AN ACCOUNT <Link to="/Signin">CREATE AN ACCOUNT </Link></p>

        </div>
    </div>
     </form>
    </>
  )
}

export default Login;
