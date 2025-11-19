import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../stylesheets/home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* <nav>
        <p className='home-title'>Diagnostic Stand</p>
        <button className='home_getStarted-button'>
          <p onClick={() => navigate('/Real')}>Fetch Real Time Updates</p>
        </button>
      </nav>

      <div className="hero_section">
        <p className='tagline'>All Your Vital Signs in <br /> One Stand</p>
        <p className='description'>
          The Diagnostic Stand is a smart, automated system that measures six vital<br />
          signs with real-time cloud data access, enhancing efficiency and <br />
          preventive healthcare in hospitals, malls, and public spaces.
        </p>

        <div className="prototype-image_container">
          <video 
            className="prototype-video" 
            width="1323" 
            height="942" 
            controls 
            autoPlay 
            muted 
            loop
          >
            <source src="/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <div className="line"></div>
      <div className="home-title2">
        <p>Diagnostic Stand</p>
      </div>
     */}
      <nav>
        <p className='home-title'>Diagnostic Stand</p>
      </nav>
      <p className='tagline'>All Your Vital Signs in One Stand</p>
      <p className='description'>
          The Diagnostic Stand is a smart, automated system that measures six vital
          signs with real-time cloud data access,<br/> enhancing efficiency and 
          preventive healthcare in hospitals, malls, and public spaces.
      </p>
      <div className="home-button-container">
        <button className='home-button'>
          <p onClick={() => navigate('/Real')}>Fetch Real Time Updates</p>
        </button>
      </div>
      
      <div className="prototype-video-container">
          <video 
            className="prototype-video" 
            width="1323" 
            height="942" 
            controls 
          >
            <source src="/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      <div className="why-container">
        <p className='why-heading'>Why Diagnostic Stand?</p>
      <p className='why-description'>
          The Diagnostic Stand redefines preventive healthcare with automated,<br/> accurate, and accessible vital monitoring
      </p>
      </div>
<div className="outer-outer-card-container">  
   <div className="outer-card-container">   
      <div className="card card1">
        <div className="card-container">
          <img src='/images/sun.svg' className='card-icon'/>
        <p className="card-title">Simplicity</p>
        <p className="card-description">Health checkups made effortless. Just step up, and your vitals are captured instantly—no complexity, no hassle.</p>
        </div>
      </div>
       <div className="card card2">
        <div className="card-container">
          <img src='/images/speed.svg' className='card-icon'/>
        <p className="card-title">Precision</p>
        <p className="card-description">Real-time monitoring delivers accurate insights you can trust, keeping you informed about your health every second.</p>
        </div>
      </div>
       <div className="card card3">
        <div className="card-container">
          <img src='/images/globe.svg' className='card-icon'/>
        <p className="card-title">Integration</p>
        <p className="card-description">Six essential parameters combined into one seamless system, giving you a complete picture of your well-being.</p>
        </div>
      </div>
    </div>
  </div>
     </>
  );
};

export default Home;
