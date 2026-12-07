
// "use client";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useAuth } from "@/context/AuthContext";

// const adminLinks = [
//   { label: "Dashboard", href: "/admin/dashboard", icon: "📊" },
//   { label: "All Tickets", href: "/admin/tickets", icon: "🎫" },
// ];

// const userLinks = [
//   { label: "Dashboard", href: "/user/dashboard", icon: "📊" },
//   { label: "My Tickets", href: "/user/tickets", icon: "🎫" },
//   { label: "Create Ticket", href: "/user/tickets/create", icon: "➕" },
// ];

// export default function Sidebar({ role, mobileOpen, setMobileOpen }) {
//   const pathname = usePathname();
//   const router = useRouter();
//   const { user, logout } = useAuth();

//   const links = role === "admin" ? adminLinks : userLinks;

//   async function handleLogout() {
//     try {
//       await logout();
//       router.replace("/login");
//     } catch (error) {
//       console.error("Logout failed:", error);
//     }
//   }

//   return (
//     <>
//       {mobileOpen && (
//         <div
//           className="fixed inset-0 z-40 bg-black/50 lg:hidden"
//           onClick={() => setMobileOpen(false)}
//         />
//       )}

//       <aside
//         className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col
//         border-r border-gray-200 bg-white transition-transform
//         lg:translate-x-0
//         ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <div className="flex h-16 items-center border-b px-6">
//           <Link
//             href={role === "admin" ? "/admin/dashboard" : "/user/dashboard"}
//             className="text-xl font-bold text-blue-600"
//           >
//             SupportDesk
//           </Link>
//         </div>

//         <div className="border-b px-5 py-5">
//           <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
//             Signed in as
//           </p>
//           <p className="mt-1 font-semibold text-gray-800">
//             {user?.name || "User"}
//           </p>
//           <p className="text-sm capitalize text-gray-500">{role}</p>
//         </div>

//         <nav className="flex-1 space-y-2 overflow-y-auto p-4">
//           <p className="mb-3 px-3 text-xs font-semibold uppercase text-gray-400">
//             Menu
//           </p>

//           {links.map((link) => {
//             const active = pathname === link.href;

//             return (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setMobileOpen(false)}
//                 className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition
//                   ${
//                     active
//                       ? "bg-blue-50 text-blue-700"
//                       : "text-gray-600 hover:bg-gray-100"
//                   }`}
//               >
//                 <span>{link.icon}</span>
//                 {link.label}
//               </Link>
//             );
//           })}
//         </nav>

//         <div className="border-t p-4">
//           <button
//             onClick={handleLogout}
//             className="w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50"
//           >
//             ↪ Sign Out
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// }


"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function DashboardIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 12a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z"
      />
    </svg>
  );
}

function TicketIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
      />
    </svg>
  );
}

function PlusIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}

function LogoutIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
      />
    </svg>
  );
}

const adminLinks = [
  { label: "Dashboard", href: "/admin/dashboard", icon: DashboardIcon },
  { label: "All Tickets", href: "/admin/tickets", icon: TicketIcon },
];

const userLinks = [
  { label: "Dashboard", href: "/user/dashboard", icon: DashboardIcon },
  { label: "My Tickets", href: "/user/tickets", icon: TicketIcon },
  { label: "Create Ticket", href: "/user/tickets/create", icon: PlusIcon },
];

export default function Sidebar({ role, mobileOpen, setMobileOpen }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const links = role === "admin" ? adminLinks : userLinks;

  async function handleLogout() {
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col
        border-r border-slate-800/80 bg-[#0B101B] text-slate-100 transition-transform duration-200
        lg:translate-x-0
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Brand Header (matches 64px top bar height) */}
        <div className="flex h-16 items-center border-b border-slate-800/80 px-5">
          <Link
            href={role === "admin" ? "/admin/dashboard" : "/user/dashboard"}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </span>
            <span>SupportDesk</span>
          </Link>
        </div>

        {/* User Session Info */}
        <div className="border-b border-slate-800/80 px-5 py-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Signed in as
          </p>
          <p className="mt-1.5 truncate text-sm font-medium text-slate-100">
            {user?.name || "User"}
          </p>
          <span className="mt-1.5 inline-flex items-center rounded border border-slate-800 bg-slate-900 px-2 py-0.5 text-[11px] font-medium capitalize text-slate-400">
            {role}
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Navigation
          </p>

          {links.map((link) => {
            const Icon = link.icon;
            const active =
              pathname === link.href ||
              (link.href !== "/admin/dashboard" &&
                link.href !== "/user/dashboard" &&
                pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${active
                    ? "border border-blue-500/20 bg-blue-500/10 text-blue-400"
                    : "border border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                  }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${active ? "text-blue-400" : "text-slate-500"
                    }`}
                />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Action */}
        <div className="border-t border-slate-800/80 p-3">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
          >
            <LogoutIcon className="h-4 w-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}