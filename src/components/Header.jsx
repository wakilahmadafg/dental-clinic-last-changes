import React, { useState } from 'react';
import './Header.css';

import { Link } from 'react-router-dom';
function Header() {
  const [navOpen, setNavOpen] = useState(false);

  const toggleNav = () => {
    setNavOpen(!navOpen);
  };

  return (
    <header>
      <nav>
        <div className="nav__header">
          <div className="nav__logo">
            <a href="#" className="logo">
              <img src="/assets/logo.png" alt="logo" />
              <span>Khalid Dental Clinic</span>
            </a>
          </div>
          <div className="nav__menu__btn" id="menu-btn" onClick={toggleNav}>
            <i className="ri-menu-line"></i>
          </div>
        </div>

        <ul className={`nav__links ${navOpen ? 'open' : ''}`} id="nav-links">
          <li><a href="#home">WHY Khalid</a></li>
          <li><a href="#service">VIEWS</a></li>
          <li><a href="#menu">SERVICES</a></li>
          <li><a href="#contact" className='ac'>CONTACT</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>
      </nav>

      <div className="section__container header__container" id="home">
        <div className="header__image">
          <img src="/assets/header.png" alt="header" />
        </div>
        <div className="header__content">
          <div className="header__tag ">The Best Choice</div>
          <h1 className='pp'>Your Beautiful Smile, We Make Your Dream a <span>Reality</span></h1>
          <p className="section__description ">
            Bright smiles start here - book your appointment today.
          </p>
          <div className="header__btns">
            <Link className='btn' to="/book">Book an apointment</Link>
            <a href="https://youtu.be/4Cp0-4s7-YU?si=R_7v_vv3pxrBakLS">
              <span className='span'><i className="ri-play-fill"></i></span>
          <span className='text-video'>Watch Video</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;