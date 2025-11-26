import React from "react";

export default function PatientSignup({ visible, onClose, onSignupDone }) {
  if (!visible) return null;

  return (
    <div className="popup-form-container">
      <div className="popup-form">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <h2>Sign Up</h2>
        <input type="email" placeholder="Your Email" required />
        <input type="password" placeholder="Create Password" required />
        <input type="password" placeholder="Confirm Password" required />
        <button
          className="second-close"
          onClick={() => {
            onSignupDone();
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
