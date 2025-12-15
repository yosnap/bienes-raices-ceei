import { Property } from "@/types/property";
import { Link } from "@/i18n/routing";
import { MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export default function PropertyCard({ property }: { property: Property }) {
    const locale = useLocale();
    const t = useTranslations('Property');

    // Fallback to 'es' if current locale key doesn't exist in property data
    // This handles if we have English UI but property only has Spanish data
    const title = property.title[locale] || property.title['es'];

    const price = new Intl.NumberFormat(locale, { style: 'currency', currency: property.currency }).format(property.price);

    return (
        <Link href={`/property/${property.slug}`} className="block group h-full">
            <div className="bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                        src={property.images[0]}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-black/50 text-white text-xs font-bold rounded uppercase backdrop-blur-sm">
                        {property.type}
                    </div>
                    <div className="absolute top-2 right-2 px-2 py-1 bg-primary text-primary-foreground text-xs font-bold rounded uppercase shadow-sm">
                        {property.status}
                    </div>
                </div>

                <div className="p-4 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">{title}</h3>
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm mb-3">
                        <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span className="truncate">{property.location.city}</span>
                    </div>

                    <div className="mt-auto pt-3 border-t flex justify-between items-center">
                        <span className="text-xl font-bold text-primary">{price}</span>
                        <button className="text-xs font-medium text-primary hover:underline">{t('details')}</button>
                    </div>
                </div>
            </div>
        </Link>
    );
}
