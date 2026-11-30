import { apiFetch } from "../api/client.js";
import { useState } from "react";

export function CreateModel() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");
    const [phoneNo, setPhoneNo] = useState("");
    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");

    async function handleSubmit(event) {
    event.preventDefault();

   try {

        await apiFetch("/api/Models", {
            method: "POST",
            body: JSON.stringify({
                firstName,
                lastName,
                email,
                password,
                phoneNo,
                city,
                country
            }),
        });

        console.log("Model created");

    } catch (err) {

    }
}

    return (
       <main>
    <h1>Create Model</h1>

    <form onSubmit={handleSubmit}>
        <label>
            First Name
            <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
            />
        </label>

        <label>
            Last Name
            <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
            />
        </label>

        <label>
            Email
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
        </label>

        <label>
            Password
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
        </label>

        <label>
            Phone
            <input
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
            />
        </label>

        <label>
            City
            <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
        </label>

        <label>
            Country
            <input
                value={country}
                onChange={(e) => setCountry(e.target.value)}
            />
        </label>

        <button type="submit">
            Create Model
        </button>
    </form>
</main>
    );
}