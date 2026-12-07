"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import { useAuth } from "@/context/AuthContext";

export default function DashboardLayout({ children, role }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 selection:bg-blue-500/30">
      <Sidebar
        role={role}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-[#090D16]/90 px-5 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white lg:hidden"
              aria-label="Open sidebar"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            <h1 className="text-sm font-semibold tracking-tight text-white sm:text-base">
              {role === "admin" ? "Admin Panel" : "User Portal"}
            </h1>
          </div>

          <div className="text-xs text-slate-400 sm:text-sm">
            Welcome,{" "}
            <span className="font-medium text-slate-200">
              {user?.name || "User"}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 bg-[#090D16] p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}