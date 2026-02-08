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
        const subjectId = formData.get("subjectId") as string;
        const topicId = formData.get("topicId") as string || null;
        const quizType = formData.get("quizType") as string;
        const duration = formData.get("duration") as string;
        const isPublic = formData.get("isPublic") === "true";

        if (!title || !subjectId || !quizType) {
            return NextResponse.redirect(
                new URL("/dashboard/upload/quizzes?error=missing_fields", request.url)
            );
        }

        // Parse questions from form data
        const questions: any[] = [];
        let totalMarks = 0;
        let questionIndex = 1;

        while (formData.get(`questions[${questionIndex}][text]`)) {
            const questionText = formData.get(`questions[${questionIndex}][text]`) as string;
            const questionType = formData.get(`questions[${questionIndex}][type]`) as string;
            const points = parseInt(formData.get(`questions[${questionIndex}][points]`) as string);
            const answer = formData.get(`questions[${questionIndex}][answer]`) as string;

            // Get options for MCQ
            const options: string[] = [];
            for (let i = 0; i < 4; i++) {
                const option = formData.get(`questions[${questionIndex}][options][${i}]`) as string;
                if (option) options.push(option);
            }

            questions.push({
                questionNumber: questionIndex,
                questionText,
                questionType,
                points,
                correctAnswer: answer,
                options: options.length > 0 ? JSON.stringify(options) : null,
            });

            totalMarks += points;
            questionIndex++;
        }

        if (questions.length === 0) {
            return NextResponse.redirect(
                new URL("/dashboard/upload/quizzes?error=no_questions", request.url)
            );
        }

        // Create quiz with questions
        await prisma.quiz.create({
            data: {
                title,
                subjectId,
                topicId,
                quizType,
                totalMarks,
                duration: duration ? parseInt(duration) : null,
                uploadedBy: userId,
                isPublic: user.role === "ADMIN" ? isPublic : false,
                questions: {
                    create: questions,
                },
            },
        });

        return NextResponse.redirect(
            new URL("/dashboard/upload?success=quiz_created", request.url)
        );
    } catch (error) {
        console.error("Error creating quiz:", error);
        return NextResponse.redirect(
            new URL("/dashboard/upload/quizzes?error=upload_failed", request.url)
        );
    }
}
