import React from "react";

export default function DoctorRegister({ visible, onClose, onRegistered }) {
  if (!visible) return null;

  return (
    <div className="popup-form-container">
      <div className="popup-form">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <h2>Doctor Registration</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onRegistered();
          }}
        >
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="Hospital Name" required />
          <input type="text" placeholder="Hospital's Address" required />
          <input type="text" placeholder="Specialization" required />
          <input type="text" placeholder="License Number" required />
          <input type="text" placeholder="Contact Number" required />

          <label htmlFor="general-ward">General Ward:</label>
          <input
            type="number"
            id="general-ward"
            name="general-ward"
            min="0"
            placeholder="Enter number of beds"
            required
          />
          <br />
          <br />

          <label htmlFor="icu">ICU:</label>
          <input
            type="number"
            id="icu"
            name="icu"
            min="0"
            placeholder="Enter number of beds"
            required
          />
          <br />
          <br />

          <label htmlFor="ot">OT (Operating Theater):</label>
          <input
            type="number"
            id="ot"
            name="ot"
            min="0"
            placeholder="Enter number of beds"
            required
          />
          <br />
          <br />

          <label htmlFor="emergency-ward">Emergency Ward:</label>
          <input
            type="number"
            id="emergency-ward"
            name="emergency-ward"
            min="0"
            placeholder="Enter number of beds"
            required
          />
          <br />
          <br />

          <label htmlFor="upload-documents">Upload Documents:</label>
          <input
            type="file"
            id="upload-documents"
            name="documents"
            accept=".pdf,.jpg,.jpeg,.png"
            multiple
            required
          />
          <br />
          <br />

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}
