import { redirect, notFound } from "next/navigation";
import { getPropertyById } from "@/lib/api";
import EditPropertyForm from "./EditPropertyForm";

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
    //   const session = await auth();
    //   if (!session) redirect("/login");

    const { id } = await params;
    const property = await getPropertyById(id);

    if (!property) return notFound();

    return <EditPropertyForm property={property} />;
}
