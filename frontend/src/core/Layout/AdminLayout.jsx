import React, { useState } from "react";
import AdminNavbar from "../component/AdminNavbar";
import AdminSidebar from "../component/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-[#060913] text-slate-100 lg:flex relative selection:bg-indigo-500 selection:text-white">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[480px] h-[480px] rounded-full bg-indigo-600/15 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-purple-600/15 blur-[130px]" />
        <div className="absolute top-1/2 -right-20 w-[360px] h-[360px] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col h-screen relative z-10">
        {/* Fixed Navbar */}
        <div className="shrink-0">
          <AdminNavbar onMenuClick={() => setSidebarOpen(true)} />
        </div>

        {/* Only Main Content Scrolls */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;