"use server";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "./actions";

/**
 * Get filtered notes based on user role and relationships
 * - Students: See only notes from assigned teachers + public notes
 * - Teachers: See only their own notes
 * - Admins: See all notes
 */
export async function getFilteredNotes() {
    const user = await getCurrentUser();

    if (!user) {
        return [];
    }

    // Admin sees all notes
    if (user.role === "ADMIN") {
        return await prisma.note.findMany({
            include: {
                topic: {
                    include: {
                        subject: true,
                    },
                },
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    // Teacher sees only their own notes
    if (user.role === "TEACHER") {
        return await prisma.note.findMany({
            where: {
                uploadedBy: user.id,
            },
            include: {
                topic: {
                    include: {
                        subject: true,
                    },
                },
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    // Student sees notes from assigned teachers + public notes
    if (user.role === "STUDENT") {
        // Get student's assigned teachers
        const studentTeachers = await prisma.studentTeacher.findMany({
            where: { studentId: user.id },
            select: { teacherId: true },
        });

        const teacherIds = studentTeachers.map((st) => st.teacherId);

        return await prisma.note.findMany({
            where: {
                OR: [
                    { isPublic: true }, // Public notes (admin-uploaded)
                    { uploadedBy: { in: teacherIds } }, // Notes from assigned teachers
                ],
            },
            include: {
                topic: {
                    include: {
                        subject: true,
                    },
                },
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    return [];
}

/**
 * Get filtered papers based on user role and relationships
 */
export async function getFilteredPapers() {
    const user = await getCurrentUser();

    if (!user) {
        return [];
    }

    if (user.role === "ADMIN") {
        return await prisma.paper.findMany({
            include: {
                subject: true,
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    if (user.role === "TEACHER") {
        return await prisma.paper.findMany({
            where: {
                uploadedBy: user.id,
            },
            include: {
                subject: true,
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    if (user.role === "STUDENT") {
        const studentTeachers = await prisma.studentTeacher.findMany({
            where: { studentId: user.id },
            select: { teacherId: true },
        });

        const teacherIds = studentTeachers.map((st) => st.teacherId);

        return await prisma.paper.findMany({
            where: {
                OR: [
                    { isPublic: true },
                    { uploadedBy: { in: teacherIds } },
                ],
            },
            include: {
                subject: true,
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    return [];
}

/**
 * Get filtered quizzes based on user role and relationships
 */
export async function getFilteredQuizzes() {
    const user = await getCurrentUser();

    if (!user) {
        return [];
    }

    if (user.role === "ADMIN") {
        return await prisma.quiz.findMany({
            include: {
                subject: true,
                topic: true,
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    if (user.role === "TEACHER") {
        return await prisma.quiz.findMany({
            where: {
                uploadedBy: user.id,
            },
            include: {
                subject: true,
                topic: true,
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    if (user.role === "STUDENT") {
        const studentTeachers = await prisma.studentTeacher.findMany({
            where: { studentId: user.id },
            select: { teacherId: true },
        });

        const teacherIds = studentTeachers.map((st) => st.teacherId);

        return await prisma.quiz.findMany({
            where: {
                OR: [
                    { isPublic: true },
                    { uploadedBy: { in: teacherIds } },
                ],
            },
            include: {
                subject: true,
                topic: true,
                uploader: {
                    select: {
                        name: true,
                        role: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    return [];
}

/**
 * Get student's assigned teachers
 */
export async function getStudentTeachers(studentId: string) {
    return await prisma.studentTeacher.findMany({
        where: { studentId },
        include: {
            teacher: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
        },
    });
}
