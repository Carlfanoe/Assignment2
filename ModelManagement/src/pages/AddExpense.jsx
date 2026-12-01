import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { jwtDecode } from "jwt-decode";
import { apiFetch } from "../api/client.js";
import "./Form.css";

// Henter modelId fra login-token'en
function getModelId() {
    const token = localStorage.getItem("token");
    if (!token) return null;
    const decoded = jwtDecode(token);
    return Number(decoded.ModelId ?? decoded.modelId);
}

export function AddExpense() {
    const { id } = useParams(); // jobId fra URL'en
    const navigate = useNavigate();

    const [date, setDate] = useState("");
    const [text, setText] = useState("");
    const [amount, setAmount] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const expense = {
            modelId: getModelId(),
            jobId: Number(id),
            date: new Date(date).toISOString(),
            text: text,
            amount: Number(amount),
        };

        try {
            await apiFetch("/api/Expenses", {
                method: "POST",
                body: JSON.stringify(expense),
            });
            alert("Udgiften er tilføjet");
            navigate("/model/jobs");
        } catch (err) {
            setError("Kunne ikke gemme udgiften: " + err.message);
        }
    }

    return (
        <main className="form-page">
            <h1>Tilføj udgift til job {id}</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Dato</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </div>
                <div>
                    <label>Beskrivelse</label>
                    <input type="text" value={text} onChange={(e) => setText(e.target.value)} required />
                </div>
                <div>
                    <label>Beløb (kr.)</label>
                    <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required />
                </div>
                <button type="submit">Gem udgift</button>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </main>
    );
}