import { Outlet } from "react-router";
import { ModelNavbar } from "./ModelNavbar.jsx";

export function ModelLayout() {
  return (
    <>
      <ModelNavbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
