import React from 'react';
import './Header.css';
import appleIcon from '../../assets/apple.png';
import googleIcon from '../../assets/googlestore.png';
import phoneImage from '../../assets/phone.jpg';

const Header = () => {
  return (
    <div className="harbor-header-section">
      <nav className="harbor-navbar">
        <div className="harbor-logo">harbor</div>
        <ul className="harbor-nav-links">
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#risks">Know Your Risks</a></li>
          <li><a href="#work">For Work</a></li>
          <li><a href="#journal">Journal</a></li>
          <li><a href="#shop">Shop</a></li>
        </ul>
      </nav>

      <div className="harbor-hero">
        <h1 className="hero-title">
          Reimagining readiness for <br />
          life's uncertain moments.
        </h1>
        <p className="hero-subtitle">
          The app that makes disaster preparedness easy and accessible. <br />
          Because sometimes tomorrow doesn't look like today.
        </p>

        <div className="store-buttons">
          <button className="btn apple-btn">
            <img src={appleIcon} alt="Apple" />
            <div className="btn-text">
              <span className="small-text">Download on the</span>
              <span className="big-text">App Store</span>
            </div>
          </button>
          
          <button className="btn google-btn">
            <img src={googleIcon} alt="Google" />
            <div className="btn-text">
              <span className="small-text">GET IT ON</span>
              <span className="big-text">Google Play</span>
            </div>
          </button>
        </div>

        <div className="hero-image-wrapper">
            <div className="blob-shape"></div>
            <img src={phoneImage} alt="Harbor App Interface" className="phone-mockup" />
        </div>
      </div>
    </div>
  );
};

export default Header;