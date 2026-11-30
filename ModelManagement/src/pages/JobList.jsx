import {useEffect, useState} from "react";
import {Link} from "react-router";
import {apiFetch} from "../api/client.js";
import "./JobList.css";

// "2020-05-28T08:00:00+00:00" -> "10:00" (local time, with a colon)
function formatTime(dateString) {
    const date = new Date(dateString);
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return hours + ":" + minutes;
}

export function JobList() {
    const [jobs, setJobs] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        async function getJobs() {
            try {
                const data = await apiFetch("/api/Jobs");
                if (!ignore) setJobs(data);
            } catch (err) {
                if (!ignore) setError("Could not load jobs :" + err.message);
            }
        }
        getJobs();

        return () => {
            ignore = true;
        };
    }, []);

    if (error) return <p>{error}</p>;
    if (jobs == null) return <p>Loading jobs...</p>;

    return (
        <div className="job-page">
        <div className="page-header">
            <h1>All Jobs</h1>
            <Link className="create-link" to="/manager/jobs/new">+ Create new job</Link>
        </div>

        <table className="job-table">
            <thead>
                <tr>
                    <th>Customer</th>
                    <th>Start</th>
                    <th>Days</th>
                    <th>Location</th>
                    <th>Models</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {jobs.map(job => (
                    <tr key={job.jobId}>
                        <td>{job.customer}</td>
                        <td>
                            {new Date(job.startDate).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" })}
                            <span className="job-time">
                                kl. {formatTime(job.startDate)}
                            </span>
                        </td>
                        <td>{job.days}</td>
                        <td>{job.location}</td>
                        <td>
                            {job.models.length === 0
                            ? "-"
                            : job.models.map((m) => m.firstName + " " + m.lastName).join(", ")}</td>
                        <td className="job-actions">
                            <Link to={`/manager/jobs/${job.jobId}/models`}>Models</Link>
                            <Link to={`/manager/jobs/${job.jobId}/expenses`}>Expenses</Link>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
    );
}