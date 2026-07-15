import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Dashboard from "./pages/Dashboard/Dashboard";
import Foods from "./pages/Foods/Foods";


function App(){

 return(

 <BrowserRouter>

   <Navbar/>

   <Routes>

    <Route path="/" element={<Dashboard/>}/>

    <Route path="/foods" element={<Foods/>}/>

   </Routes>

 </BrowserRouter>

 );

}


export default App;