import React from "react";

export default function Reel() {
  return (
    <div className="reel">
      <h1>Urban Health Challenges in India - 2024</h1>

      <div className="reel-container">
        <div className="moving-cards">
          {/* Card 1 */}
          <div className="reel-card pollution">
            <div className="card-content">
              <div className="card-title">Air Pollution</div>
              <div className="card-description">
                India’s urban areas face severe air quality issues, with high
                levels of PM2.5 particles affecting health.
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="reel-card healthcare">
            <div className="card-content">
              <div className="card-title">Limited Healthcare Access</div>
              <div className="card-description">
                Access to quality healthcare is a growing concern, particularly
                in rapidly expanding cities.
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="reel-card sanitation">
            <div className="card-content">
              <div className="card-title">Poor Sanitation</div>
              <div className="card-description">
                Lack of proper sanitation in urban slums leads to the spread of
                diseases like cholera and dysentery.
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="reel-card traffic">
            <div className="card-content">
              <div className="card-title">Traffic Congestion</div>
              <div className="card-description">
                Excessive traffic not only contributes to pollution but also
                leads to mental health issues.
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="reel-card mental-health">
            <div className="card-content">
              <div className="card-title">Mental Health Challenges</div>
              <div className="card-description">
                Rising urbanization and stress are contributing to an increase in
                mental health disorders.
              </div>
            </div>
          </div>

          {/* Card 6 */}
          <div className="reel-card water-scarcity">
            <div className="card-content">
              <div className="card-title">Water Scarcity</div>
              <div className="card-description">
                Urban areas are experiencing water shortages, which threaten both
                health and well-being.
              </div>
            </div>
          </div>

          {/* Duplicate again for continuous loop */}
          {/* ...same 6 cards copied again... */}
          <div className="reel-card pollution">
            <div className="card-content">
              <div className="card-title">Air Pollution</div>
              <div className="card-description">
                India’s urban areas face severe air quality issues, with high
                levels of PM2.5 particles affecting health.
              </div>
            </div>
          </div>

          <div className="reel-card healthcare">
            <div className="card-content">
              <div className="card-title">Limited Healthcare Access</div>
              <div className="card-description">
                Access to quality healthcare is a growing concern, particularly
                in rapidly expanding cities.
              </div>
            </div>
          </div>

          <div className="reel-card sanitation">
            <div className="card-content">
              <div className="card-title">Poor Sanitation</div>
              <div className="card-description">
                Lack of proper sanitation in urban slums leads to the spread of
                diseases like cholera and dysentery.
              </div>
            </div>
          </div>

          <div className="reel-card traffic">
            <div className="card-content">
              <div className="card-title">Traffic Congestion</div>
              <div className="card-description">
                Excessive traffic not only contributes to pollution but also
                leads to mental health issues.
              </div>
            </div>
          </div>

          <div className="reel-card mental-health">
            <div className="card-content">
              <div className="card-title">Mental Health Challenges</div>
              <div className="card-description">
                Rising urbanization and stress are contributing to an increase in
                mental health disorders.
              </div>
            </div>
          </div>

          <div className="reel-card water-scarcity">
            <div className="card-content">
              <div className="card-title">Water Scarcity</div>
              <div className="card-description">
                Urban areas are experiencing water shortages, which threaten both
                health and well-being.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Health Monitoring Button */}
      <a className="health-btn" href="healthMonitoring.html">
        Health Monitoring
      </a>
    </div>
  );
}
