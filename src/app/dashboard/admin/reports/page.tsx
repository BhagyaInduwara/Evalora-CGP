import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";

export default async function AdminReportsPage() {
    const user = await getCurrentUser();

    if (!user || user.role !== "ADMIN") {
        redirect("/dashboard");
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">System Reports</h1>
                <p className="text-gray-600 mt-2">View detailed analytics and generate reports</p>
            </div>

            {/* Report Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">User Activity Report</h3>
                    <p className="text-gray-600 mb-4">Track user engagement and activity patterns</p>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition">
                        Generate Report
                    </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Report</h3>
                    <p className="text-gray-600 mb-4">Analyze student performance across subjects</p>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition">
                        Generate Report
                    </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Usage Report</h3>
                    <p className="text-gray-600 mb-4">See which content is most accessed</p>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition">
                        Generate Report
                    </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health Report</h3>
                    <p className="text-gray-600 mb-4">Monitor system performance and uptime</p>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition">
                        Generate Report
                    </button>
                </div>
            </div>
        </div>
    );
}
