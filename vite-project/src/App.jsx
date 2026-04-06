import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./Home";
import Allproducts from "./Allproducts";
import Bestseller from "./Bestseller";
import Limitededition from "./LimitedEdition";
import Performanceseries from "./Performanceseries";
import About from "./About";
import Sustainable from "./sustainable";
import Search from "./Search";
import Termconditions from "./Termconditions";
import Privacypage from "./Privacypage";
import Cart from "./Cart";
import Distanceeligt from "./Distanceeligt";
import Sprintchamp from "./Sprintchamp";
import Addtofav from "./Addtofav";
import Juniorsport from "./Juniorsport";
import Ecorunner from "./Ecorunner";
import Earthsaver from "./Earthsaver";
import Greenexplorer from "./Greenexplorer";
import Speedpro from "./Speedpro";
import Marathonmaster from "./Marathonmaster";
import Youngadvanturer from "./Youngadvanturer";
import Activeyouth from "./Activeyouth";
import Classiccomfort from "./Classiccomfort";
import Signin from "./Signin";
import Login from "./Login";
import Buypage from "./buypage";
import Checkout from "./Checkout";
import Success from "./Success";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/Allproducts" element={<Allproducts />} />
        <Route path="/Bestseller" element={<Bestseller/>} />
        <Route path="/Limitededition" element={<Limitededition/>}/>
        <Route path="/Performanceseries" element={<Performanceseries/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Sustainable" element={<Sustainable/>}/>
        <Route path="/Search" element={<Search/>}/>
        <Route path="/Termconditions" element={<Termconditions/>}/>
        <Route path="/privacypage" element={<Privacypage/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/Distanceeligt" element={<Distanceeligt/>}/>
        <Route path="/Sprintchamp" element={<Sprintchamp/>}/>
        <Route path="/Addtofav" element={<Addtofav/>}/>
        <Route path="/Juniorsport" element={<Juniorsport/>}/>
        <Route path="/Ecorunner" element={<Ecorunner/>}/>
        <Route path="/Earthsaver" element={<Earthsaver/>}/>
        <Route path="/Greenexplorer" element={<Greenexplorer/>}/>
        <Route path="/Speedpro" element={<Speedpro/>}/>
        <Route path="/Marathonmaster" element={<Marathonmaster/>}/>
        <Route path="/Youngadvanturer" element={<Youngadvanturer/>}/>
        <Route path="/Activeyouth" element={<Activeyouth/>}/>
        <Route path="/Classiccomfort" element={<Classiccomfort/>}/>
        <Route path="/Signin" element={<Signin/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/buypage" element={<Buypage/>}/>
        <Route path="/Checkout" element={<Checkout/>}/>
        <Route path="/Success" element={<Success/>}/>
      </Routes>
       <ToastContainer 
        position="top-center" />
       </>
  );
}

export default App;