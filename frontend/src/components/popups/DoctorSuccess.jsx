import React from "react";

export default function DoctorSuccess({ visible, onClose }) {
  if (!visible) return null;

  return (
    <div className="successPopup-container">
      <div className="successPopup">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        <h2>Thank You for your Registration!!</h2>
        <p>Your registration as a doctor has been submitted successfully.</p>
        <p>We will reach out to you soon.</p>
      </div>
    </div>
  );
}
