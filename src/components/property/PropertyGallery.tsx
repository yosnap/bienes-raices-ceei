export default function PropertyGallery({ images, title }: { images: string[]; title: string }) {
    // Simple grid for MVP, can be enhanced to a carousel later
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="md:col-span-2 relative aspect-video overflow-hidden rounded-xl bg-muted">
                {/* In a real app use next/image. Using img for mock data simplicity as paths might vary */}
                <img
                    src={images[0]}
                    alt={`${title} - Main View`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
            </div>
            {images.slice(1).map((img, idx) => (
                <div key={idx} className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                    <img
                        src={img}
                        alt={`${title} - View ${idx + 2}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                </div>
            ))}
        </div>
    );
}
