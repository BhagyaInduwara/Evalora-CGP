import { StudentProfile } from "@/lib/types";
import StatsCard from "./StatsCard";

export default function StudentDashboard({ data }: { data: StudentProfile }) {
    const averageScore = Math.round(
        data.recentScores.reduce((a, b) => a + b, 0) / data.recentScores.length
    );

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Student Dashboard</h2>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <StatsCard label="Subjects Enrolled" value={data.subjects.length} colorClass="text-purple-600" />
                <StatsCard label="Average Score" value={`${averageScore}%`} colorClass="text-green-600" />
                <StatsCard label="Quizzes Completed" value={24} colorClass="text-blue-600" />
                <StatsCard label="Current Streak" value="7 days" colorClass="text-orange-600" />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Performance */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Performance</h3>
                    <div className="space-y-4">
                        {data.subjects.map((subject, index) => (
                            <div key={subject}>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium text-gray-700">{subject}</span>
                                    <span className="text-sm font-semibold text-purple-600">
                                        {data.recentScores[index]}%
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div
                                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full progress-bar"
                                        style={{ width: `${data.recentScores[index]}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Achievements & Upcoming */}
                <div className="space-y-6">
                    {/* Achievements */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Achievements</h3>
                        <div className="space-y-3">
                            {data.achievements.map((achievement) => (
                                <div key={achievement} className="flex items-center space-x-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3">
                                    <div className="text-2xl">🏆</div>
                                    <span className="text-sm font-medium text-gray-700">{achievement}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Upcoming Quizzes */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Quizzes</h3>
                        <div className="space-y-3">
                            {data.upcomingQuizzes.map((quiz, idx) => (
                                <div key={idx} className="border-l-4 border-purple-500 bg-gray-50 p-3 rounded">
                                    <div className="font-semibold text-gray-800">{quiz.subject}</div>
                                    <div className="text-sm text-gray-600">{quiz.topic}</div>
                                    <div className="text-xs text-gray-500 mt-1">
                                        {new Date(quiz.date).toLocaleDateString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
