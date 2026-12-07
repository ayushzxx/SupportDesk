
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function AdminLayout({ children }) {
    return (
        <ProtectedRoute role="admin">
            <DashboardLayout role="admin">
                {children}
            </DashboardLayout>
        </ProtectedRoute>
    );
}
