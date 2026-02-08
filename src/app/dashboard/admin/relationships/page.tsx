import { getCurrentUser } from "@/lib/actions";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";

export default async function AdminRelationshipsPage() {
    const user = await getCurrentUser();

    if (!user || user.role !== "ADMIN") {
        redirect("/dashboard");
    }

    // Fetch all users
    const students = await prisma.user.findMany({
        where: { role: "STUDENT" },
        select: { id: true, name: true, email: true },
        orderBy: { name: "asc" },
    });

    const teachers = await prisma.user.findMany({
        where: { role: "TEACHER" },
        select: { id: true, name: true, email: true },
        orderBy: { name: "asc" },
    });

    // Fetch existing relationships
    const relationships = await prisma.studentTeacher.findMany({
        include: {
            student: { select: { name: true, email: true } },
            teacher: { select: { name: true, email: true } },
            subject: { select: { name: true, grade: true } },
        },
        orderBy: { createdAt: "desc" },
    });

    const subjects = await prisma.subject.findMany({
        orderBy: { name: "asc" },
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Student-Teacher Relationships</h1>
                <p className="text-gray-600 mt-2">Manage which teachers students can access content from</p>
            </div>

            {/* Add Relationship Form */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Assign Teacher to Student</h2>
                <form action="/api/relationships/create" method="POST" className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Student</label>
                        <select
                            name="studentId"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="">Select Student</option>
                            {students.map((student) => (
                                <option key={student.id} value={student.id}>
                                    {student.name} ({student.email})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Teacher</label>
                        <select
                            name="teacherId"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="">Select Teacher</option>
                            {teachers.map((teacher) => (
                                <option key={teacher.id} value={teacher.id}>
                                    {teacher.name} ({teacher.email})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-end">
                        <button
                            type="submit"
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition"
                        >
                            Assign Teacher
                        </button>
                    </div>
                </form>
            </div>

            {/* Existing Relationships */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">Current Relationships ({relationships.length})</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {relationships.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                        No relationships found. Assign teachers to students above.
                                    </td>
                                </tr>
                            ) : (
                                relationships.map((rel) => (
                                    <tr key={rel.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-medium text-gray-900">{rel.student.name}</div>
                                            <div className="text-sm text-gray-500">{rel.student.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-medium text-gray-900">{rel.teacher.name}</div>
                                            <div className="text-sm text-gray-500">{rel.teacher.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-medium text-gray-900">{rel.subject?.name || "All Subjects"}</div>
                                            <div className="text-sm text-gray-500">{rel.subject ? `Grade ${rel.subject.grade}` : ""}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                            {new Date(rel.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <form action="/api/relationships/delete" method="POST" className="inline">
                                                <input type="hidden" name="relationshipId" value={rel.id} />
                                                <button
                                                    type="submit"
                                                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                                                >
                                                    Remove
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Info Box */}
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">How It Works</h3>
                <ul className="space-y-2 text-blue-800 text-sm">
                    <li>• Students can only see content from teachers they are assigned to</li>
                    <li>• Admin-uploaded content marked as "Public" is visible to all students</li>
                    <li>• Teachers can only upload content for their assigned students</li>
                    <li>• Parents can view their child's assigned teachers</li>
                </ul>
            </div>
        </div>
    );
}
