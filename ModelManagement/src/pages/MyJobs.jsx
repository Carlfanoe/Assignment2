import { useEffect, useState } from "react";
import { apiFetch } from "../api/client.js";

export function MyJobs() {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        async function loadJobs() {
            try {
                const data = await apiFetch("/api/Jobs");
                setJobs(data);
            } catch (err) {
                console.error(err);
            }
        }

        loadJobs();
    }, []);

    return (
        <main>
            <h1>My Jobs</h1>
            <ul>
                {jobs.map((job) => (
                    <li key={job.id}>
                        {job.customer}
                    </li>
                ))}
            </ul>
        </main>
    );
}