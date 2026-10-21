// Terminal About — port of redesign-terminal-v3/about.html.

import { Link } from "react-router-dom";

export default function TerminalAbout() {
  return (
    <main className="ks-main">
      <div className="wrap section kst-wrap kst-section">
        <div className="breadcrumb kst-breadcrumb"><Link to="/">Home</Link> <span>/</span> <span>About</span></div>
        <div className="about-lead kst-about-lead">
          <span className="eyebrow kst-eyebrow">About KeyStarter</span>
          <h1 className="h2 kst-h2" style={{ marginTop: 12 }}>Genuine software, delivered like it should be</h1>
          <p style={{ marginTop: 14, fontSize: 16 }}>KeyStarter sells genuine Microsoft Windows, Office, IoT and Server licenses through vetted OEM channels. We focus on three things: verified keys, instant delivery and support that actually answers.</p>
        </div>
        <div className="about-stats kst-about-stats">
          <div className="stat-card kst-stat-card"><b>50K+</b><span>Secure activations</span></div>
          <div className="stat-card kst-stat-card"><b>98.7%</b><span>Customer satisfaction</span></div>
          <div className="stat-card kst-stat-card"><b>10 min</b><span>Average delivery time</span></div>
          <div className="stat-card kst-stat-card"><b>6</b><span>Languages supported</span></div>
        </div>
        <div className="about-section kst-about-section">
          <span className="eyebrow kst-eyebrow">The platform</span>
          <h2 className="h2 kst-h2">A one-stop software and hardware integration platform</h2>
          <p>From a single Windows key to complete industrial deployments, KeyStarter covers operating systems, embedded and real-time editions, databases, middleware, Office and security.</p>
        </div>
        <div className="about-cols kst-about-cols">
          <div>
            <h3>One ecosystem, every license you need</h3>
            <ul className="feature-list kst-feature-list">
              <li>Windows Home, Pro, Official and IoT Enterprise</li>
              <li>Office 2019 / 2021 perpetual licenses</li>
              <li>Windows Server IoT and SQL Server runtime</li>
              <li>Volume, OEM and compliance documentation</li>
            </ul>
          </div>
          <div>
            <h3>Experienced engineers across the full delivery chain</h3>
            <ul className="feature-list kst-feature-list">
              <li>Channel verification and stock matching</li>
              <li>Activation testing before issue</li>
              <li>Encrypted key delivery and issue records</li>
              <li>Post-sale activation support</li>
            </ul>
          </div>
        </div>
        <div className="about-badge-row kst-about-badge-row">
          <div className="about-badge kst-about-badge"><b>Microsoft AppSource Listed</b><span>Genuine keys &middot; verified activation</span></div>
          <div className="about-badge kst-about-badge"><b>8+ industries</b><span>Manufacturing, energy, transportation, healthcare and more</span></div>
          <div className="about-badge kst-about-badge"><b>50K+</b><span>Successful activations</span></div>
        </div>
      </div>
    </main>
  );
}
