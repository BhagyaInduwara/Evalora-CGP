import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar userName={user.name} userRole={user.role} />
            <main>{children}</main>
        </div>
    );
}
