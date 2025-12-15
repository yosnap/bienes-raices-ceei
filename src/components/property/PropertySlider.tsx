"use client";

import { Property } from "@/types/property";
import PropertyCard from "./PropertyCard";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PropertySlider({ properties }: { properties: Property[] }) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const scrollAmount = 320; // Approx card width + gap
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    if (properties.length === 0) {
        return (
            <div className="text-center py-10 bg-muted/20 rounded-lg">
                <p className="text-muted-foreground">No se encontraron propiedades en esta zona.</p>
            </div>
        );
    }

    return (
        <div className="relative group">
            <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-background/80 hover:bg-background shadow-lg rounded-full backdrop-blur-sm -ml-4 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>

            <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-background/80 hover:bg-background shadow-lg rounded-full backdrop-blur-sm -mr-4 opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ChevronRight className="w-6 h-6" />
            </button>

            <div
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide -mx-4 px-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {properties.map(p => (
                    <div key={p.id} className="min-w-[280px] md:min-w-[320px] snap-start">
                        <PropertyCard property={p} />
                    </div>
                ))}
            </div>
        </div>
    );
}
