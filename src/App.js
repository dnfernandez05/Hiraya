import React from "react";
import Home from "./components/Home/Home";
import TopBar from "./components/Topbar/Topbar";
import Navbar from "./components/Navbar/Navbar";
import Shop from "./components/Shop/Shop";
import Footer from "./components/Footer/Footer";


const App = () => {
    return (
        <>
        <TopBar />
        <Navbar />
        <main className="main">
        <Home />
         </main>
      
       
        <Footer />
        
        
      
        </>
    );
}

export default App;
