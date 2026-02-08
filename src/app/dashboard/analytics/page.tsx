import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";

export default async function AnalyticsPage() {
    const user = await getCurrentUser();

    if (!user || (user.role !== "TEACHER" && user.role !== "ADMIN")) {
        redirect("/dashboard");
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
                <p className="text-gray-600 mt-2">View class performance, subject analytics, and identify at-risk students</p>
            </div>

            {/* Placeholder */}
            <div className="bg-white rounded-xl shadow-sm p-12 border border-gray-100 text-center">
                <div className="bg-blue-100 p-4 rounded-full w-fit mx-auto mb-4">
                    <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Analytics Dashboard</h2>
                <p className="text-gray-600">
                    Detailed analytics including class overview, subject performance, and at-risk student identification will be displayed here.
                </p>
            </div>
        </div>
    );
}
