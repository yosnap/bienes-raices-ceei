import { Property } from "@/types/property";

export default function JsonLd({ property, locale }: { property: Property; locale: string }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SingleFamilyResidence", // Can be dynamic based on property.type
        "name": property.title[locale] || property.title['es'],
        "description": property.description[locale] || property.description['es'],
        "image": property.images.map(img => `https://your-domain.com${img}`), // Absolute URLs needed in prod
        "numberOfRooms": 3, // Mock data, should be in Property type
        "occupancy": {
            "@type": "QuantitativeValue",
            "value": 1
        },
        "floorSize": {
            "@type": "QuantitativeValue",
            "value": 120, // Mock
            "unitCode": "SQM"
        },
        "address": {
            "@type": "PostalAddress",
            "streetAddress": property.location.address,
            "addressLocality": property.location.city,
            "addressCountry": "ES"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": property.location.lat,
            "longitude": property.location.lng
        },
        "offers": {
            "@type": "Offer",
            "price": property.price,
            "priceCurrency": property.currency,
            "availability": property.status === 'sale' ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
