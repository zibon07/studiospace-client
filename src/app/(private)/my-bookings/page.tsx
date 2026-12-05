"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { CalendarDays, CalendarX2, Clock, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { STATUS_STYLES, fmtDate, fmtTime } from "@/lib/booking";
import type { Booking } from "@/types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export default function MyBookingsPage() {
    const { data: session } = authClient.useSession();
    const email = session?.user.email;

    const [bookings, setBookings] = useState<Booking[] | null>(null); // null = loading
    const [target, setTarget] = useState<Booking | null>(null); // booking awaiting cancel
    const [cancelling, setCancelling] = useState(false);

    useEffect(() => {
        if (!email) return;
        api<Booking[]>(`/api/my-bookings?email=${encodeURIComponent(email)}`)
            .then(setBookings)
            .catch((err: Error) => {
                toast.error(err.message);
                setBookings([]);
            });
    }, [email]);

    const confirmCancel = async () => {
        if (!target || !email) return;
        setCancelling(true);
        try {
            await api(`/api/bookings/${target._id}/cancel`, {
                method: "PATCH",
                body: JSON.stringify({ email }),
            });
            setBookings((prev) =>
                prev?.map((b) => (b._id === target._id ? { ...b, status: "Cancelled" } : b)) ?? []
            );
            toast.success("Booking cancelled");
            setTarget(null);
        } catch (err) {
            toast.error((err as Error).message);
        } finally {
            setCancelling(false);
        }
    };

    return (
        <div className="mx-auto max-w-5xl px-4 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">My Bookings</h1>
                <p className="mt-1 text-muted-foreground">Track your studio reservations.</p>
            </div>

            {/* Loading */}
            {bookings === null && (
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-40 w-full rounded-xl" />
                    ))}
                </div>
            )}

            {/* Empty */}
            {bookings?.length === 0 && (
                <div className="flex flex-col items-center rounded-xl border border-dashed px-4 py-16 text-center">
                    <CalendarX2 className="mb-4 h-12 w-12 text-primary" />
                    <h2 className="text-xl font-semibold">No bookings yet</h2>
                    <p className="mb-6 mt-2 max-w-sm text-muted-foreground">
                        When you reserve a studio, it will show up here so you can track its
                        status.
                    </p>
                    <Button nativeButton={false} render={<Link href="/studios" />}>
                        Explore Studios
                    </Button>
                </div>
            )}

            {/* List */}
            {bookings && bookings.length > 0 && (
                <div className="space-y-4">
                    {bookings.map((b) => (
                        <div
                            key={b._id}
                            className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row"
                        >
                            <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:w-56">
                                <Image
                                    src={b.studioImage}
                                    alt={b.studioTitle}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 224px"
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex flex-1 flex-col justify-between gap-3">
                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Link
                                            href={`/studios/${b.studioId}`}
                                            className="text-lg font-semibold hover:text-primary"
                                        >
                                            {b.studioTitle}
                                        </Link>
                                        <span
                                            className={`rounded-full px-3 py-0.5 text-xs font-semibold ${STATUS_STYLES[b.status]}`}
                                        >
                                            {b.status}
                                        </span>
                                    </div>
                                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <CalendarDays className="h-4 w-4" /> {fmtDate(b.date)}
                                    </p>
                                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Clock className="h-4 w-4" /> {fmtTime(b.startTime)} to {fmtTime(b.endTime)} ({b.hours} hr)
                                    </p>
                                    <p className="text-sm">
                                        <span className="font-semibold text-primary">${b.totalPrice}</span>
                                        <span className="text-muted-foreground"> total · Deposit ${b.securityDeposit}</span>
                                    </p>
                                </div>

                                {b.status === "Pending" && (
                                    <div>
                                        <Button variant="destructive" size="sm" onClick={() => setTarget(b)}>
                                            Cancel Booking
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Cancel confirmation modal */}
            <Dialog open={!!target} onOpenChange={(o) => !o && !cancelling && setTarget(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Cancel this booking?</DialogTitle>
                        <DialogDescription>
                            Your request for &quot;{target?.studioTitle}&quot; on{" "}
                            {target && fmtDate(target.date)} will be cancelled. You can book
                            again later if the slot is free.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" disabled={cancelling} onClick={() => setTarget(null)}>
                            Keep Booking
                        </Button>
                        <Button variant="destructive" disabled={cancelling} onClick={confirmCancel}>
                            {cancelling && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Yes, cancel it
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}