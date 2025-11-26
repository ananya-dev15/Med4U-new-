import React, { useState } from "react";


import Navbar from "../components/Navbar.jsx";
import RegisterDropdown from "../components/Registerdropdown.jsx";
import Facilities from "../components/Facilities.jsx";
import Reel from "../components/Reel.jsx";
import HealthyLiving from "../components/HealthyLiving.jsx";
import ServiceSection from "../components/ServiceSection.jsx";
import Footer from "../components/Footer.jsx";

// POPUPS
import PatientLogin from "../components/popups/PatientLogin.jsx";
import PatientProfile from "../components/popups/PatientProfile.jsx";
import PatientSignup from "../components/popups/PatientSignup.jsx";
import DoctorRegister from "../components/popups/DoctorRegister.jsx";
import DoctorSuccess from "../components/popups/DoctorSuccess.jsx";

export default function HomePage() {

  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [popup, setPopup] = useState(null); 
  const closeAllPopups = () => setPopup(null);

  return (
    <div>

      {/* ------ TOP UI COMPONENTS ------ */}
      <Navbar />

      <Facilities />

      <RegisterDropdown
        isOpen={isRegisterOpen}
        onToggle={() => setIsRegisterOpen(prev => !prev)}
        onOpenPatient={() => {
          setIsRegisterOpen(false);
          setPopup("login");
        }}
        onOpenDoctor={() => {
          setIsRegisterOpen(false);
          setPopup("doctor");
        }}
      />

      <Reel />
      <HealthyLiving />
      <ServiceSection />
      <Footer />

      {/* ------ POPUPS ------ */}
      <PatientLogin
        visible={popup === "login"}
        onClose={closeAllPopups}
        onLoginSuccess={() => setPopup("profile")}
        onOpenSignup={() => setPopup("signup")}
      />

      <PatientProfile
        visible={popup === "profile"}
        onClose={closeAllPopups}
      />

      <PatientSignup
        visible={popup === "signup"}
        onClose={closeAllPopups}
        onSignupDone={() => setPopup("login")}
      />

      <DoctorRegister
        visible={popup === "doctor"}
        onClose={closeAllPopups}
        onRegistered={() => setPopup("success")}
      />

      <DoctorSuccess
        visible={popup === "success"}
        onClose={closeAllPopups}
      />

      {/* ---------------- CSS END ME ---------------- */}
<style>{`
*{
    margin: 0;
    padding: 0;
    font-family: "Roboto", sans-serif;
    font-weight: 500;
    font-style: normal;
}
body{
    background-color: #f9f9f9;
    overflow-x: hidden;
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
.dropdown-content-Ambulance a:hover {
    background-color: #f1f1f1;
}
.dropdown-Ambulance:hover .dropdown-content-Ambulance {
    display: block;
}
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
.logo{
    background-image: url("logo.jpg");
    height:90px;
    width: 150%;
    background-size: cover;
}
.options{
    width: 550px;
    display: inline-flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
}
.options i{
    size: 15px;
}
.backimage{
    height: 500px;
    width: 600px;
    border-top-left-radius: 50%;
    border-bottom-left-radius: 50%;
    background-color: blueviolet;
    margin-left: 855px;
    background-image: url("circle.jpg");
    background-size: cover; 
}
.main-content{
    display: flex;
    justify-content:left;
    align-items: center;
    flex-wrap: wrap;
    background-color: #f9f9f9;
    background-size: cover;
    background-repeat: no-repeat;
    height: 150px; 
}
.facilities-section {
    height: 60px;
    width:900px;
    background-color: #f9f9f9;
}
.facilities-section h2 {
    text-align: center;
    margin-bottom: 20px;
    margin-top: 0;
}
.facility-card {
    height:110px;
    background: #ffffff;
    border: 1px solid #ddd;
    padding: 20px;
    margin-left: auto;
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
.registeration{
    padding:100px 0 0 500px;
    height:100px;
    width:50px;
}
.dropdown {
    position: relative;
    display: inline-block;
    margin-top: 10px;
    height: 100px;
    width: 200px;
}
.dropdown-button {
    padding: 10px 20px;
    background-color: #0073e6;
    color: white;
    border: none;
    cursor: pointer;
    font-size: 20px;
    border-radius: 50px;
    position: relative;
    height: 70px;
    width: 250px;
    transition: 0.3s;
    margin-left: 150px
    
}
.dropdown-button:hover{
    color: black;
    background-color: #47b8d4;
    transform: scale(1.3) translateY(-5px);
    box-shadow: 0 0 25px var(--main-color);
}
.dropdown-content {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    background-color: #f9f9f9;
    min-width: 160px;
    box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.2);
    z-index: 1;
}
.dropdown-content a {
    color: black;
    padding: 12px 16px;
    text-decoration: none;
    display: block;
}
.dropdown-content a:hover {
    background-color: #f1f1f1;
}
.popup-form-container {
    display: flex;
    position: fixed;

    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    justify-content: center;
    align-items: center;
    z-index: 1000;
    overflow: auto;
    
}

.popup-form {
    background: #fff;
    padding: 20px;
    border-radius: 8px;
    width: 300px;
    position: relative;
    overflow-y: auto;
    max-height: 80vh;
    box-sizing: border-box;
    margin: 0 auto;
    overflow-x: hidden;
}
.close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    background: transparent;
    border: none;
    font-size: 20px;
    cursor: pointer;
}
.popup-form input[type="text"],
.popup-form input[type="email"],
.popup-form input[type="password"],
.popup-form textarea {
    width: 100%;
    padding: 8px;
    margin: 8px 0;
    border-radius: 5px;
    border: 1px solid #ccc;
}
form a {
    text-decoration: underline;
    color: blue;
}
.popup-form h2{
    margin:auto;
}
.popup-form button[type="submit"] {
    width: 100%;
    padding: 10px;
    background-color: #0073e6;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
}
.second-close {
    width: 100%;
    padding: 10px;
    background-color: #0073e6;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
}
.popup-form .second-close a{
    text-decoration: none;
    color:#ddd;
}
.successPopup-container {
    display: none; 
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    justify-content: center;
    align-items: center;
    z-index: 1000;
}
.successPopup {
    background: #fff;
    padding: 20px;
    border-radius: 8px;
    width: 500px;
    text-align: center;
    position: relative;
}
.successPopup h2 {
    margin-top: 0;
    color:blue;
    margin-left: 10px;
}
.successPopup p {
    font-size: 14px;
    color: #555;
}
.reel {
    font-family: Arial, sans-serif;
    background-color: #f4f4f4;
    margin-left: 0%;
    padding: 0%;
    display: flex;
    justify-content: center;
    align-items:center;
    height: 100vh;
    flex-direction: column;
}
.reel h1 {
    color: #333;
    text-align: center;
    position: relative;
    font-size: 36px;
}
@keyframes shine {
    0% { transform: translateX(-100%); }
    50% { transform: translateX(100%); }
    100% { transform: translateX(-100%); }
}
.reel-container {
    display: flex;
    overflow: hidden;
    width: 90%;
    max-width: 1000px;
    margin-top: 20px;
    border-radius: 8px;
}
.moving-cards {
    display: flex;
    animation: slide 30s linear infinite;
}
.reel-card {
    background-color: rgba(255, 255, 255, 0.8);
    border: 1px solid #ddd;
    margin: 10px;
    padding: 20px;
    border-radius: 8px;
    width: 250px;
    height: 350px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    transform: scale(0.9);
    transition: transform 0.3s ease, opacity 0.3s ease;
    position: relative;
    overflow: hidden;
}
/* Background Images */
.reel-card.water-scarcity {
    background-image: url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThvzNvWqz3vTXdcZC2FSXlfBUj-9SOckqN3Q&s');
    background-size: cover;
    background-position: center;
}
.reel-card.pollution {
    background-image: url('https://i.pinimg.com/736x/08/67/a3/0867a39d60722db5c732f52a47d88cd1.jpg');
    background-size: cover;
    background-position: center;
}
.reel-card.healthcare {
    background-image: url('https://media.istockphoto.com/id/157424701/photo/a-small-medical-examination-room.jpg?s=612x612&w=0&k=20&c=I4tfwdM_tFK8022q8Zlp8hD3Bwp84q-RUVZgaHcq8oY=');
    background-size: cover;
    background-position: center;
}
.reel-card.sanitation {
    background-image: url('https://images.adsttc.com/media/images/6537/3a0d/7a42/3c30/6ff5/7761/newsletter/urban-sanitation-in-india-past-present-and-future_1.jpg?1698118163');
    background-size: cover;
    background-position: center;
}
.reel-card.traffic {
    background-image: url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1-DHYw5iUgu72o6zEfxn-tPxmdPg6y4AMZWpWM6g4zelpVpi9lZVLoZqiaSPQJ9OGOao&usqp=CAU');
    background-size: cover;
    background-position: center;
}
.reel-card.mental-health {
    background-image: url('https://img.freepik.com/premium-photo/pnting-person-suffering-from-anxiety_1182637-133439.jpg');
    background-size: cover;
    background-position: center;
}
.card-content {
    position: absolute;
    bottom: 20px;
    left: 20px;
    right: 20px;
    color: white;
    text-align: center;
    padding: 10px;
    background: rgba(255, 253, 253, 0.7);
    border-radius: 8px;
}
.card-title {
    font-size: 20px;
    font-weight: bold;
    color: #000000;
    width: 200px;
}
.card-description {
    font-size: 18px;
    color: #000000;
}
.reel-card:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
}
@keyframes slide {
    0% { transform: translateX(0); }
    100% { transform: translateX(-100%); }
}
.moving-cards .reel-card:last-child {
    margin-right: 0;
}
.health-btn {
    height: 50px;
    width:150px;
    margin-top: 20px;
    margin-left: 90px;
    background-color: #0073e6;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 18px;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
    align-content: center;
}
.health-btn:hover {
    background-color: #47b8d4;
}
.outer{
    margin-top: 80px;
    width:auto;
}
.container1 {
    max-width: 800px;
    margin-top:20px;
    margin-left: 120px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
h2 {
    text-align: center;
    color: #0073e6;
    font-size: 2em;
    margin-bottom: 5px;
    margin-left: 37px;
}
.card {
    height: 300px;
    width: 400px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    transition: transform 0.3s ease;
}
.card img {
    margin-top: 20px;
    margin-left: 100px;
    width: 200px;
    height: 200px;
    object-fit: cover;
}
.card p {
    padding: 20px;
    text-align: center;
    font-size: 1.2em;
    color: #0073e6;
}
.card a {
    text-decoration: none;
    color: inherit;
}
.card:hover {
    transform: scaleY(1.05);
}
.container {
    max-width: 1500px;
    margin: 20px auto;
    padding: 20px;
    background-color: #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
}
.content-wrapper {
    display: flex;
    flex-wrap: wrap;
}
.left-section {
    flex: 1;
    max-width: 50%;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f4f4f4;
}
.left-section img {
    max-width: 100%;
    height: 500px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: 0.3s ease-in-out;
}
.left-section img:hover{
    transform: translateY(-5px);
}
.right-section {
    flex: 1;
    max-width: 50%;
    padding: 20px;
}
header h2 {
    font-size: 30px;
    text-align: center;
    color: #0056b3;
    margin-bottom: 20px;
}
.introduction p, .responsibility p {
    font-size: 16px;
    margin-bottom: 15px;
    text-align: justify;
}
.responsibility-list {
    list-style: none;
    padding: 0;
}
.responsibility-list li {
    display: flex;
    align-items: flex-start;
    margin-bottom: 15px;
}
.number {
    font-weight: bold;
    font-size: 18px;
    color: #0056b3;
    margin-right: 10px;
}
@media (max-width: 768px) {
    .content-wrapper { flex-direction: column; }
    .left-section, .right-section { max-width: 100%; }
    header h1 { font-size: 24px; }
    .responsibility-list li { font-size: 14px; }
}
.footer{
    height:300px; 
    background-color: #131A22;
    color: #fff;
    text-align: center;
    padding: 10px 0;
    font-size: 14px;
}
.contact-section {
    padding: 40px;
    background-color: #131A22;
    text-align: center;
    color:#fff;
}
.contact-section h2{
    margin:auto;
}

 /* 🔥 MEDIA QUERY WORKS PERFECTLY IN REACT */
  @media (max-width: 768px) {
    .navbar {
      height: 50px;
      background: #0055aa;
    }

    .options {
      font-size: 14px;
      width: 300px;
    }

    .backimage {
      display: none;
    }
  }

 

`}</style>

    </div>
  );
}
