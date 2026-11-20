import { Outlet } from "react-router";
import { ManagerNavbar } from "./ManagerNavbar.jsx";

export function ManagerLayout() {
  return (
    <>
      <ManagerNavbar />
      <main>
        {/* The current child route (e.g. /manager/jobs) renders here */}
        <Outlet />
      </main>
    </>
  );
}
