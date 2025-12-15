import { NextRequest, NextResponse } from "next/server";
import { getPropertyById, saveProperty } from "@/lib/api";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { id, title, description } = body;

        if (!id || !title || !description) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        // 1. Get existing property
        const property = await getPropertyById(id);

        if (!property) {
            return NextResponse.json({ error: "Property not found" }, { status: 404 });
        }

        // 2. Update with translations
        // Assuming 'title' and 'description' are objects like { en: "...", fr: "..." }
        // We merge them with existing Spanish content
        const updatedProperty = {
            ...property,
            title: {
                ...property.title,
                ...title,
            },
            description: {
                ...property.description,
                ...description,
            }
        };

        // 3. Save
        await saveProperty(updatedProperty);

        console.log(`✅ Translations updated for property ${id}`);

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error("Webhook processing error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
