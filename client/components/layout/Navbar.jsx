
// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useAuth } from "@/hooks/useAuth";

// export default function Navbar() {
//     const { user, loading, logout } = useAuth();
//     const router = useRouter();

//     const handleLogout = async () => {
//         try {
//             await logout();
//             router.replace("/");
//         } catch (error) {
//             console.error("Logout failed:", error.message);
//         }
//     };

//     const dashboardLink =
//         user?.role === "admin"
//             ? "/admin/dashboard"
//             : "/user/dashboard";

//     return (
//         <nav className="border-b border-gray-200 bg-white">
//             <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

//                 {/* Logo */}
//                 <Link href="/" className="text-2xl font-bold text-blue-700">
//                     SupportDesk
//                 </Link>

//                 {/* Navigation */}
//                 <div className="flex items-center gap-6">

//                     <Link
//                         href="/"
//                         className="text-gray-600 hover:text-blue-600"
//                     >
//                         Home
//                     </Link>

//                     {!loading && !user && (
//                         <>
//                             <Link
//                                 href="/login"
//                                 className="text-gray-600 hover:text-blue-600"
//                             >
//                                 Login
//                             </Link>

//                             <Link
//                                 href="/register"
//                                 className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
//                             >
//                                 Get Started
//                             </Link>
//                         </>
//                     )}

//                     {!loading && user && (
//                         <>
//                             <Link
//                                 href={dashboardLink}
//                                 className="text-gray-600 hover:text-blue-600"
//                             >
//                                 Dashboard
//                             </Link>

//                             <span className="hidden text-sm text-gray-500 sm:inline">
//                                 {user.name}
//                             </span>

//                             <button
//                                 onClick={handleLogout}
//                                 className="rounded-lg bg-red-50 px-4 py-2 text-red-600 hover:bg-red-100"
//                             >
//                                 Logout
//                             </button>
//                         </>
//                     )}

//                 </div>
//             </div>
//         </nav>
//     );
// }


"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
    const { user, loading, logout } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await logout();
            router.replace("/");
        } catch (error) {
            console.error("Logout failed:", error.message);
        }
    };

    const dashboardLink =
        user?.role === "admin" ? "/admin/dashboard" : "/user/dashboard";

    return (
        <header className="sticky top-0 z-50 h-16 border-b border-slate-800/80 bg-[#090D16]/85 backdrop-blur-md">
            <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
                {/* Brand Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-white"
                >
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white shadow-inner">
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

                {/* Navigation Links */}
                <nav className="flex items-center gap-6">
                    <Link
                        href="/"
                        className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
                    >
                        Overview
                    </Link>

                    {!loading && !user && (
                        <div className="flex items-center gap-3">
                            <Link
                                href="/login"
                                className="px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                            >
                                Sign in
                            </Link>

                            <Link
                                href="/register"
                                className="rounded-md bg-white px-3.5 py-1.5 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-200"
                            >
                                Get Started
                            </Link>
                        </div>
                    )}

                    {!loading && user && (
                        <div className="flex items-center gap-4">
                            <Link
                                href={dashboardLink}
                                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
                            >
                                Dashboard
                            </Link>

                            <div className="hidden h-4 w-px bg-slate-800 sm:block" />

                            <span className="hidden text-xs font-medium text-slate-400 sm:inline">
                                {user.name}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="rounded-md border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                            >
                                Sign out
                            </button>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}