import React from 'react'
import AboutBackground from "../Assets/about-background.png";
import AboutBackgroundImage from "../Assets/about-background-image.png";
import { BsFillPlayCircleFill } from 'react-icons/bs';

const About = () => {
  return (
    <div className='about-section-container'>
      <div className='about-background-image-container' >
        <img src={AboutBackground} alt="" />
      </div>
      <div className='about-section-image-container' >
        <img src={AboutBackgroundImage} alt="" />
      </div>
      <div className='about-section-text-container' >
        <p className='primary-subheading'>About</p>
        <h1 className='primary-heading'>
            Good Food that balance your diet and satisfy your cravings
        </h1>
        <p ClassName="primary-text">
          Hunger doesn’t stand a chance here.  </p>

          <p className='primary-text'>
            Step into a place where flavor meets comfort. Our meals are prepared with care, combining taste, quality, and creativity in every bite. Whether it’s a quick lunch or a full feast, we make sure every order delivers satisfaction. Go ahead—treat yourself, you deserve it. </p>

            <div className='about-buttons-container'>
              <button className='secondary-button'>Learn More </button>
              <button className='watch-video-button'> <BsFillPlayCircleFill/> Watch Video </button>
            </div>

      </div>

    </div>
  );
};

export default About;