import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";

export default async function UploadPage() {
    const user = await getCurrentUser();

    if (!user || (user.role !== "TEACHER" && user.role !== "ADMIN")) {
        redirect("/dashboard");
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Upload Content</h1>
                <p className="text-gray-600 mt-2">Upload notes, papers, and quizzes for your students</p>
            </div>

            {/* Upload Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Upload Notes */}
                <a
                    href="/dashboard/upload/notes"
                    className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition group border border-gray-100"
                >
                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Notes</h3>
                        <p className="text-gray-600 text-sm">Share study materials and notes with your students</p>
                    </div>
                </a>

                {/* Upload Papers */}
                <a
                    href="/dashboard/upload/papers"
                    className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition group border border-gray-100"
                >
                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Papers</h3>
                        <p className="text-gray-600 text-sm">Create and upload past papers and model papers</p>
                    </div>
                </a>

                {/* Upload Quizzes */}
                <a
                    href="/dashboard/upload/quizzes"
                    className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition group border border-gray-100"
                >
                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Quizzes</h3>
                        <p className="text-gray-600 text-sm">Create quizzes to test student knowledge</p>
                    </div>
                </a>
            </div>

            {/* Admin Info Box */}
            {user.role === "ADMIN" && (
                <div className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-purple-900 mb-2">Admin Upload Privileges</h3>
                            <p className="text-purple-800 mb-3">
                                As an admin, you have special upload capabilities:
                            </p>
                            <ul className="space-y-2 text-purple-800">
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>Public Content:</strong> Check "Make this public" to make content visible to ALL students, regardless of teacher assignments</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>System-wide Resources:</strong> Perfect for general study materials, official past papers, and reference content</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>Teacher Content:</strong> Leave unchecked to upload content that only specific students (via teacher relationships) can access</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
