import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/dashboard/AdminDashboard";
import TeacherDashboard from "@/components/dashboard/TeacherDashboard";
import ParentDashboard from "@/components/dashboard/ParentDashboard";
import StudentDashboard from "@/components/dashboard/StudentDashboard";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  // Route to appropriate dashboard based on role
  switch (user.role) {
    case "ADMIN":
      return <AdminDashboard />;
    case "TEACHER":
      return <TeacherDashboard />;
    case "PARENT":
      return <ParentDashboard />;
    default: // STUDENT
      // Parse student profile data
      const profileData = user.profile ? JSON.parse(user.profile.metaData || "{}") : {};
      const subjects = user.profile ? JSON.parse(user.profile.subjects || "[]") : [];

      const studentData = {
        name: user.name,
        grade: user.profile?.grade || 11,
        subjects: subjects.length > 0 ? subjects : ["Mathematics", "Physics", "Chemistry", "English"],
        recentScores: profileData.recentScores || [85, 92, 78, 88],
        achievements: profileData.achievements || ["Quick Learner", "Perfect Score"],
        upcomingQuizzes: profileData.upcomingQuizzes || [
          { subject: "Mathematics", topic: "Calculus", date: "2026-02-10" },
          { subject: "Physics", topic: "Thermodynamics", date: "2026-02-12" }
        ],
      };

      return <StudentDashboard data={studentData} />;
  }
}
