"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    FeatureGroup,
} from "react-leaflet";
import { EditControl } from "react-leaflet-draw";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import { Property } from "@/types/property";
import * as turf from "@turf/turf";

// Fix for default Leaflet icons in Next.js
const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const iconRetinaUrl =
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const shadowUrl =
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
    properties: Property[];
    center?: [number, number];
    zoom?: number;
    onFilterChange?: (filtered: Property[]) => void;
}

export default function Map({
    properties,
    center = [40.4168, -3.7038],
    zoom = 6,
    onFilterChange,
}: MapProps) {
    const [map, setMap] = useState<L.Map | null>(null);
    const featureGroupRef = useRef<L.FeatureGroup>(null);

    // When a polygon is created
    const onCreated = (e: any) => {
        const layer = e.layer;
        filterProperties(layer);
    };

    // When a polygon is edited
    const onEdited = (e: any) => {
        e.layers.eachLayer((layer: any) => {
            filterProperties(layer);
        });
    };

    // When a polygon is deleted
    const onDeleted = () => {
        // Reset filter
        if (onFilterChange) {
            onFilterChange(properties);
        }
    };

    const filterProperties = (layer: any) => {
        if (!onFilterChange) return;

        // Convert Leaflet layer to GeoJSON
        const geoJson = layer.toGeoJSON();

        // Filter properties inside the polygon
        const filtered = properties.filter((property) => {
            const point = turf.point([property.location.lng, property.location.lat]);
            return turf.booleanPointInPolygon(point, geoJson);
        });

        onFilterChange(filtered);
    };

    return (
        <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: "100%", width: "100%", zIndex: 0 }}
            className="h-full w-full"
            ref={setMap}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <FeatureGroup ref={featureGroupRef}>
                <EditControl
                    position="topright"
                    onCreated={onCreated}
                    onEdited={onEdited}
                    onDeleted={onDeleted}
                    draw={{
                        rectangle: false,
                        circle: false,
                        circlemarker: false,
                        marker: false,
                        polyline: false,
                        polygon: {
                            allowIntersection: false,
                            drawError: {
                                color: "#e1e100",
                                message: "<strong>Oh snap!<strong> you can't draw that!",
                            },
                            shapeOptions: {
                                color: "#97009c",
                            },
                        },
                    }}
                />
            </FeatureGroup>

            {properties.map((property) => (
                <Marker
                    key={property.id}
                    position={[property.location.lat, property.location.lng]}
                >
                    <Popup>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold text-sm text-black hover:underline">
                                <a href={`/es/property/${property.slug}`}>{property.slug}</a>
                            </h3>
                            <p className="text-xs text-stone-600">
                                {property.price} {property.currency}
                            </p>
                            <div className="text-xs text-stone-500 capitalize">
                                {property.type} · {property.status}
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
