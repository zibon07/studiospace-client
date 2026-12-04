"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Check, Mail, MapPin, Star, Users } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import type { Studio } from "@/types";
import PageLoader from "@/components/shared/PageLoader";
import BookingModal from "@/components/bookings/BookingModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Stars({ value }: { value: number }) {
    return (
        <span className="flex">
            {[1, 2, 3, 4, 5].map((n) => (
                <Star
                    key={n}
                    className={`h-4 w-4 ${n <= Math.round(value)
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/40"
                        }`}
                />
            ))}
        </span>
    );
}

function Message({ title, text }: { title: string; text: string }) {
    return (
        <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="mb-6 mt-2 text-muted-foreground">{text}</p>
            <Button nativeButton={false} render={<Link href="/studios" />}>
                Back to Studios
            </Button>
        </div>
    );
}

function StudioDetails() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const pathname = usePathname();
    const { data: session } = authClient.useSession();

    const [studio, setStudio] = useState<Studio | null>(null);
    const [error, setError] = useState("");
    const [bookingOpen, setBookingOpen] = useState(false);

    useEffect(() => {
        api<Studio>(`/api/studios/${id}`)
            .then(setStudio)
            .catch((err: Error) => setError(err.message));
    }, [id]);

    if (error) return <Message title="Studio not found" text={error} />;
    if (!studio) return <PageLoader />;

    const images = [studio.image, ...(studio.gallery ?? [])];
    const reviews = studio.reviews ?? [];

    const handleBook = () => {
        if (!session) {
            toast.info("Please log in to book this studio");
            router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
            return;
        }
        setBookingOpen(true);
    };

    const isOwner = session?.user.email === studio.ownerEmail;

    return (
        <div className="mx-auto max-w-7xl px-4 py-10">
            <div className="grid gap-8 lg:grid-cols-3">
                {/* Left column */}
                <div className="space-y-8 lg:col-span-2">
                    {/* Gallery */}
                    <Swiper
                        modules={[Navigation, Pagination]}
                        navigation
                        pagination={{ clickable: true }}
                        loop={images.length > 1}
                        style={{ "--swiper-theme-color": "#ffffff" } as React.CSSProperties}
                        className="aspect-video w-full overflow-hidden rounded-xl bg-muted"
                    >
                        {images.map((src, i) => (
                            <SwiperSlide key={src + i}>
                                <div className="relative h-full w-full">
                                    <Image
                                        src={src}
                                        alt={`${studio.title} photo ${i + 1}`}
                                        fill
                                        priority={i === 0}
                                        sizes="(max-width: 1024px) 100vw, 66vw"
                                        className="object-cover"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Title */}
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge>{studio.category}</Badge>
                            <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Stars value={studio.rating} />
                                {studio.rating > 0
                                    ? `${studio.rating.toFixed(1)} (${reviews.length} review${reviews.length === 1 ? "" : "s"})`
                                    : "New listing"}
                            </span>
                        </div>
                        <h1 className="text-3xl font-bold sm:text-4xl">{studio.title}</h1>
                        <p className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="h-4 w-4" /> {studio.location}
                        </p>
                    </div>

                    {/* Overview */}
                    <section>
                        <h2 className="mb-3 text-xl font-semibold">About this space</h2>
                        <p className="whitespace-pre-line text-muted-foreground">{studio.overview}</p>
                    </section>

                    {/* Specs */}
                    <section>
                        <h2 className="mb-3 text-xl font-semibold">Specifications</h2>
                        <div className="grid gap-4 sm:grid-cols-3">
                            {[
                                { label: "Hourly rate", value: `$${studio.hourlyRate}` },
                                { label: "Security deposit", value: `$${studio.securityDeposit}` },
                                { label: "Max capacity", value: `${studio.maxCapacity} people` },
                            ].map((s) => (
                                <div key={s.label} className="rounded-xl border bg-card p-4">
                                    <p className="text-sm text-muted-foreground">{s.label}</p>
                                    <p className="mt-1 text-lg font-semibold">{s.value}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Amenities */}
                    <section>
                        <h2 className="mb-3 text-xl font-semibold">Amenities</h2>
                        {studio.amenities.length === 0 ? (
                            <p className="text-muted-foreground">
                                The host hasn&apos;t listed any amenities yet.
                            </p>
                        ) : (
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {studio.amenities.map((a) => (
                                    <li key={a} className="flex items-center gap-2">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <Check className="h-4 w-4" />
                                        </span>
                                        {a}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    {/* Reviews */}
                    <section>
                        <h2 className="mb-3 text-xl font-semibold">Reviews</h2>
                        {reviews.length === 0 ? (
                            <p className="text-muted-foreground">
                                No reviews yet. Be the first to book and share your experience.
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {reviews.map((r, i) => (
                                    <div key={i} className="rounded-xl border bg-card p-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-3">
                                                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 font-semibold text-primary">
                                                    {r.name[0]}
                                                </span>
                                                <div>
                                                    <p className="font-medium">{r.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {new Date(r.createdAt).toLocaleDateString("en-US", {
                                                            year: "numeric",
                                                            month: "short",
                                                            day: "numeric",
                                                        })}
                                                    </p>
                                                </div>
                                            </div>
                                            <Stars value={r.rating} />
                                        </div>
                                        <p className="mt-3 text-sm text-muted-foreground">{r.comment}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                {/* Right column */}
                <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
                    <div className="rounded-xl border bg-card p-6">
                        <p>
                            <span className="text-3xl font-bold text-primary">${studio.hourlyRate}</span>
                            <span className="text-muted-foreground"> / hour</span>
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            <li className="flex justify-between">
                                <span>Security deposit</span>
                                <span className="font-medium text-foreground">${studio.securityDeposit}</span>
                            </li>
                            <li className="flex justify-between">
                                <span className="flex items-center gap-1">
                                    <Users className="h-4 w-4" /> Capacity
                                </span>
                                <span className="font-medium text-foreground">{studio.maxCapacity} people</span>
                            </li>
                        </ul>
                        <Button size="lg" className="mt-6 w-full" onClick={handleBook} disabled={isOwner}>
                            {isOwner ? "This is your studio" : "Book Workspace Now"}
                        </Button>
                        <p className="mt-3 text-center text-xs text-muted-foreground">
                            Your request is saved as Pending until it is confirmed.
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-6">
                        <h3 className="mb-4 font-semibold">Hosted by</h3>
                        <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-lg font-semibold text-white">
                                {studio.ownerName[0]}
                            </span>
                            <div className="min-w-0">
                                <p className="font-medium">{studio.ownerName}</p>
                                <a
                                    href={`mailto:${studio.ownerEmail}`}
                                    className="flex items-center gap-1 truncate text-sm text-muted-foreground hover:text-primary"
                                >
                                    <Mail className="h-4 w-4 shrink-0" /> {studio.ownerEmail}
                                </a>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            {session && (
                <BookingModal
                    studio={studio}
                    user={{ name: session.user.name, email: session.user.email }}
                    open={bookingOpen}
                    onOpenChange={setBookingOpen}
                />
            )}
        </div>
    );
}

export default function StudioDetailsPage() {
    return (
        <Suspense fallback={<PageLoader />}>
            <StudioDetails />
        </Suspense>
    );
}