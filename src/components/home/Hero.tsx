"use client";

import { Search, MapPin } from "lucide-react";

import { useTranslations } from "next-intl";

interface HeroProps {
    title: string;
    subtitle: string;
    onSearch?: (term: string) => void;
}

export default function Hero({ title, subtitle, onSearch }: HeroProps) {
    const t = useTranslations('Hero');

    return (
        <div className="relative h-[400px] w-full flex items-center justify-center bg-zinc-900 text-white overflow-hidden">

            {/* Background Image (Mock) */}
            <div className="absolute inset-0 opacity-40">
                <img
                    src="https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg" // Better hero image
                    className="w-full h-full object-cover"
                    alt="Hero Background"
                />
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">{title}</h1>
                <p className="text-xl md:text-2xl mb-8 opacity-90 drop-shadow-md">{subtitle}</p>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto bg-white rounded-full p-2 flex items-center shadow-2xl">
                    <div className="pl-4 text-gray-400">
                        <MapPin className="w-5 h-5" />
                    </div>
                    <input
                        type="text"
                        placeholder={t('searchPlaceholder')}
                        className="flex-1 px-4 py-3 bg-transparent text-gray-800 focus:outline-none text-lg"
                        onChange={(e) => onSearch?.(e.target.value)}
                    />
                    <button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-3 font-bold transition-transform active:scale-95 flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        <span>{t('searchButton')}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
