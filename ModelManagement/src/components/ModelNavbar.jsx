import { NavLink } from "react-router";
import { LogoutButton } from "./LogoutButton.jsx";
import "./Navbar.css";

export function ModelNavbar() {
  return (
    <nav>
      <NavLink to="/model/jobs">My jobs</NavLink>
      <LogoutButton />
    </nav>
  );
}
