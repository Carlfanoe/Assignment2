import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { apiFetch } from "../api/client.js";

export function JobModels() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [allModels, setAllModels] = useState([]);
  const [selectedModelId, setSelectedModelId] = useState("");
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function getData() {
      try {
        const [jobData, modelsData] = await Promise.all([
          apiFetch(`/api/Jobs/${id}`),
          apiFetch("/api/Models"),
        ]);
        if (!ignore) {
          setJob(jobData);
          setAllModels(modelsData);
        }
      } catch (err) {
        if (!ignore) setError("Could not load data: " + err.message);
      }
    }
    getData();

    return () => {
      ignore = true;
    };
  }, [id, reload]);

  async function handleAdd(event) {
    event.preventDefault();
    if (!selectedModelId) return;
    setError("");
    try {
      await apiFetch(`/api/Jobs/${id}/model/${selectedModelId}`, { method: "POST" });
      setSelectedModelId("");
      setReload((r) => r + 1);
    } catch (err) {
      setError("Could not add model: " + err.message);
    }
  }

  async function handleRemove(modelId) {
    setError("");
    try {
      await apiFetch(`/api/Jobs/${id}/model/${modelId}`, { method: "DELETE" });
      setReload((r) => r + 1);
    } catch (err) {
      setError("Could not remove model: " + err.message);
    }
  }

  if (error && job === null) return <p>{error}</p>;
  if (job === null) return <p>Loading...</p>;

  // Only show models that are not already on the job
  const availableModels = allModels.filter(
    (m) => !job.models.some((jm) => jm.modelId === m.modelId)
  );

  return (
    <>
      <h1>Models on job: {job.customer}</h1>
      <p>
        {new Date(job.startDate).toLocaleString("da-DK")} · {job.location} · {job.days} day(s)
      </p>

      <h2>Current models</h2>
      {job.models.length === 0 ? (
        <p>No models on this job yet.</p>
      ) : (
        <ul>
          {job.models.map((m) => (
            <li key={m.modelId}>
              {m.firstName} {m.lastName}{" "}
              <button onClick={() => handleRemove(m.modelId)}>Remove</button>
            </li>
          ))}
        </ul>
      )}

      <h2>Add model</h2>
      <form onSubmit={handleAdd}>
        <select value={selectedModelId} onChange={(e) => setSelectedModelId(e.target.value)}>
          <option value="">Choose a model...</option>
          {availableModels.map((m) => (
            <option key={m.modelId} value={m.modelId}>
              {m.firstName} {m.lastName}
            </option>
          ))}
        </select>
        <button type="submit" disabled={!selectedModelId}>Add</button>
      </form>

      {error ? <p>{error}</p> : null}
      <Link to="/manager/jobs">← Back to all jobs</Link>
    </>
  );
}