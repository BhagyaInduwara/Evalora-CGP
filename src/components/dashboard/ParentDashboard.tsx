"use client";

export default function ParentDashboard() {
    // Mock data - will be replaced with real data later
    const childData = {
        name: "Alex Johnson",
        grade: 11,
        subjects: ["Mathematics", "Physics", "Chemistry", "English"],
        averageScore: 87,
        recentActivity: [
            { type: "quiz", subject: "Mathematics", score: 92, date: "2 hours ago" },
            { type: "paper", subject: "Physics", score: 85, date: "1 day ago" },
            { type: "note", subject: "Chemistry", action: "Viewed", date: "2 days ago" },
        ],
        teachers: [
            { name: "Dr. Sarah Williams", subject: "Mathematics", email: "teacher@evalora.com" },
            { name: "Prof. John Smith", subject: "Physics", email: "physics@evalora.com" },
        ],
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Parent Dashboard</h1>
                <p className="text-gray-600 mt-2">Monitor your child's academic progress</p>
            </div>

            {/* Child Overview */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Child Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <p className="text-sm text-gray-600">Name</p>
                        <p className="text-lg font-semibold text-gray-900">{childData.name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Grade</p>
                        <p className="text-lg font-semibold text-gray-900">Grade {childData.grade}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Average Score</p>
                        <p className="text-lg font-semibold text-green-600">{childData.averageScore}%</p>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        {childData.recentActivity.map((activity, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-4">
                                    <div className={`p-2 rounded-lg ${activity.type === 'quiz' ? 'bg-purple-100' :
                                            activity.type === 'paper' ? 'bg-blue-100' : 'bg-green-100'
                                        }`}>
                                        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{activity.subject}</p>
                                        <p className="text-sm text-gray-600">
                                            {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                                            {activity.score && ` - Score: ${activity.score}%`}
                                            {activity.action && ` - ${activity.action}`}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-500">{activity.date}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Teachers Contact */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">Teachers</h2>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        {childData.teachers.map((teacher, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-4">
                                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-semibold text-lg">
                                        {teacher.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{teacher.name}</p>
                                        <p className="text-sm text-gray-600">{teacher.subject}</p>
                                    </div>
                                </div>
                                <a
                                    href={`mailto:${teacher.email}`}
                                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                                >
                                    Contact
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
