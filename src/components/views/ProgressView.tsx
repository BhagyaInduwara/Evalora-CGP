import { StudentProfile } from "@/lib/types";

export default function ProgressView({ data }: { data?: StudentProfile }) {
    // Provide default data if not passed
    const studentData = data || {
        name: "Student",
        grade: 11,
        subjects: ["Mathematics", "Physics", "Chemistry", "English"],
        recentScores: [85, 92, 78, 88],
        achievements: [],
        upcomingQuizzes: []
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Your Progress</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-6">Performance Over Time</h3>
                    <div className="h-64 flex items-end justify-between space-x-2">
                        {studentData.recentScores.map((score, index) => (
                            <div key={index} className="flex-1 flex flex-col items-center">
                                <div
                                    className="w-full bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-lg transition-all"
                                    style={{ height: `${score}%` }}
                                ></div>
                                <div className="text-xs text-gray-600 mt-2">Week {index + 1}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-6">Subject Breakdown</h3>
                    <div className="space-y-4">
                        {studentData.subjects.map((subject, index) => (
                            <div key={subject}>
                                <div className="flex justify-between mb-2">
                                    <span className="font-medium text-gray-700">{subject}</span>
                                    <span className="text-purple-600 font-semibold">
                                        {studentData.recentScores[index]}%
                                    </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-purple-600 h-2 rounded-full"
                                            style={{ width: `${studentData.recentScores[index]}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
