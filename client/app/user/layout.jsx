
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function UserLayout({ children }) {
    return (
        <ProtectedRoute role="user">
            <DashboardLayout role="user">
                {children}
            </DashboardLayout>
        </ProtectedRoute>
    );
}


// import ProtectedRoute from "@/components/auth/ProtectedRoute";
// import DashboardLayout from "@/components/layout/DashboardLayout";

// export default function UserLayout({ children }) {
//     return (
//         <div className="min-h-screen bg-[#090D16] text-slate-100">
//             <ProtectedRoute role="user">
//                 <DashboardLayout role="user">
//                     {children}
//                 </DashboardLayout>
//             </ProtectedRoute>
//         </div>
//     );
// }