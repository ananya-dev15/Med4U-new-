import React from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header>
      <div className="navbar">
        <div className="content">
          <h1>Med4You is here at your service for 24 hours</h1>
        </div>
      </div>

      <div className="navbar2">
        <div className="nav-logo">
          <div className="logo">
            <img src={logo} alt="Med4You Logo" />
          </div>
        </div>

        <div className="options">
          <div className="dropdown-Ambulance">
            <button className="dropdown-button-Ambulance">
              <i className="fa-solid fa-truck-medical"></i> Book an Ambulance
            </button>

            <div className="dropdown-content-Ambulance">
              <a href="tel:1234567890">
                <i className="fas fa-phone-alt"></i> 123-456-7890
              </a>
              <a href="tel:0987654321">
                <i className="fas fa-phone-alt"></i> 098-765-4321
              </a>
              <a href="tel:1122334455">
                <i className="fas fa-phone-alt"></i> 112-233-4455
              </a>
            </div>
          </div>

          <div>
            <i className="fa-solid fa-phone"> 8090812983</i>
          </div>
          <div>
            <i className="fa-brands fa-whatsapp"> 9399857893</i>
          </div>
        </div>
      </div>

      {/* ---------------- CSS HERE (INSIDE COMPONENT) ---------------- */}
      <style>{`
        .navbar{
          height: 60px;
          background-color: #003a70;
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
        }

        .navbar2{
          height: 110px;
          background-color: white;
          display:flex;
          justify-content:space-between;
          align-items: center;
        }

        .nav-logo{
          height: 70px;
          width: 100px;
          margin-left: 10px;
          margin-bottom: 5px;
        }

        .logo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .options{
          width: 550px;
          display: inline-flex;
          justify-content: space-between;
          align-items: center;
          font-size: 18px;
        }

        .dropdown-Ambulance {
          position: relative;
          display: inline-block;
          margin-right: 50px;
        }

        .dropdown-button-Ambulance {
          background-color: #0073e6;
          color: white;
          padding: 10px 15px;
          font-size: 16px;
          border: none;
          cursor: pointer;
          border-radius: 5px;
        }

        .dropdown-button-Ambulance:hover {
          background-color: #47b8d4;
        }

        .dropdown-content-Ambulance {
          display: none;
          position: absolute;
          background-color: white;
          box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.2);
          z-index: 1;
          min-width: 200px;
        }

        .dropdown-Ambulance:hover .dropdown-content-Ambulance {
          display: block;
        }

        .dropdown-content-Ambulance a {
          color: black;
          padding: 10px 15px;
          text-decoration: none;
          display: flex;
          align-items: center;
          font-size: 14px;
        }

        .dropdown-content-Ambulance a i {
          margin-right: 10px;
          color: #007BFF;
        }
      `}</style>
    </header>
  );
}
