import { useNavigate } from "react-router";

export function LogoutButton() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <button className="logout" onClick={handleLogout}>
      Logout
    </button>
  );
}
