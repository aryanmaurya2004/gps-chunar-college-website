import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeContect from "./components/HomeContect";

function App() {
  return (
       <Routes>
        <Route path="Navbar"  element={<Navbar/>}/>
        <Route path="/"  element={< HomeContect/>}/>
        <Route path="Footer"  element={< Footer/>}/>
      </Routes>
    
  );
}

export default App;
