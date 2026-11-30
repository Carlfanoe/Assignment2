import { useEffect, useState } from "react";
import { Link } from "react-router";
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

            {jobs.length === 0 ? (
                <p>Du har ingen jobs endnu.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Kunde</th>
                            <th>Startdato</th>
                            <th>Dage</th>
                            <th>Sted</th>
                            <th>Kommentarer</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {jobs.map((job) => (
                            <tr key={job.jobId}>
                                <td>{job.customer}</td>
                                <td>{new Date(job.startDate).toLocaleDateString("da-DK")}</td>
                                <td>{job.days}</td>
                                <td>{job.location}</td>
                                <td>{job.comments}</td>
                                <td>
                                    <Link to={`/model/jobs/${job.jobId}/expenses/new`}>
                                        Tilføj udgift
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </main>
    );
}