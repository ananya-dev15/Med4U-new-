import React from "react";

export default function ServiceSection() {
  return (
    <div className="container">
      <div className="content-wrapper">
        <div className="left-section">
          {/* Later tum Service.jpg ko public ya assets me daal sakti ho */}
          <img src="Service.jpg" alt="Service Image" />
        </div>

        <div className="right-section">
          <header>
            <h2>Our service Is Different Because We Set the Bar Higher</h2>
          </header>
          <section className="introduction">
            <p>
              Our content is accurate, up to date, and reviewed by professionals
              ensuring that the information people receive is trustworthy.
            </p>
          </section>
          <section className="responsibility">
            <p>
              We recognize the responsibility that comes along with being the
              most well-known and trusted health information platform — and we
              take that responsibility seriously by:
            </p>
            <ul className="responsibility-list">
              <li>
                <span className="number">01</span>
                Charging our content creators to practice journalistic
                principles of excellence and provide objective, accurate, and
                balanced reporting
              </li>
              <li>
                <span className="number">02</span>
                A user-friendly interface with intuitive navigation and
                responsive design ensures the website is accessible across all
                devices, including smartphones, tablets, and desktops
              </li>
              <li>
                <span className="number">03</span>
                Regularly reviewing and updating our content by working with our
                network of more than 100 doctors
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
