import { AppData } from "./types";

export const userData: AppData = {
    student: {
        name: "Alex Johnson",
        grade: 11,
        subjects: ["Mathematics", "Physics", "Chemistry", "English"],
        recentScores: [85, 92, 78, 88, 95],
        achievements: ["Quick Learner", "Perfect Score", "7-Day Streak"],
        upcomingQuizzes: [
            { subject: "Mathematics", topic: "Calculus", date: "2026-02-10" },
            { subject: "Physics", topic: "Thermodynamics", date: "2026-02-12" }
        ]
    },
    teacher: {
        name: "Dr. Sarah Williams",
        subjects: ["Mathematics", "Physics"],
        students: 45,
        pendingReviews: 12,
        classAverage: 78.5
    }
};
