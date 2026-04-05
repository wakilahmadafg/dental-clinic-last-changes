import './Menu.css';
import 'swiper/css';
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import ScrollReveal from 'scrollreveal';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import axios from 'axios';
const API = process.env.REACT_APP_API_URL;

function Menu() {
  const [services, setServices] = useState([]);

  useEffect(() => {
axios.get(`${API}/api/services`)
      .then(res => setServices(res.data))
      .catch(() => console.error("خطا در بارگذاری خدمات"));

    const scrollRevealOption = {
      distance: "50px",
      origin: "bottom",
      duration: 1000,
    };

    ScrollReveal().reveal(".menu__card", {
      ...scrollRevealOption,
      interval: 200,
    });
  }, []);

  return (
    <section className="section__container menu__container" id="menu">
      <p className="section__subheader">OUR SERVICES</p>
      <h2 className="section__header">Services That Always Make You Satisfied</h2>
      <div className="swiper-container">
        <Swiper spaceBetween={30} slidesPerView="auto">
          {services.map((service) => (
            <SwiperSlide key={service.id}>
              <div className="menu__card">
              <img src={`${API}/${service.image_url}`} alt={service.title} />
                <div className="menu__card__details">
                  <h4>{service.title}</h4>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Menu;
