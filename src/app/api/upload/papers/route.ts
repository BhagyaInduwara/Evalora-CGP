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
        const term = formData.get("term") as string;
        const grade = parseInt(formData.get("grade") as string);
        const duration = parseInt(formData.get("duration") as string);
        const isModelPaper = formData.get("isModelPaper") === "true";
        const isPublic = formData.get("isPublic") === "true";

        const mcqCount = parseInt(formData.get("mcqCount") as string) || 0;
        const mcqMarks = parseInt(formData.get("mcqMarks") as string) || 0;
        const essayCount = parseInt(formData.get("essayCount") as string) || 0;
        const essayMarks = parseInt(formData.get("essayMarks") as string) || 0;

        if (!title || !subjectId || !term || !grade || !duration) {
            return NextResponse.redirect(
                new URL("/dashboard/upload/papers?error=missing_fields", request.url)
            );
        }

        // Calculate structure and total marks
        const structure = JSON.stringify({
            mcq: mcqCount,
            essay: essayCount,
        });
        const totalMarks = (mcqCount * mcqMarks) + (essayCount * essayMarks);

        // Parse questions from form data
        const questions: any[] = [];
        let questionIndex = 1;
        const totalQuestions = mcqCount + essayCount;

        while (questionIndex <= totalQuestions) {
            const questionText = formData.get(`questions[${questionIndex}][text]`) as string;
            const questionType = formData.get(`questions[${questionIndex}][type]`) as string;
            const points = parseInt(formData.get(`questions[${questionIndex}][points]`) as string);
            const questionNumber = parseInt(formData.get(`questions[${questionIndex}][number]`) as string);

            if (!questionText || !questionType) {
                questionIndex++;
                continue;
            }

            const questionData: any = {
                questionNumber,
                questionText,
                questionType,
                points,
            };

            // Handle MCQ-specific fields
            if (questionType === "MCQ") {
                const optionA = formData.get(`questions[${questionIndex}][optionA]`) as string;
                const optionB = formData.get(`questions[${questionIndex}][optionB]`) as string;
                const optionC = formData.get(`questions[${questionIndex}][optionC]`) as string;
                const optionD = formData.get(`questions[${questionIndex}][optionD]`) as string;
                const correctAnswer = formData.get(`questions[${questionIndex}][answer]`) as string;

                questionData.correctAnswer = correctAnswer;
                questionData.modelAnswer = JSON.stringify({
                    A: optionA,
                    B: optionB,
                    C: optionC,
                    D: optionD,
                });
            } else if (questionType === "ESSAY") {
                // Handle Essay-specific fields
                const modelAnswer = formData.get(`questions[${questionIndex}][modelAnswer]`) as string;
                if (modelAnswer) {
                    questionData.modelAnswer = modelAnswer;
                }
            }

            questions.push(questionData);
            questionIndex++;
        }

        if (questions.length === 0) {
            return NextResponse.redirect(
                new URL("/dashboard/upload/papers?error=no_questions", request.url)
            );
        }

        // Create paper with questions
        await prisma.paper.create({
            data: {
                title,
                subjectId,
                term,
                grade,
                structure,
                totalMarks,
                duration,
                uploadedBy: userId,
                isModelPaper,
                isPublic: user.role === "ADMIN" ? isPublic : false,
                questions: {
                    create: questions,
                },
            },
        });

        return NextResponse.redirect(
            new URL("/dashboard/upload?success=paper_uploaded", request.url)
        );
    } catch (error) {
        console.error("Error uploading paper:", error);
        return NextResponse.redirect(
            new URL("/dashboard/upload/papers?error=upload_failed", request.url)
        );
    }
}
