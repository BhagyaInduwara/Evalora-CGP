import { LeaderboardEntry } from "@/lib/types";

export default function LeaderboardView() {
    const leaderboardData: LeaderboardEntry[] = [
        { rank: 1, name: "Sarah Chen", score: 2850, avatar: "👩" },
        { rank: 2, name: "Alex Johnson", score: 2720, avatar: "🧑" },
        { rank: 3, name: "Michael Brown", score: 2680, avatar: "👨" },
        { rank: 4, name: "Emma Wilson", score: 2540, avatar: "👩" },
        { rank: 5, name: "David Lee", score: 2430, avatar: "👨" },
    ];

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Leaderboard</h2>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="gradient-bg text-white p-6">
                    <h3 className="text-xl font-semibold">Top Performers This Month</h3>
                </div>

                <div className="p-6">
                    {leaderboardData.map((student, index) => (
                        <div
                            key={index}
                            className={`flex items-center justify-between p-4 mb-3 rounded-lg ${index === 1 ? "bg-purple-50 border-2 border-purple-500" : "bg-gray-50"
                                }`}
                        >
                            <div className="flex items-center space-x-4">
                                <div
                                    className={`text-2xl font-bold ${index === 0
                                            ? "text-yellow-500"
                                            : index === 1
                                                ? "text-purple-600"
                                                : index === 2
                                                    ? "text-orange-500"
                                                    : "text-gray-500"
                                        }`}
                                >
                                    {index === 0
                                        ? "🥇"
                                        : index === 1
                                            ? "🥈"
                                            : index === 2
                                                ? "🥉"
                                                : `#${student.rank}`}
                                </div>
                                <div className="text-3xl">{student.avatar}</div>
                                <div>
                                    <div className="font-semibold text-gray-800">{student.name}</div>
                                    <div className="text-sm text-gray-600">Rank #{student.rank}</div>
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-purple-600">{student.score}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-md p-6 text-center">
                    <div className="text-3xl mb-2">📊</div>
                    <div className="text-2xl font-bold text-purple-600">Top 10%</div>
                    <div className="text-gray-600">Your Position</div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-6 text-center">
                    <div className="text-3xl mb-2">⬆️</div>
                    <div className="text-2xl font-bold text-green-600">+5</div>
                    <div className="text-gray-600">Rank Change</div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-6 text-center">
                    <div className="text-3xl mb-2">🎯</div>
                    <div className="text-2xl font-bold text-orange-600">250</div>
                    <div className="text-gray-600">Points to Top 5</div>
                </div>
            </div>
        </div>
    );
}
