import { apiFetch } from "../api/client.js";
import { useState } from "react";
import "./Form.css";

const emptyForm = {
    firstName: "", lastName: "", email: "", password: "", phoneNo: "",
    addressLine1: "", addressLine2: "", zip: "", city: "", country: "",
    nationality: "", birthDate: "", height: "", shoeSize: "",
    hairColor: "", eyeColor: "", comments: "",
};

export function CreateModel() {
    const [form, setForm] = useState(emptyForm);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    function update(field, value) {
        setForm({ ...form, [field]: value });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setError("");

        try {
            await apiFetch("/api/Models", {
                method: "POST",
                              body: JSON.stringify({
                    ...form,
                    birthDate: new Date(form.birthDate).toISOString(),
                }),
            });
            setMessage(`Modellen ${form.firstName} ${form.lastName} er oprettet`);
            setForm(emptyForm);
        } catch (err) {
            setError("Kunne ikke oprette modellen: " + err.message);
        }
    }

    function field(label, name, type = "text") {
        return (
            <label>
                {label}
                <input
                    type={type}
                    value={form[name]}
                    onChange={(e) => update(name, e.target.value)}
                />
            </label>
        );
    }

    return (
        <main className="form-page">
            <h1>Create Model</h1>
            <form onSubmit={handleSubmit}>
                {field("First Name", "firstName")}
                {field("Last Name", "lastName")}
                {field("Email", "email", "email")}
                {field("Password", "password", "password")}
                {field("Phone", "phoneNo")}
                {field("Address", "addressLine1")}
                {field("Address line 2", "addressLine2")}
                {field("Zip", "zip")}
                {field("City", "city")}
                {field("Country", "country")}
                {field("Nationality", "nationality")}
                {field("Birth Date", "birthDate", "date")}
                {field("Height", "height", "number")}
                {field("Shoe Size", "shoeSize", "number")}
                {field("Hair Color", "hairColor")}
                {field("Eye Color", "eyeColor")}
                {field("Comments", "comments")}
                <button type="submit">Create Model</button>
            </form>
            {message && <p style={{ color: "lightgreen" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </main>
    );
}