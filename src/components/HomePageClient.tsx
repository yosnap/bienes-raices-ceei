"use client";

import { Property } from "@/types/property";
import Navbar from "@/components/layout/Navbar";
import DynamicMap from "@/components/map/DynamicMap";
import Hero from "@/components/home/Hero";
import PropertySlider from "@/components/property/PropertySlider";
import { useState } from "react";

import { useTranslations } from "next-intl";

export default function HomePageClient({
    initialProperties,
    title,
    subtitle
}: {
    initialProperties: Property[],
    title: string,
    subtitle: string
}) {
    const t = useTranslations("HomePage");
    const [properties, setProperties] = useState<Property[]>(initialProperties);
    const [filteredCount, setFilteredCount] = useState<number>(initialProperties.length);

    const handleFilterChange = (filtered: Property[]) => {
        setProperties(filtered);
        setFilteredCount(filtered.length);
    };

    const handleSearch = (term: string) => {
        // Simple client-side search by city or title
        // In a real app this might call an API
        if (!term) {
            setProperties(initialProperties);
            setFilteredCount(initialProperties.length);
            return;
        }

        const lower = term.toLowerCase();
        const filtered = initialProperties.filter(p =>
            p.location.city.toLowerCase().includes(lower) ||
            p.title['es'].toLowerCase().includes(lower)
        );
        setProperties(filtered);
        setFilteredCount(filtered.length);
    };

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Navbar />

            {/* 1. Hero Section */}
            <Hero
                title={title}
                subtitle={subtitle}
                onSearch={handleSearch}
            />

            <main className="flex-1 flex flex-col">

                {/* 2. Map Section (Half Height) */}
                <div className="relative w-full h-[400px] md:h-[500px] border-b">
                    <DynamicMap
                        properties={properties}
                        onFilterChange={handleFilterChange}
                        zoom={5} // Zoom out to see more initially since map is smaller? Or fit bounds.
                    />

                    {/* Map Legend / Info */}
                    <div className="absolute top-4 left-4 z-[400] bg-white/90 px-3 py-1 rounded shadow text-xs font-medium backdrop-blur">
                        Dibujar para buscar · {filteredCount} propiedades visibles
                    </div>
                </div>

                {/* 3. Slider Section */}
                <div className="container mx-auto px-4 py-8 -mt-0">
                    <div className="flex justify-between items-end mb-6">
                        <div>
                            <h2 className="text-2xl font-bold">{t('featuredTitle')}</h2>
                            <p className="text-muted-foreground">{t('featuredSubtitle')}</p>
                        </div>
                        <div className="text-sm font-medium text-primary">
                            {t('showingResults', { count: properties.length })}
                        </div>
                    </div>

                    <PropertySlider properties={properties} />
                </div>

            </main>

            <footer className="bg-muted py-8 text-center text-sm text-muted-foreground border-t mt-8">
                &copy; {new Date().getFullYear()} RealEstate Portal. Demo Project.
            </footer>
        </div>
    );
}
