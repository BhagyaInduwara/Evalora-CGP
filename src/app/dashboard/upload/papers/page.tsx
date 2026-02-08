import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import UploadPapersForm from "@/components/forms/UploadPapersForm";

export default async function UploadPapersPage() {
    const user = await getCurrentUser();

    if (!user || (user.role !== "TEACHER" && user.role !== "ADMIN")) {
        redirect("/dashboard");
    }

    // Fetch subjects
    const subjects = await prisma.subject.findMany({
        orderBy: { name: "asc" },
    });

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Upload Past Paper</h1>
                <p className="text-gray-600 mt-2">Create and upload past papers for your students</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <UploadPapersForm subjects={subjects} />
            </div>

        </div>
    );
}
