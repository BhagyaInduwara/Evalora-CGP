"use client";

import { useState } from "react";

interface UserStats {
    totalStudents: number;
    totalTeachers: number;
    totalParents: number;
    totalAdmins: number;
    activeUsers: number;
    pendingVerifications: number;
}

interface ContentStats {
    totalNotes: number;
    totalPapers: number;
    totalQuizzes: number;
    pendingReviews: number;
}

export default function AdminDashboard() {
    // Mock data - will be replaced with real data from database
    const [userStats] = useState<UserStats>({
        totalStudents: 156,
        totalTeachers: 12,
        totalParents: 89,
        totalAdmins: 3,
        activeUsers: 234,
        pendingVerifications: 8,
    });

    const [contentStats] = useState<ContentStats>({
        totalNotes: 342,
        totalPapers: 128,
        totalQuizzes: 215,
        pendingReviews: 5,
    });

    const recentActivity = [
        { user: "John Doe", action: "Registered as Student", time: "2 minutes ago", type: "user" },
        { user: "Dr. Sarah Williams", action: "Uploaded new paper", time: "15 minutes ago", type: "content" },
        { user: "Emma Davis", action: "Completed quiz", time: "1 hour ago", type: "activity" },
        { user: "Admin", action: "Verified 3 users", time: "2 hours ago", type: "admin" },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600 mt-2">System overview and management</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <a
                    href="/dashboard/admin/users"
                    className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition group"
                >
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold">Manage Users</h3>
                        <svg className="w-6 h-6 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                    <p className="text-purple-100 text-sm">Add, edit, or remove users</p>
                </a>

                <a
                    href="/dashboard/upload"
                    className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition group"
                >
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold">Upload Content</h3>
                        <svg className="w-6 h-6 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <p className="text-green-100 text-sm">Upload public content for all students</p>
                </a>

                <a
                    href="/dashboard/admin/content"
                    className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition group"
                >
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold">Content Review</h3>
                        <svg className="w-6 h-6 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <p className="text-blue-100 text-sm">Moderate uploaded content</p>
                </a>

                <a
                    href="/dashboard/admin/reports"
                    className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition group"
                >
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold">Reports</h3>
                        <svg className="w-6 h-6 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                    <p className="text-green-100 text-sm">View system analytics</p>
                </a>

                <a
                    href="/dashboard/admin/settings"
                    className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition group"
                >
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold">Settings</h3>
                        <svg className="w-6 h-6 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <p className="text-orange-100 text-sm">System configuration</p>
                </a>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {/* User Statistics */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">User Statistics</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Students</span>
                            <span className="font-semibold text-purple-600">{userStats.totalStudents}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Teachers</span>
                            <span className="font-semibold text-blue-600">{userStats.totalTeachers}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Parents</span>
                            <span className="font-semibold text-green-600">{userStats.totalParents}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Admins</span>
                            <span className="font-semibold text-orange-600">{userStats.totalAdmins}</span>
                        </div>
                        <div className="pt-3 border-t border-gray-200">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-900 font-medium">Total Active</span>
                                <span className="font-bold text-gray-900">{userStats.activeUsers}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Statistics */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Statistics</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Notes</span>
                            <span className="font-semibold text-blue-600">{contentStats.totalNotes}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Papers</span>
                            <span className="font-semibold text-purple-600">{contentStats.totalPapers}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Quizzes</span>
                            <span className="font-semibold text-green-600">{contentStats.totalQuizzes}</span>
                        </div>
                        <div className="pt-3 border-t border-gray-200">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-900 font-medium">Pending Reviews</span>
                                <span className="font-bold text-orange-600">{contentStats.pendingReviews}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* System Health */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-600 text-sm">Server Status</span>
                                <span className="text-green-600 font-semibold text-sm">Online</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: "100%" }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-600 text-sm">Database</span>
                                <span className="text-green-600 font-semibold text-sm">Healthy</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: "98%" }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-600 text-sm">Storage</span>
                                <span className="text-blue-600 font-semibold text-sm">45% Used</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "45%" }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        {recentActivity.map((activity, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                <div className="flex items-center space-x-4">
                                    <div className={`p-2 rounded-lg ${activity.type === 'user' ? 'bg-purple-100' :
                                        activity.type === 'content' ? 'bg-blue-100' :
                                            activity.type === 'activity' ? 'bg-green-100' : 'bg-orange-100'
                                        }`}>
                                        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{activity.user}</p>
                                        <p className="text-sm text-gray-600">{activity.action}</p>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-500">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
