"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowRight, Warehouse } from "lucide-react";
import { api } from "@/lib/api";
import type { Studio } from "@/types";
import StudioCard from "@/components/studios/StudioCard";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function FeaturedStudios() {
    const [studios, setStudios] = useState<Studio[] | null>(null); // null = loading

    useEffect(() => {
        api<Studio[]>("/api/studios?limit=6&sort=rating")
            .then(setStudios)
            .catch((err: Error) => {
                toast.error(err.message);
                setStudios([]);
            });
    }, []);

    return (
        <section className="border-t">
            <div className="mx-auto max-w-7xl px-4 py-16">
                <SectionHeading
                    title="Featured Studios"
                    subtitle="Our top-rated spaces, loved by creators."
                />

                {/* Loading */}
                {studios === null && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <Skeleton key={i} className="h-96 w-full rounded-xl" />
                        ))}
                    </div>
                )}

                {/* Empty */}
                {studios?.length === 0 && (
                    <div className="flex flex-col items-center rounded-xl border border-dashed px-4 py-16 text-center">
                        <Warehouse className="mb-4 h-12 w-12 text-primary" />
                        <h3 className="text-xl font-semibold">No studios listed yet</h3>
                        <p className="mb-6 mt-2 max-w-sm text-muted-foreground">
                            Be the first to share a creative space with the community.
                        </p>
                        <Button nativeButton={false} render={<Link href="/add-studio" />}>
                            List a Studio
                        </Button>
                    </div>
                )}

                {/* Grid */}
                {studios && studios.length > 0 && (
                    <>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {studios.map((studio) => (
                                <StudioCard key={studio._id} studio={studio} />
                            ))}
                        </div>
                        <div className="mt-10 text-center">
                            <Button
                                variant="outline"
                                size="lg"
                                nativeButton={false}
                                render={<Link href="/studios" />}
                            >
                                View All Studios <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}