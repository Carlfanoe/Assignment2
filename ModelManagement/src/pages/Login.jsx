import { useNavigate } from "react-router";

// Temporary login: no form or API yet, just pick a role.
export function Login() {
  const navigate = useNavigate();

  // Save the role in localStorage, then go to that role's jobs page.
  function handleLogin(role) {
    localStorage.setItem("role", role);
    navigate("/" + role + "/jobs");
  }

  return (
    <main>
      <h1>Login</h1>
      <button onClick={() => handleLogin("manager")}>Log in as manager</button>
      <button onClick={() => handleLogin("model")}>Log in as model</button>
    </main>
  );
}
