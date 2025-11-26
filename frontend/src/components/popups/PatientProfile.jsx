import React from "react";

export default function PatientProfile({ visible, onClose }) {
  if (!visible) return null;

  return (
    <div className="popup-form-container">
      <div className="popup-form">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <h2>Complete Your Profile</h2>
        <input type="text" placeholder="Your Name" required />
        <br />
        <input type="number" min="0" placeholder="Your Phone Number" required />
        <br />
        <input type="text" placeholder="Your Address" required />
        <button className="second-close">
          <a href="secondPage.html">Done</a>
        </button>
      </div>
    </div>
  );
}
