import React from 'react';
import './Home.css';

export default function Home(){
  return (
    <main id="home">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Expert Accident Repair & Restorations</h1>
            <p className="lead">Specializing in Ford Rangers, Raptors and Land Rover Defenders. Precision repairs, color-matched paint, OEM parts.</p>
            <div className="hero-ctas">
              <a href="#contact" className="btn primary">Request a free estimate</a>
              <a href="#projects" className="btn">View gallery</a>
            </div>
          </div>
          <div className="hero-media">
            <img src="/Octocat.png" alt="Restored vehicle sample" />
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>Accident Repair</h3>
              <p>Frame repair, panel replacement, insurance liaison.</p>
            </div>
            <div className="service-card">
              <h3>Full Restorations</h3>
              <p>From mechanical rebuilds to complete body restorations.</p>
            </div>
            <div className="service-card">
              <h3>Paint & Detail</h3>
              <p>Color matching, clear coat, ceramic finish options.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
