import React from "react";

export default function RegisterDropdown({
  isOpen,
  onToggle,
  onOpenPatient,
  onOpenDoctor,
}) {
  return (
    <div className="registeration">
      <div className="dropdown">
        <button className="dropdown-button" onClick={onToggle}>
          Click here to register
        </button>
        <div
          className="dropdown-content"
          style={{ display: isOpen ? "block" : "none" }}
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onOpenPatient();
            }}
          >
            For Patients
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onOpenDoctor();
            }}
          >
            For Doctors
          </a>
        </div>
      </div>
    </div>
  );
}
