import React from "react";
import { Outlet } from "react-router";

function DashboardLayout() {
  return (
    <div className="flex w-screen h-screen">
      <div className="border-r w-[200px] h-full">Sidebar</div>
      <main className="flex-1">
        <div className="">Navbar</div>
        <div className="">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
