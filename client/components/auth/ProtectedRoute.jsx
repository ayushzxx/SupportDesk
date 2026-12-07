
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function ProtectedRoute({ children, role }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (loading) return;

        if (!user) {
            router.replace("/login");
            return;
        }

        if (user.role !== role) {
            router.replace(
                user.role === "admin"
                    ? "/admin/dashboard"
                    : "/user/dashboard"
            );
        }
    }, [user, loading, role, router]);

    if (loading || !user || user.role !== role) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                <p className="text-gray-500">Checking authentication...</p>
            </main>
        );
    }

    return children;
}
