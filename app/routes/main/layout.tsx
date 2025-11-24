import React from "react";
import { Outlet } from "react-router";
import Footer from "~/components/main/footer";
import MainNavbar from "~/components/main/navbar";

function MainLayout() {
  return (
    <div className="flex flex-col">
      <MainNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
