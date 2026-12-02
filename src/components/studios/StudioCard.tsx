import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Users } from "lucide-react";
import type { Studio } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function StudioCard({ studio }: { studio: Studio }) {
    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:shadow-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <Image
                    src={studio.image}
                    alt={studio.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute left-3 top-3">{studio.category}</Badge>
                <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-xs font-semibold backdrop-blur">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {studio.rating > 0 ? studio.rating.toFixed(1) : "New"}
                </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-4">
                <h3 className="line-clamp-1 text-lg font-semibold">{studio.title}</h3>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span className="line-clamp-1">{studio.location}</span>
                </p>

                <div className="mt-auto flex items-center justify-between pt-1">
                    <p>
                        <span className="text-xl font-bold text-primary">${studio.hourlyRate}</span>
                        <span className="text-sm text-muted-foreground"> / hr</span>
                    </p>
                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" /> {studio.maxCapacity}
                    </p>
                </div>

                <Button className="w-full" nativeButton={false} render={<Link href={`/studios/${studio._id}`} />}>
                    View Details
                </Button>
            </div>
        </div>
    );
}