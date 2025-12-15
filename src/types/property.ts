export type LocalizedString = Record<string, string>;

export interface PropertyLocation {
    lat: number;
    lng: number;
    address: string;
    city: string;
}

export interface Property {
    id: string;
    slug: string;
    title: LocalizedString;
    description: LocalizedString;
    price: number;
    currency: 'USD' | 'EUR';
    type: 'apartment' | 'house' | 'land' | 'commercial';
    status: 'sale' | 'rent' | 'sold';
    location: PropertyLocation;
    features: string[];
    images: string[];
    agentId: string;
    createdAt: string;
}
