import React, { useState, useEffect } from "react";

function UserStorage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("user");

    if (data) {
      const user = JSON.parse(data);
      setName(user.name);
      setEmail(user.email);
    }
  }, []);

  const saveData = () => {
    const user = { name, email };
    localStorage.setItem("user", JSON.stringify(user));
  };

  return (
    <main className="storage-page">
      <section className="storage-card">
        <div className="storage-header">
          <div className="storage-copy">
            <p className="storage-kicker">Local Storage Demo</p>
            <h1>User Details</h1>
            <p className="storage-subtitle">
              Save the profile in the browser and restore it automatically when
              the page opens.
            </p>
          </div>

          <div className="storage-badge">Browser Storage</div>
        </div>

        <div className="storage-layout">
          <div className="storage-form-panel">
            <h2>Update Details</h2>
            <div className="storage-form">
              <label className="storage-field">
                <span>Name</span>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="storage-field">
                <span>Email</span>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <button className="storage-button" onClick={saveData}>
                Save Details
              </button>
            </div>
          </div>

          <div className="storage-preview">
            <h2>Stored Preview</h2>
            <div className="preview-row">
              <span>Name</span>
              <strong>{name || "Not saved yet"}</strong>
            </div>
            <div className="preview-row">
              <span>Email</span>
              <strong>{email || "Not saved yet"}</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default UserStorage;
