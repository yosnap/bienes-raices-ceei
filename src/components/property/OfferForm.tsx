"use client";

import { useActionState } from "react";
import { submitOffer } from "@/lib/actions";

export default function OfferForm({ propertyId }: { propertyId: string }) {
    const [state, action, isPending] = useActionState(submitOffer, null);

    return (
        <form action={action} className="space-y-4">
            <input type="hidden" name="propertyId" value={propertyId} />

            <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-3 py-2 border rounded-md"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border rounded-md"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Offer Amount</label>
                <div className="relative">
                    <input
                        type="number"
                        name="amount"
                        required
                        className="w-full pl-8 px-3 py-2 border rounded-md"
                    />
                    <span className="absolute left-3 top-2 text-muted-foreground">€</span>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Message (Optional)</label>
                <textarea
                    name="message"
                    className="w-full px-3 py-2 border rounded-md"
                    rows={3}
                />
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary/90 transition disabled:opacity-50"
            >
                {isPending ? "Sending..." : "Submit Offer"}
            </button>

            {state?.success && (
                <div className="p-3 bg-green-100 text-green-700 rounded-md text-sm">
                    {state.message}
                </div>
            )}

            {state?.success === false && (
                <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm">
                    {state.message}
                </div>
            )}
        </form>
    );
}
