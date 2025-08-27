import React from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";
import About from "./Pages/About";
import ProjectSwiper from "./Components/Swiper";
import CircularGallery from "./Components/CircularGallery";


const CCR = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>


{/* <SplashCursor /> */}
      {/* <Home /> */}
      <Footer />
      {/* <ProjectSwiper /> */}
    </>
  );
};

export default CCR;
