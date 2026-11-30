import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { apiFetch } from "../api/client.js";

export function JobExpenses() {
    const { id } = useParams(); // jobId fra URL'en
    const [expenses, setExpenses] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadExpenses() {
            try {
                const data = await apiFetch("/api/Expenses");
                // Vis kun udgifter for det valgte job
                setExpenses(data.filter((e) => e.jobId === Number(id)));
            } catch (err) {
                setError("Kunne ikke hente udgifter: " + err.message);
            }
        }
        loadExpenses();
    }, [id]);

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    return (
        <main>
            <h1>Udgifter for job {id}</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}

            {expenses.length === 0 ? (
                <p>Der er ingen udgifter på dette job.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Dato</th>
                            <th>Model</th>
                            <th>Beskrivelse</th>
                            <th>Beløb</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map((e) => (
                            <tr key={e.expenseId}>
                                <td>{new Date(e.date).toLocaleDateString("da-DK")}</td>
                                <td>{e.modelId}</td>
                                <td>{e.text}</td>
                                <td>{e.amount} kr.</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <p><strong>Total: {total} kr.</strong></p>
            <Link to="/manager/jobs">Tilbage til jobs</Link>
        </main>
    );
}