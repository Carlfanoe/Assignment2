
const BASE_URL = "http://localhost:8080";

export async function apiFetch(path, options = {}) {

  // 1. Headers. Add the token only if we have one. And NOT before login
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = "Bearer " + token;
  }

  // 2. Send the request with token
  const response = await fetch(BASE_URL + path, { ...options, headers });

  // 3. Error check
    if (!response.ok) {
    const errorText = await response.text();
    throw new Error(response.status + " " + response.statusText + " " + errorText);
  }

  // 4. Read the answer: JSON if possible, otherwise plain text
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
