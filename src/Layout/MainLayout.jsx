import React from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router";

const MainLayout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
        {children ? children : <Outlet />}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
