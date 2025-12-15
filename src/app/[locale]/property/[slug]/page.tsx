import { getProperties, getPropertyBySlug } from "@/lib/api";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import PropertyGallery from "@/components/property/PropertyGallery";
import JsonLd from "@/components/property/JsonLd";
import { Link } from "@/i18n/routing";
import { ArrowLeft, MapPin, Check } from "lucide-react";
import OfferForm from "@/components/property/OfferForm";
import { getTranslations } from "next-intl/server";

// Generate Static Params for SSG
export async function generateStaticParams() {
    const properties = await getProperties();
    const locales = ['es', 'en', 'fr', 'de', 'pt'];
    const params: { locale: string; slug: string }[] = [];

    for (const p of properties) {
        for (const locale of locales) {
            params.push({ locale, slug: p.slug });
        }
    }

    return params;
}

// Dynamic Metadata
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
    const { locale, slug } = await params;
    const property = await getPropertyBySlug(slug);

    if (!property) {
        return {
            title: "Property Not Found",
        };
    }

    const title = property.title[locale] || property.title['es'];
    const description = property.description[locale] || property.description['es'];

    return {
        title: `${title} | Real Estate`,
        description: description.substring(0, 160),
        openGraph: {
            title,
            description,
            images: property.images.length > 0 ? [property.images[0]] : [],
            type: "website",
        },
    };
}

export default async function PropertyPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
    const { locale, slug } = await params;
    const property = await getPropertyBySlug(slug);
    const t = await getTranslations('Property');

    if (!property) {
        return notFound();
    }

    const title = property.title[locale] || property.title['es'];
    const description = property.description[locale] || property.description['es'];

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <JsonLd property={property} locale={locale} />

            <main className="container mx-auto px-4 py-8 max-w-6xl">
                <Link href="/" locale={locale as any} className="inline-flex items-center text-sm mb-6 text-muted-foreground hover:text-primary transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    {t('back')}
                </Link>

                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-2 text-primary mb-2">
                            <span className="px-2 py-1 bg-primary/10 rounded text-xs font-bold uppercase tracking-wider">{property.type}</span>
                            <span className="px-2 py-1 bg-secondary/10 rounded text-xs font-bold uppercase tracking-wider">{property.status}</span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold mb-2 text-card-foreground">{title}</h1>
                        <div className="flex items-center text-muted-foreground">
                            <MapPin className="w-4 h-4 mr-1" />
                            <p>{property.location.address}, {property.location.city}</p>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-3xl font-bold text-primary">
                            {new Intl.NumberFormat(locale, { style: 'currency', currency: property.currency }).format(property.price)}
                        </p>
                        {property.status === 'rent' && <span className="text-sm text-muted-foreground">{t('priceMonth')}</span>}
                    </div>
                </div>

                <PropertyGallery images={property.images} title={title} />

                <div className="grid md:grid-cols-3 gap-12 mt-12">
                    <div className="md:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-2xl font-semibold mb-4">{t('description')}</h2>
                            <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-line">{description}</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">{t('features')}</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {property.features.map((feature, i) => (
                                    <div key={i} className="flex items-center p-3 bg-muted/50 rounded-lg">
                                        <Check className="w-5 h-5 text-primary mr-3" />
                                        <span className="font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <div className="md:col-span-1">
                        <div className="sticky top-24 p-6 border rounded-xl shadow-sm bg-card">
                            <h3 className="text-xl font-bold mb-4">{t('interested')}</h3>
                            <p className="text-sm text-muted-foreground mb-6">
                                {t.rich('contactText', {
                                    agentId: property.agentId,
                                    strong: (chunks) => <strong>{chunks}</strong>
                                })}
                            </p>

                            <OfferForm propertyId={property.id} />
                            <button className="w-full border border-input bg-background hover:bg-accent hover:text-accent-foreground font-bold py-3 px-4 rounded-lg transition">
                                {t('contactAgent')}
                            </button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}
