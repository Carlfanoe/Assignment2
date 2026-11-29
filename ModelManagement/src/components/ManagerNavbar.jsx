import { NavLink } from "react-router";
import { LogoutButton } from "./LogoutButton.jsx";
import "./Navbar.css";

export function ManagerNavbar() {
  return (
    <nav>
      <NavLink to="/manager/jobs">Jobs</NavLink>
      <NavLink to="/manager/models/new">Create model</NavLink>
      <NavLink to="/manager/managers/new">Create manager</NavLink>
      <LogoutButton />
    </nav>
  );
}
