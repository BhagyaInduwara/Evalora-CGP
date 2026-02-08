import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import UploadNotesForm from "@/components/forms/UploadNotesForm";

export default async function UploadNotesPage() {
    const user = await getCurrentUser();

    if (!user || (user.role !== "TEACHER" && user.role !== "ADMIN")) {
        redirect("/dashboard");
    }

    // Fetch subjects and topics for the form
    const subjects = await prisma.subject.findMany({
        include: {
            topics: {
                orderBy: { order: "asc" },
            },
        },
        orderBy: { name: "asc" },
    });

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Upload Notes</h1>
                <p className="text-gray-600 mt-2">Share study materials and notes with your students</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <UploadNotesForm subjects={subjects} />
            </div>

        </div>
    );
}
