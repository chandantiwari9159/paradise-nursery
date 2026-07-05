import React from 'react';
import './AboutUs.css';

function AboutUs({ onBack }) {
  return (
    <div className="about-page">
      <div className="about-card">
        <h1>About Paradise Nursery</h1>
        <p>
          Paradise Nursery has been bringing green life into homes and offices since 2010.
          We specialize in curating healthy, hand-picked houseplants that are easy to care
          for and beautiful to look at.
        </p>
        <p>
          Our mission is simple: make it easy for anyone, regardless of experience, to
          enjoy the benefits of indoor plants. From air-purifying varieties to fragrant
          bloomers and low-maintenance greens, every plant we sell is nurtured with care
          before it reaches your doorstep.
        </p>
        <p>
          Founded by a small team of plant lovers, Paradise Nursery has grown into a
          trusted name for plant enthusiasts who want quality, sustainability, and a
          touch of nature in their everyday lives.
        </p>
        <button className="back-btn" onClick={onBack}>Back to Home</button>
      </div>
    </div>
  );
}

export default AboutUs;
