import React, { useState } from "react";
import "./modals.css"; // External CSS file

const Modals = () => {
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");

  const handleSave = () => {
    setMessage("✅ You are a Programmer.");
    setShowModal(false);
  };

  const handleCancel = () => {
    setMessage("❌ You are not a Programmer.");
    setShowModal(false);
  };

  return (
    <div className="container">
      <button className="open-btn" onClick={() => setShowModal(true)}>
        Click Me
      </button>

      {message && <p className="msg">{message}</p>}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()} // prevent closing on modal click
          >
            <button className="close-btn" onClick={() => setShowModal(false)}>
              &times;
            </button>
            <h2>Hey Welcome!</h2>
            <p>Are you a Programmer?</p>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={handleCancel}>
                I'm not
              </button>
              <button className="save-btn" onClick={handleSave}>
                Yes i'm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Modals;
