import React from 'react';
import './Services.css';

function Services() {
  return (
    <section className="section__container service__container" id="service">
      <p className="section__subheader">What Are Our Conveniences</p>
      <h2 className="section__header">WHAT MAKES US DIFFERENT!</h2>
      <div className="service__grid">
        <div className="service__card">
          <img src="/assets/service-1.png" alt="service" />
          <h4>Easy To Book</h4>
          <p>You only need to visit our Website</p>
        </div>
        <div className="service__card">
          <img src="/assets/service-2.png" alt="service" />
          <h4>A Really Well-known Location</h4>
          <p>The easiest to get and Convenient</p>
        </div>
        <div className="service__card">
          <img src="/assets/service-3.jpg" alt="service" />
          <h4>The Best Quality</h4>
          <p>Not only modern — for us quality is also number one</p>
        </div>
      </div>
    </section>
  );
}

export default Services;