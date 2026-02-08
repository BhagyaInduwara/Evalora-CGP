import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
    try {
        // Check if user is admin
        const cookieStore = await cookies();
        const userId = cookieStore.get("user_id")?.value;

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user || user.role !== "ADMIN") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        // Get form data
        const formData = await request.formData();
        const studentId = formData.get("studentId") as string;
        const teacherId = formData.get("teacherId") as string;
        const subjectId = formData.get("subjectId") as string;

        if (!studentId || !teacherId || !subjectId) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Check if relationship already exists
        const existing = await prisma.studentTeacher.findFirst({
            where: {
                studentId,
                teacherId,
                subjectId,
            },
        });

        if (existing) {
            return NextResponse.redirect(new URL("/dashboard/admin/relationships?error=exists", request.url));
        }

        // Create relationship
        await prisma.studentTeacher.create({
            data: {
                studentId,
                teacherId,
                subjectId,
            },
        });

        return NextResponse.redirect(new URL("/dashboard/admin/relationships?success=created", request.url));
    } catch (error) {
        console.error("Error creating relationship:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
