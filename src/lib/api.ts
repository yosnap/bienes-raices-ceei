import fs from 'fs/promises';
import path from 'path';
import { Property } from '@/types/property';

const DATA_FILE = path.join(process.cwd(), 'src/data/properties.json');

export async function getProperties(): Promise<Property[]> {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data) as Property[];
    } catch (error) {
        console.error('Error reading properties data:', error);
        return [];
    }
}

export async function getPropertyBySlug(slug: string): Promise<Property | undefined> {
    const properties = await getProperties();
    return properties.find((p) => p.slug === slug);
}

export async function getPropertyById(id: string): Promise<Property | undefined> {
    const properties = await getProperties();
    return properties.find((p) => p.id === id);
}

// Mock write function for future dashboard use
export async function saveProperty(property: Property): Promise<boolean> {
    try {
        const properties = await getProperties();
        const index = properties.findIndex((p) => p.id === property.id);

        if (index >= 0) {
            properties[index] = property;
        } else {
            properties.push(property);
        }

        await fs.writeFile(DATA_FILE, JSON.stringify(properties, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving property:', error);
        return false;
    }
}
