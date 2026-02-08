import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";

export default async function ReviewFlaggedPage() {
    const user = await getCurrentUser();

    if (!user || (user.role !== "TEACHER" && user.role !== "ADMIN")) {
        redirect("/dashboard");
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Review Flagged Answers</h1>
                <p className="text-gray-600 mt-2">Review student answers that have been flagged for manual grading</p>
            </div>

            {/* Placeholder */}
            <div className="bg-white rounded-xl shadow-sm p-12 border border-gray-100 text-center">
                <div className="bg-orange-100 p-4 rounded-full w-fit mx-auto mb-4">
                    <svg className="w-12 h-12 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                    </svg>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Flagged Answers</h2>
                <p className="text-gray-600">
                    When students flag answers for review, they will appear here for you to manually grade.
                </p>
            </div>
        </div>
    );
}
