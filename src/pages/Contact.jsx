import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Message sent!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* Banner */}
      <div className="contact-banner">
        <h2>Contact Us!</h2>
        <p>Your comfort, security, and convenience start here.</p>
      </div>

      {/* Contact Form */}
      <div className="contact-container">
        <h3>Get In Touch</h3>
        <form onSubmit={handleSubmit}>
          <label>Your Name</label>
          <input
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <label>Your Email</label>
          <input
            name="email"
            placeholder="Enter your email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          
          <button type="submit">📩 Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
