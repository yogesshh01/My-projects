import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Buypage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    console.log("Token:", token); // check karne ke liye

    if (!token) {
      navigate("/Signin");
    }
  }, [navigate]);

  return <h1>Buy Page</h1>;
};

export default Buypage;