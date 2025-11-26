import React from "react";
import circle from "../assets/circle.png";

export default function Facilities() {
  return (
    <>
      <div className="main-content">
        <div className="facilities-section">
          <section id="facilities" className="facilities-section">
            <h2>Our Facilities</h2>

            <div className="facility-card">
              <h3>Emergency Services</h3>
              <p>
                We provide 24/7 emergency services with skilled professionals and
                state-of-the-art equipment.
              </p>
            </div>

            <div className="facility-card">
              <h3>Wide Connections</h3>
              <p>We connect a wide range of hospitals and clinics.</p>
            </div>

            <div className="facility-card">
              <h3>Easy Bed Bookings</h3>
              <p>
                Choose your perfect slot easily with our user-friendly booking system.
              </p>
            </div>

            <div className="facility-card">
              <h3>Mental Health care</h3>
              <p>
                Your well-being matters.{" "}
                <a href="#" style={{ color: "blueviolet" }}>
                  Visit our Mental Health Website!!
                </a>
              </p>
            </div>

            <div className="facility-card">
              <h3>Pharmacy</h3>
              <p>In-house pharmacy services available.</p>
            </div>
          </section>
        </div>
      </div>

      {/* ⭐ Image will WORK 100% here */}
      <div
        className="backimage"
        style={{ backgroundImage: `url(${circle})` }}
      ></div>

      <style>{`
        .main-content{
            display: flex;
            justify-content: left;
            align-items: center;
            flex-wrap: wrap;
            background-color: #f9f9f9;
            height: 150px;
        }

        .facilities-section {
            width: 900px;
            background-color: #f9f9f9;
        }

        .facilities-section h2 {
            text-align: center;
            margin-bottom: 20px;
            margin-top: 0;
            color: #0073e6;
        }

        .facility-card {
            height:110px;
            background: #ffffff;
            border: 1px solid #ddd;
            padding: 20px;
            margin: 20px auto;
            max-width: 800px;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }

        .facility-card h3 {
            color:#0073e6;
        }

        .facility-card:hover{
            background-color: #9cc0e2;
            transform: translateX(-10px);
        }

        .backimage{
            height: 500px;
            width: 600px;
            border-top-left-radius: 50%;
            border-bottom-left-radius: 50%;
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            margin-left: 20px;
        }
      `}</style>
    </>
  );
}
