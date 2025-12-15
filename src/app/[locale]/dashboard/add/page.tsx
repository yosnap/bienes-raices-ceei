"use client";

import { useActionState } from "react";
import { createProperty } from "@/lib/actions"; // We will create this
import { useRouter } from "next/navigation";

export default function AddPropertyPage() {
    const [state, action, isPending] = useActionState(createProperty, null);
    const router = useRouter();

    if (state?.success) {
        // Redirect or show success
        // In a real app we might redirect to dashboard
        // router.push("/dashboard");
        // But let's show a success message first
    }

    return (
        <div className="container mx-auto p-6 max-w-2xl">
            <h1 className="text-2xl font-bold mb-6">Agregar Nueva Propiedad</h1>

            <form action={action} className="space-y-6 bg-card p-6 rounded-xl border">

                {/* Basic Info */}
                <div className="grid gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Título (Español)</label>
                        <input name="title_es" required className="w-full px-3 py-2 border rounded-md" placeholder="Ej: Apartamento luminoso en centro" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Descripción (Español)</label>
                        <textarea name="description_es" required rows={4} className="w-full px-3 py-2 border rounded-md" placeholder="Descripción detallada..." />
                        <p className="text-xs text-muted-foreground mt-1">
                            La descripción será traducida automáticamente a EN, FR, DE, PT por nuestra IA.
                        </p>
                    </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Precio</label>
                        <input name="price" type="number" required className="w-full px-3 py-2 border rounded-md" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Moneda</label>
                        <select name="currency" className="w-full px-3 py-2 border rounded-md">
                            <option value="EUR">EUR</option>
                            <option value="USD">USD</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Tipo</label>
                        <select name="type" className="w-full px-3 py-2 border rounded-md">
                            <option value="apartment">Apartamento</option>
                            <option value="house">Casa</option>
                            <option value="land">Terreno</option>
                            <option value="commercial">Comercial</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Estado</label>
                        <select name="status" className="w-full px-3 py-2 border rounded-md">
                            <option value="sale">Venta</option>
                            <option value="rent">Alquiler</option>
                        </select>
                    </div>
                </div>

                {/* Location (Mocking Lat/Lng for simplicity or manual input) */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Ciudad</label>
                        <input name="city" required className="w-full px-3 py-2 border rounded-md" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Dirección</label>
                        <input name="address" required className="w-full px-3 py-2 border rounded-md" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Latitud</label>
                        <input name="lat" type="number" step="any" required className="w-full px-3 py-2 border rounded-md" defaultValue={40.4168} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Longitud</label>
                        <input name="lng" type="number" step="any" required className="w-full px-3 py-2 border rounded-md" defaultValue={-3.7038} />
                    </div>
                </div>

                {/* Images (Mock URLs for now) */}
                <div>
                    <label className="block text-sm font-medium mb-1">URL Imagen Principal</label>
                    <input name="image_url" defaultValue="/images/prop1-1.jpg" className="w-full px-3 py-2 border rounded-md" />
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-lg hover:bg-primary/90 transition"
                >
                    {isPending ? "Guardando y Traduciendo..." : "Guardar Propiedad"}
                </button>

                {state?.success && (
                    <div className="p-3 bg-green-100 text-green-800 rounded">
                        {state.message}
                    </div>
                )}
            </form>
        </div>
    );
}
