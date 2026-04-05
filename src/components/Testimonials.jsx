import React from 'react';
import './Testimonials.css';

function Testimonials() {
  return (
    <section className="section__container client__container" id="client">
      <div className="client__image">
        <img src="/assets/client.jpg" alt="client" />
      </div>
      <div className="client__content">
        <p className="section__subheader">WHAT THEY SAY</p>
        <h2 className="section__header">What Our Customer Say About Us</h2>
        <p className="section__description">
          "I was really impressed with how gentle and professional the staff were.
          From the moment I arrived, I felt completely at ease.
          The clinic is modern, and the treatment was completely pain-free.
          I highly recommend them to anyone looking for quality dental care"
        </p>
        <div className="client__details">
          <img src="/assets/user.png" alt="client" />
          <div>
            <h4>Amena Wahabi</h4>
            <h5>Businesswoman</h5>
          </div>
        </div>
        <div className="client__rating">
          <span><i className="ri-star-fill"></i></span>
          <span><i className="ri-star-fill"></i></span>
          <span><i className="ri-star-fill"></i></span>
          <span><i className="ri-star-fill"></i></span>
          <span><i className="ri-star-line"></i></span>
          <span>4.8</span>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;