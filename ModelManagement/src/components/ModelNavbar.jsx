import { NavLink } from "react-router";
import "./Navbar.css";

export function ModelNavbar() {
  return (
    <nav>
      <NavLink to="/model/jobs">My jobs</NavLink>
      <NavLink to="/login">Logout</NavLink>
    </nav>
  );
}
