import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import UploadQuizzesForm from "@/components/forms/UploadQuizzesForm";

export default async function UploadQuizzesPage() {
  const user = await getCurrentUser();

  if (!user || (user.role !== "TEACHER" && user.role !== "ADMIN")) {
    redirect("/dashboard");
  }

  // Fetch subjects and topics
  const subjects = await prisma.subject.findMany({
    include: {
      topics: {
        orderBy: { order: "asc" },
      },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Create Quiz</h1>
        <p className="text-gray-600 mt-2">Create quizzes to test student knowledge</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <UploadQuizzesForm subjects={subjects} />
      </div>

    </div>
  );
}
