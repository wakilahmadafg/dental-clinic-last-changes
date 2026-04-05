import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer>
      <div className="section__container footer__container">
        <div className="footer__col">
          <div className="footer__logo">
            <a href="#" onClick={(e) => e.preventDefault()} className="logo">
              <img src="/assets/logo.png" alt="logo" />
              <span>Khalid Dental Clinic</span>
            </a>
          </div>
          <p className="section__description">
            We don’t just fix teeth — we build trust, restore confidence, and help you smile freely again. Welcome to a place where your dental health is treated with expertise and genuine care.
          </p>
          <ul className="footer__socials">
<li><a href="https://instagram.com/m_tech" target="_blank" rel="noopener noreferrer">
  <i className="ri-instagram-fill"></i>
</a></li>
<li>
  <a href="https://facebook.com/shoaib.sultanyar" target="_blank" rel="noopener noreferrer">
    <i className="ri-facebook-fill"></i>
  </a>
</li><li>
  <a href="tel:0790317318">
    <i className="ri-phone-fill"></i>
  </a>
</li>
<li>
  <a href="mailto:shoaibsultanyar@gmail.com">
    <i className="ri-mail-fill"></i>
  </a>
</li>            <li><a href="#" onClick={(e) => e.preventDefault()}><i className="ri-whatsapp-fill"></i></a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>You can find us on</h4>
          <ul className="footer__links">
            <li>
  <a href="#" onClick={(e) => e.preventDefault()}>
    <i className="ri-map-pin-fill" style={{ marginRight: '6px' }}></i>
    Afghanistan-Herat, 64 Metra Street.
  </a>
</li>
<li>
  <a href="#" onClick={(e) => e.preventDefault()}>
    <i className="ri-phone-fill" style={{ marginRight: '6px' }}></i>
    +93790317318 - +93765246292
  </a>
</li>
<li>
  <a href="#" onClick={(e) => e.preventDefault()}>
    <i className="ri-mail-fill" style={{ marginRight: '6px' }}></i>
    shaoibmosaver@gmail.com
  </a>
</li> 
          </ul>
        </div>

        {/* <div className="footer__col">
          <h4>Company</h4>
          <ul className="footer__links">
            <li><a href="#">Why Khalid?</a></li>
            <li><a href="#">Partner With Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Support</h4>
          <ul className="footer__links">
            <li><a href="#">Account</a></li>
            <li><a href="#">Support Center</a></li>
            <li><a href="#">Feedback</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Accessibility</a></li>
          </ul>
        </div> */}
      </div>
      <div className="footer__bar">
        © 2025 Khalid Dental Clinic. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;