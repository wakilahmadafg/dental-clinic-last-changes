import React, { useRef, useState } from 'react';
import './Contact.css';
import emailjs from '@emailjs/browser';

function Contact() {
  const form = useRef();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_uh9j1r4',          
        'template_mmbafwm',         
        form.current,               
        'B3RX_pHE4zma-6q_D'        
      )
      .then(
        (result) => {
          console.log('Success:', result.text);
          alert('Thank you! Your message has been sent.');
          setFormData({ name: '', email: '', subject: '', message: '' });
        },
        (error) => {
          console.error('Error:', error.text);
          alert('Something went wrong. Please try again.');
        }
      );
  };

  return (
    <section className="contact__container" id="contact">
      <div className="section__container contact__content">
        <h2 className="section__header">Contact Us</h2>
        <p className="section__description">
          Got questions or want to Know any information? Drop us a message — we’d love to hear from you!
        </p>
        <form ref={form} onSubmit={handleSubmit} className="contact__form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="subject"
            placeholder="Your Subject"
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          <button type="submit" className="btn">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;