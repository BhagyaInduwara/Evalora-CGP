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
        const relationshipId = formData.get("relationshipId") as string;

        if (!relationshipId) {
            return NextResponse.json({ error: "Missing relationship ID" }, { status: 400 });
        }

        // Delete relationship
        await prisma.studentTeacher.delete({
            where: { id: relationshipId },
        });

        return NextResponse.redirect(new URL("/dashboard/admin/relationships?success=deleted", request.url));
    } catch (error) {
        console.error("Error deleting relationship:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
