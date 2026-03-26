import React from "react";
import NavBar from "./NavBar";
import bannerBackground from "../Assets/home-banner-background.png";
import BannerImage from "../Assets/home-banner-image.png"
import { FiArrowRight } from "react-icons/fi";

const Home = () => {
  return (
    <div className='home-container'>
      <NavBar/>
      <div className="home-banner-container" >
        <div className="home-bannerImage-container">
          <img src={bannerBackground} alt="" />
        </div>
        <div className="home-text-section">
          <h1 className="primary-heading" >
            Your Favourite Food Sure Plug 
            Tasty, Hot & Fresh
          </h1>
          <p className="primary-text" >
            Craving something delicious? You’re in the right place. We serve up fresh, mouthwatering meals made with quality ingredients and a whole lot of love. 

          </p>
          <button className="secondary-button" >
            Order Now <FiArrowRight />
          </button>

        </div>
        <div className="home-image-container">
          <img src={BannerImage} alt="" />

        </div>
      </div>
      </div>
  );
};

export default Home