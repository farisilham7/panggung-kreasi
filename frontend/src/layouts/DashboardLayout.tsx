import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import MobileSidebar from "./components/MobileSidebar";
import Header from "./components/Header";
import { AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import PageTransition from "../components/common/PageTransition";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">

      {/* Sidebar Desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Sidebar Mobile */}
      <MobileSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main */}
      <div
        className="
          flex
          min-h-screen
          flex-col
          lg:ml-[280px]
        "
      >
        <Header
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main
  className="
    flex-1
    overflow-y-auto
    bg-background

    px-6
    py-8

    md:px-8
    lg:px-10
    xl:px-12
  "
>
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>
              <Outlet />
            </PageTransition>
          </AnimatePresence>
        </main>
      </div>

    </div>
  );
}