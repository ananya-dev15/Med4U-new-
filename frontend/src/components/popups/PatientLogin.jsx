import React from "react";

export default function PatientLogin({
  visible,
  onClose,
  onLoginSuccess,
  onOpenSignup,
}) {
  if (!visible) return null;

  return (
    <div className="popup-form-container">
      <div className="popup-form">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <h2>Login In</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLoginSuccess();
          }}
        >
          <input type="email" placeholder="Your Email" required />
          <input type="password" placeholder="Your Password" required />
          <p>
            Don&apos;t have an account?{" "}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onOpenSignup();
              }}
            >
              Sign Up
            </a>
          </p>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}
