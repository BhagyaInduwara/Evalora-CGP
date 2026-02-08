import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
    try {
        // Check authentication
        const cookieStore = await cookies();
        const userId = cookieStore.get("user_id")?.value;

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user || (user.role !== "TEACHER" && user.role !== "ADMIN")) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        // Get form data
        const formData = await request.formData();
        const title = formData.get("title") as string;
        const topicId = formData.get("topicId") as string;
        const content = formData.get("content") as string;
        const isPublic = formData.get("isPublic") === "true";

        // TODO: Handle file upload when file storage is implemented
        // const file = formData.get("file") as File;

        if (!title || !topicId || !content) {
            return NextResponse.redirect(
                new URL("/dashboard/upload/notes?error=missing_fields", request.url)
            );
        }

        // Create note
        await prisma.note.create({
            data: {
                title,
                topicId,
                content,
                uploadedBy: userId,
                isPublic: user.role === "ADMIN" ? isPublic : false,
                // fileUrl will be added when file storage is implemented
            },
        });

        return NextResponse.redirect(
            new URL("/dashboard/upload?success=note_uploaded", request.url)
        );
    } catch (error) {
        console.error("Error uploading note:", error);
        return NextResponse.redirect(
            new URL("/dashboard/upload/notes?error=upload_failed", request.url)
        );
    }
}
