import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { getProperties } from "@/lib/api";
import { Link } from "@/i18n/routing";

export default async function DashboardPage() {
    // const session = await auth();
    // if (!session) redirect("/login");
    const session = { user: { name: "Demo User", id: "user-1" } }; // Mock session

    // In a real app we would filter properties by user ID
    // For MVP we just show all or empty if we haven't linked them properly
    const properties = await getProperties();
    const myProperties = properties; // .filter(p => p.agentId === session.user.id) // Mock logic

    return (
        <div className="min-h-screen bg-background">
            <header className="border-b p-4 flex justify-between items-center bg-card">
                <h1 className="text-xl font-bold">Dashboard</h1>
                <div className="flex items-center gap-4">
                    <span>Welcome, {session.user?.name}</span>
                    <form action={async () => {
                        "use server"
                        await signOut()
                    }}>
                        <button className="text-sm text-red-500 hover:underline">Sign Out</button>
                    </form>
                </div>
            </header>

            <main className="container mx-auto p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">My Properties</h2>
                    <Link href="/dashboard/add">
                        <button className="bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90">
                            + Add Property
                        </button>
                    </Link>
                </div>

                <div className="grid gap-4">
                    {myProperties.map(p => (
                        <div key={p.id} className="p-4 border rounded-lg bg-card flex justify-between items-center shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-muted rounded overflow-hidden">
                                    <img src={p.images[0]} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-bold">{p.title['es'] || p.slug}</h3>
                                    <p className="text-sm text-muted-foreground">{p.location.city} - {p.price} {p.currency}</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Link href={`/dashboard/edit/${p.id}`} className="text-sm border px-3 py-1 rounded hover:bg-muted">Edit</Link>
                                <button className="text-sm border px-3 py-1 rounded text-red-500 hover:bg-red-50">Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
