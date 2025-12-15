"use server";

import { z } from "zod";

const OfferSchema = z.object({
    propertyId: z.string(),
    name: z.string().min(2),
    email: z.string().email(),
    amount: z.coerce.number().min(1),
    message: z.string().optional(),
});

export async function submitOffer(prevState: any, formData: FormData) {
    const validatedFields = OfferSchema.safeParse({
        propertyId: formData.get("propertyId"),
        name: formData.get("name"),
        email: formData.get("email"),
        amount: formData.get("amount"),
        message: formData.get("message"),
    });

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Please define all fields correctly",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    // Mock Email Sending
    console.log("-----------------------------------------");
    console.log("📨 MOCK EMAIL SENT - NEW OFFER RECEIVED");
    console.log("To: Owner of Property " + validatedFields.data.propertyId);
    console.log("From:", validatedFields.data.name, "<" + validatedFields.data.email + ">");
    console.log("Amount:", validatedFields.data.amount);
    console.log("Message:", validatedFields.data.message);
    console.log("-----------------------------------------");

    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
        success: true,
        message: "Offer submitted successfully! We will contact you soon.",
    };
}

// --- Property Creation Utilities ---

function slugify(text: string) {
    return text.toString().toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
}

// Import saveProperty and other needed types
import { saveProperty } from "./api"; // Assume this is re-exported or direct import
import { Property } from "@/types/property";

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL || "https://mock-n8n.com/webhook/translate";

export async function createProperty(prevState: any, formData: FormData) {
    const title_es = formData.get("title_es") as string;
    const description_es = formData.get("description_es") as string;

    if (!title_es || !description_es) {
        return { success: false, message: "Missing title or description" };
    }

    const id = crypto.randomUUID();
    const slug = slugify(title_es + "-" + id.substring(0, 8));

    const baseUrl = process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000";

    const callbackUrl = `${baseUrl}/api/webhooks/n8n`;

    const newProperty: Property = {
        id,
        slug,
        title: { es: title_es },
        description: { es: description_es },
        price: Number(formData.get("price")),
        currency: formData.get("currency") as any,
        type: formData.get("type") as any,
        status: formData.get("status") as any,
        location: {
            lat: Number(formData.get("lat")),
            lng: Number(formData.get("lng")),
            city: formData.get("city") as string,
            address: formData.get("address") as string,
        },
        features: ["New Listing"],
        images: [formData.get("image_url") as string || "/images/prop1-1.jpg"],
        agentId: "user-current",
        createdAt: new Date().toISOString(),
    };

    const saved = await saveProperty(newProperty);
    if (!saved) return { success: false, message: "Failed to save property to database" };

    try {
        console.log("🚀 Triggering n8n webhook...", N8N_WEBHOOK_URL);
        await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: newProperty.id,
                title_es,
                description_es,
                callbackUrl
            })
        });
    } catch (err) {
        console.error("Failed to trigger n8n", err);
    }

    return { success: true, message: "Property created! Translation started in background." };
}

export async function updateProperty(prevState: any, formData: FormData) {
    const id = formData.get("id") as string;
    const title_es = formData.get("title_es") as string;
    const description_es = formData.get("description_es") as string;
    const image_url = formData.get("image_url") as string;

    if (!id) return { success: false, message: "Missing Property ID" };

    const existing = await import("./api").then(mod => mod.getPropertyById(id));
    if (!existing) return { success: false, message: "Property not found" };

    const updatedProperty: Property = {
        ...existing,
        title: { ...existing.title, es: title_es },
        description: { ...existing.description, es: description_es },
        price: Number(formData.get("price")),
        currency: formData.get("currency") as any,
        type: formData.get("type") as any,
        status: formData.get("status") as any,
        location: {
            ...existing.location,
            lat: Number(formData.get("lat")),
            lng: Number(formData.get("lng")),
            city: formData.get("city") as string,
            address: formData.get("address") as string,
        },
        images: [image_url],
    };

    const saved = await saveProperty(updatedProperty);
    if (!saved) return { success: false, message: "Failed to save property" };

    return { success: true, message: "Property updated successfully!" };
}
