"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { hashPassword, verifyPassword, validateEmail, validatePassword } from "@/lib/auth-utils";

// ============================================
// REGISTRATION
// ============================================

export async function registerAction(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;
    const role = formData.get("role") as string;
    const grade = formData.get("grade") as string;

    // Validation
    if (!name || !email || !password || !role) {
        return { error: "All fields are required" };
    }

    if (!validateEmail(email)) {
        return { error: "Invalid email address" };
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
        return { error: passwordValidation.message };
    }

    if (password !== confirmPassword) {
        return { error: "Passwords do not match" };
    }

    if (!["STUDENT", "TEACHER", "PARENT"].includes(role)) {
        return { error: "Invalid role selected" };
    }

    try {
        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return { error: "Email already registered" };
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Create user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role,
            },
        });

        // Create profile
        await prisma.profile.create({
            data: {
                userId: user.id,
                grade: grade ? parseInt(grade) : null,
                subjects: "[]", // Empty array initially
                metaData: JSON.stringify({}),
            },
        });

        // Set auth cookie
        const cookieStore = await cookies();
        cookieStore.set("auth_user", user.email);
        cookieStore.set("user_role", user.role.toLowerCase());
        cookieStore.set("user_id", user.id);

    } catch (error) {
        console.error("Registration Error:", error);
        return { error: "Something went wrong during registration" };
    }

    redirect("/dashboard");
}

// ============================================
// LOGIN (Updated)
// ============================================

export async function loginAction(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
        return { error: "Email and password are required" };
    }

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return { error: "Invalid credentials" };
        }

        // Verify password
        const isValid = await verifyPassword(password, user.password);
        if (!isValid) {
            return { error: "Invalid credentials" };
        }

        // Set auth cookies
        const cookieStore = await cookies();
        cookieStore.set("auth_user", user.email);
        cookieStore.set("user_role", user.role.toLowerCase());
        cookieStore.set("user_id", user.id);

    } catch (error) {
        console.error("Login Error:", error);
        return { error: "Something went wrong" };
    }

    redirect("/dashboard");
}

// ============================================
// LOGOUT
// ============================================

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("auth_user");
    cookieStore.delete("user_role");
    cookieStore.delete("user_id");

    redirect("/");
}

// ============================================
// GET CURRENT USER
// ============================================

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("user_id")?.value;

    if (!userId) {
        return null;
    }

    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                profile: true,
            },
        });

        return user;
    } catch (error) {
        console.error("Get Current User Error:", error);
        return null;
    }
}
