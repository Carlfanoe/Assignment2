import { useState } from "react";
import { useNavigate } from "react-router";
import { apiFetch } from "../api/client.js";
import {jwtDecode} from "jwt-decode";

const ROLE_CLAIM = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";


export function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    setError("");

    try {
      // 1. Send email + password to the backend
      const token = await apiFetch("/api/account/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      // 2. Save the token
      localStorage.setItem("token", token);
      const decoded = jwtDecode(token);
      const role = decoded[ROLE_CLAIM]; 

      if (role === "Manager") {
        navigate("/manager/jobs");
      } else {
        navigate("/model/jobs");
      }

    } catch (err) {
      setError("Login failed: " + err.message);
    }
  }

  return (
    <main>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit">Log in</button>
      </form>
      {error ? <p>{error}</p> : null}
    </main>
  );
}