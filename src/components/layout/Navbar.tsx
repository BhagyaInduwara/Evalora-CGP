"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/lib/actions";

interface NavbarProps {
    userName: string;
    userRole: string;
}

export default function Navbar({ userName, userRole }: NavbarProps) {
    const pathname = usePathname();

    const getNavItems = () => {
        switch (userRole) {
            case "ADMIN":
                return [
                    { name: "Dashboard", href: "/dashboard" },
                    { name: "Users", href: "/dashboard/admin/users" },
                    { name: "Relationships", href: "/dashboard/admin/relationships" },
                    { name: "Upload", href: "/dashboard/upload" },
                    { name: "Content", href: "/dashboard/admin/content" },
                    { name: "Reports", href: "/dashboard/admin/reports" },
                    { name: "Settings", href: "/dashboard/admin/settings" },
                ];
            case "TEACHER":
                return [
                    { name: "Dashboard", href: "/dashboard" },
                    { name: "Upload", href: "/dashboard/upload" },
                    { name: "Review Flagged", href: "/dashboard/review-flagged" },
                    { name: "Analytics", href: "/dashboard/analytics" },
                ];
            case "PARENT":
                return [
                    { name: "Dashboard", href: "/dashboard" },
                    { name: "Settings", href: "/dashboard/settings" },
                ];
            default: // STUDENT
                return [
                    { name: "Dashboard", href: "/dashboard" },
                    { name: "Notes", href: "/dashboard/notes" },
                    { name: "Quizzes", href: "/dashboard/quizzes" },
                    { name: "Papers", href: "/dashboard/papers" },
                    { name: "Progress", href: "/dashboard/progress" },
                    { name: "Leaderboard", href: "/dashboard/leaderboard" },
                ];
        }
    };

    const navItems = getNavItems();

    return (
        <nav className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/dashboard" className="text-white text-2xl font-bold">
                            Evalora
                        </Link>
                    </div>

                    {/* Navigation Items */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${isActive
                                        ? "bg-white/20 text-white"
                                        : "text-white/80 hover:bg-white/10 hover:text-white"
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Side - User Info & Logout */}
                    <div className="flex items-center space-x-4">
                        <span className="text-white text-sm hidden sm:block">
                            Welcome, {userName}
                        </span>
                        <form action={logoutAction}>
                            <button
                                type="submit"
                                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                            >
                                Logout
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden px-4 pb-3 space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`block px-3 py-2 rounded-lg text-sm font-medium transition ${isActive
                                ? "bg-white/20 text-white"
                                : "text-white/80 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {item.name}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
