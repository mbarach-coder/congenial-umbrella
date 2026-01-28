import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <a href="#home" className="logo">CarCraft Workshop</a>
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact" className="cta">Request a quote</a>
        </nav>
      </div>
    </header>
  );
}
