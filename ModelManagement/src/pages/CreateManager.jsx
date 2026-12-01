import { useState } from "react";
import { apiFetch } from "../api/client.js";
import "./Form.css";

export function CreateManager() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            await apiFetch("/api/Managers", {
                method: "POST",
                body: JSON.stringify({
                    firstName,
                    lastName,
                    email,
                    password
                }),
            });

            setMessage("Manager created");

            setFirstName("");
            setLastName("");
            setEmail("");
            setPassword("");
        } catch (err) {
            setMessage(err.message);
        }
    }

    return (
        <main className="form-page">
            <h1>Create Manager</h1>

            <form onSubmit={handleSubmit}>
                <label>
                    First Name
                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Last Name
                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                    />
                </label>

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

                <button type="submit">
                    Create Manager
                </button>
            </form>

            {message && <p>{message}</p>}
        </main>
    );
}