import { useState } from "react";
import { apiFetch } from "../api/client.js";

export function CreateModel() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    return (
        <main>
            <h1>Create Model</h1>
        </main>
    );
}