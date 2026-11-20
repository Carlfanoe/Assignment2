import { useNavigate } from "react-router";

// Temporary login: no form or API yet, just pick a role.
export function Login() {
  const navigate = useNavigate();

  return (
    <main>
      <h1>Login</h1>
      <button onClick={() => navigate("/manager/jobs")}>Log in as manager</button>
      <button onClick={() => navigate("/model/jobs")}>Log in as model</button>
    </main>
  );
}
