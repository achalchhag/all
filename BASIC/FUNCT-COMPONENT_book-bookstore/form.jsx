import { useState } from "react";
import "./App.css"
 
function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
 
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
 
  
  const [submitted, setSubmitted] = useState(false);
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    
    setNameError("");
    setEmailError("");
    setPasswordError("");
 
    let isValid = true;
 

    if (name === "") {
      setNameError("Name is required");
      isValid = false;
    }
 

    if (!email.includes("@")) {
      setEmailError("Email format is invalid");
      isValid = false;
    }

    if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      isValid = false;
    }
 
    if (isValid) {
      setSubmitted(true);
    }
  };
 
  return (
<div style={{ maxWidth: "400px", margin: "30px auto" }}>
<h2>User Form</h2>
 
      <form onSubmit={handleSubmit}>
<div>
<input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
<p style={{ color: "red" }}>{nameError}</p>
</div>
 
        <div>
<input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
<p style={{ color: "red" }}>{emailError}</p>
</div>
 
        <div>
<input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
<p style={{ color: "red" }}>{passwordError}</p>
</div>
 
        <button type="submit">Submit</button>
</form>
 
      {submitted && (
<div style={{ marginTop: "20px" }}>
<h3>Submitted Data</h3>
<p>Name: {name}</p>
<p>Email: {email}</p>
</div>
      )}
</div>
  );
}
 
export default form;
