"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Map, Home as HomeIcon } from "lucide-react";
import { ThemeProvider } from "next-themes";
import { useTheme } from "next-themes";


export default function Navbar() {
    const t = useTranslations("HomePage");
    const { theme, setTheme } = useTheme();

    return (
        <nav className="h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex items-center px-6 justify-between z-10 relative">
            <div className="flex items-center gap-2 font-bold text-xl text-primary">
                <HomeIcon className="w-6 h-6" />
                <span>RealEstate</span>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="p-2 rounded-md hover:bg-accent"
                >
                    {theme === "dark" ? "☀️" : "🌙"}
                </button>
                {/* Lang switcher placeholder */}
                <Link href="/" locale="es" className="text-sm font-medium hover:underline">ES</Link>
                <Link href="/" locale="en" className="text-sm font-medium hover:underline">EN</Link>
            </div>
        </nav>
    );
}
