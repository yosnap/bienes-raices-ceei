"use client";

import dynamic from "next/dynamic";
import { Property } from "@/types/property";

interface MapProps {
    properties: Property[];
    center?: [number, number];
    zoom?: number;
    onFilterChange?: (filtered: Property[]) => void;
}

const DynamicMapLoader = dynamic(() => import("@/components/map/Map"), {
    ssr: false,
    loading: () => (
        <div className="h-full w-full flex items-center justify-center bg-gray-100 text-gray-500 animate-pulse">
            <p>Loading Map & Tools...</p>
        </div>
    ),
});

export default function DynamicMap(props: MapProps) {
    return <DynamicMapLoader {...props} />;
}
