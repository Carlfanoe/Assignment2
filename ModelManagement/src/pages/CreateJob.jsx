import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { apiFetch } from "../api/client.js";
import "./JobList.css";
import "./CreateJob.css";

const initialForm = {
  customer: "",
  startDate: "",
  days: 1,
  location: "",
  comments: "",
};

export function CreateJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await apiFetch("/api/Jobs", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          days: Number(form.days),
          startDate: new Date(form.startDate).toISOString(),
        }),
      });
      navigate("/manager/jobs");
    } catch (err) {
      setError("Could not create job: " + err.message);
    }
  }

  return (
    <div className="job-page">
      <h1>Create new job</h1>
      <form className="job-form" onSubmit={handleSubmit}>
        <label>
          Customer
          <input name="customer" value={form.customer} onChange={handleChange} required />
        </label>
        <div className="form-row">
          <label>
            Start date
            <input
              type="datetime-local"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              required
            />
          </label>
          <label className="days">
            Days
            <input
              type="number"
              min="1"
              name="days"
              value={form.days}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <label>
          Location
          <input name="location" value={form.location} onChange={handleChange} required />
        </label>
        <label>
          Comments
          <textarea name="comments" value={form.comments} onChange={handleChange} />
        </label>
        <div className="form-actions">
          <button type="submit">Create job</button>
          <Link to="/manager/jobs">Cancel</Link>
        </div>
      </form>
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}