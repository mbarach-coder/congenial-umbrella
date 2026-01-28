import React from 'react';
import './Footer.css';

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="col">
          <h4>Contact</h4>
          <address>
            123 Workshop Lane<br />
            Auto City, AC 12345<br />
            <a href="tel:+1234567890">(123) 456-7890</a><br />
            <a href="mailto:info@carcraft.example">info@carcraft.example</a>
          </address>
        </div>
        <div className="col">
          <h4>Hours</h4>
          <p>Mon–Fri: 8am–6pm<br />Sat: 9am–2pm</p>
        </div>
        <div className="col">
          <h4>Quick Links</h4>
          <a href="#services">Services</a><br />
          <a href="#projects">Projects</a><br />
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} CarCraft Workshop</div>
    </footer>
  )
}
