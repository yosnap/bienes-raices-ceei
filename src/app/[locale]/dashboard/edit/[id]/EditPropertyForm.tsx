"use client";

import { useActionState } from "react";
import { updateProperty } from "@/lib/actions";
import { Property } from "@/types/property";
import { useRouter } from "next/navigation";

export default function EditPropertyPage({
    property
}: {
    property: Property
}) {
    const [state, action, isPending] = useActionState(updateProperty, null);
    const router = useRouter();

    if (state?.success) {
        // In a real app, maybe redirect or show toast
    }

    return (
        <div className="container mx-auto p-6 max-w-2xl">
            <h1 className="text-2xl font-bold mb-6">Editar Propiedad: {property.slug}</h1>

            <form action={action} className="space-y-6 bg-card p-6 rounded-xl border">
                <input type="hidden" name="id" value={property.id} />

                {/* Basic Info */}
                <div className="grid gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Título (Español)</label>
                        <input
                            name="title_es"
                            required
                            defaultValue={property.title['es']}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Descripción (Español)</label>
                        <textarea
                            name="description_es"
                            required
                            rows={4}
                            defaultValue={property.description['es']}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                            Si editas esto, n8n NO se disparará automáticamente en este MVP.
                        </p>
                    </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Precio</label>
                        <input
                            name="price"
                            type="number"
                            required
                            defaultValue={property.price}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Moneda</label>
                        <select
                            name="currency"
                            defaultValue={property.currency}
                            className="w-full px-3 py-2 border rounded-md"
                        >
                            <option value="EUR">EUR</option>
                            <option value="USD">USD</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Tipo</label>
                        <select
                            name="type"
                            defaultValue={property.type}
                            className="w-full px-3 py-2 border rounded-md"
                        >
                            <option value="apartment">Apartamento</option>
                            <option value="house">Casa</option>
                            <option value="land">Terreno</option>
                            <option value="commercial">Comercial</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Estado</label>
                        <select
                            name="status"
                            defaultValue={property.status}
                            className="w-full px-3 py-2 border rounded-md"
                        >
                            <option value="sale">Venta</option>
                            <option value="rent">Alquiler</option>
                        </select>
                    </div>
                </div>

                {/* Location */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Ciudad</label>
                        <input
                            name="city"
                            required
                            defaultValue={property.location.city}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Dirección</label>
                        <input
                            name="address"
                            required
                            defaultValue={property.location.address}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Latitud</label>
                        <input
                            name="lat"
                            type="number"
                            step="any"
                            required
                            defaultValue={property.location.lat}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Longitud</label>
                        <input
                            name="lng"
                            type="number"
                            step="any"
                            required
                            defaultValue={property.location.lng}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>
                </div>

                {/* Images */}
                <div>
                    <label className="block text-sm font-medium mb-1">URL Imagen Principal</label>
                    <input
                        name="image_url"
                        defaultValue={property.images[0]}
                        className="w-full px-3 py-2 border rounded-md"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                        Cambia esta URL para actualizar la imagen del inmueble.
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-lg hover:bg-primary/90 transition"
                >
                    {isPending ? "Guardando Cambios..." : "Actualizar Propiedad"}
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
