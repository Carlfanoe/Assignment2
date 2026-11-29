import { Navigate, Outlet } from "react-router";
import { jwtDecode } from "jwt-decode";
import { ModelNavbar } from "./ModelNavbar.jsx";

const ROLE_CLAIM = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";

export function ModelLayout() {
  const token = localStorage.getItem("token");

  // if not logged in as model, then redirect to login.
  if (!token || jwtDecode(token)[ROLE_CLAIM] !== "Model") {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <ModelNavbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}