import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <h1>Welcome to Seleraku-Smarthome</h1>
        <p>Control your home anytime, anywhere.</p>
      </header>

      {/* Features Section */}
      <section className="features">
        <h2>Our Features</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <div className="feature-icon">📹</div>
            <h3>Motion Detection</h3>
            <p>Automatically detect and alert you of any movement in your home.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌿</div>
            <h3>Energy Saving</h3>
            <p>Optimize power usage and reduce electricity bills effortlessly.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📶</div>
            <h3>Remote Access</h3>
            <p>Control your smart home from anywhere in the world.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
