import { Navigate, Outlet } from "react-router";
import { jwtDecode } from "jwt-decode";
import { ManagerNavbar } from "./ManagerNavbar.jsx";

const ROLE_CLAIM = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";

export function ManagerLayout() {
  const token = localStorage.getItem("token");

  // if not logged in as manager, then redirect to login.
  if (!token || jwtDecode(token)[ROLE_CLAIM] !== "Manager") {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <ManagerNavbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}