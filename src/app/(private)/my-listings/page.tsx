"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Loader2, MapPin, Pencil, Plus, Trash2, Warehouse } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import type { Studio } from "@/types";
import { Badge } from "@/components/ui/badge";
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

export default function MyListingsPage() {
    const { data: session } = authClient.useSession();
    const email = session?.user.email;

    const [studios, setStudios] = useState<Studio[] | null>(null); // null = loading
    const [target, setTarget] = useState<Studio | null>(null); // studio awaiting delete
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        if (!email) return;
        api<Studio[]>(`/api/my-studios?email=${encodeURIComponent(email)}`)
            .then(setStudios)
            .catch((err: Error) => {
                toast.error(err.message);
                setStudios([]);
            });
    }, [email]);

    const confirmDelete = async () => {
        if (!target) return;
        setDeleting(true);
        try {
            await api(`/api/studios/${target._id}`, { method: "DELETE" });
            setStudios((prev) => prev?.filter((s) => s._id !== target._id) ?? []);
            toast.success("Studio deleted successfully");
            setTarget(null);
        } catch (err) {
            toast.error((err as Error).message);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="mx-auto max-w-5xl px-4 py-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-bold">My Studio Listings</h1>
                    <p className="mt-1 text-muted-foreground">Manage the spaces you host.</p>
                </div>
                <Button nativeButton={false} render={<Link href="/add-studio" />}>
                    <Plus className="mr-2 h-4 w-4" /> Add New Studio
                </Button>
            </div>

            {/* Loading */}
            {studios === null && (
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-36 w-full rounded-xl" />
                    ))}
                </div>
            )}

            {/* Empty */}
            {studios?.length === 0 && (
                <div className="flex flex-col items-center rounded-xl border border-dashed px-4 py-16 text-center">
                    <Warehouse className="mb-4 h-12 w-12 text-primary" />
                    <h2 className="text-xl font-semibold">No listings yet</h2>
                    <p className="mb-6 mt-2 max-w-sm text-muted-foreground">
                        You haven&apos;t listed a studio. Add your first space and start
                        welcoming creators.
                    </p>
                    <Button nativeButton={false} render={<Link href="/add-studio" />}>
                        List Your First Studio
                    </Button>
                </div>
            )}

            {/* List */}
            {studios && studios.length > 0 && (
                <div className="space-y-4">
                    {studios.map((studio) => (
                        <div
                            key={studio._id}
                            className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row"
                        >
                            <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:w-56">
                                <Image
                                    src={studio.image}
                                    alt={studio.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 224px"
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex flex-1 flex-col justify-between gap-3">
                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="text-lg font-semibold">{studio.title}</h2>
                                        <Badge variant="secondary">{studio.category}</Badge>
                                    </div>
                                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                                        <MapPin className="h-4 w-4" /> {studio.location}
                                    </p>
                                    <p className="text-sm">
                                        <span className="font-semibold text-primary">${studio.hourlyRate}</span>
                                        <span className="text-muted-foreground"> / hr · Deposit ${studio.securityDeposit}</span>
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        nativeButton={false}
                                        render={<Link href={`/studios/edit/${studio._id}`} />}
                                    >
                                        <Pencil className="mr-2 h-4 w-4" /> Update
                                    </Button>
                                    <Button variant="destructive" size="sm" onClick={() => setTarget(studio)}>
                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Delete confirmation modal */}
            <Dialog open={!!target} onOpenChange={(open) => !open && !deleting && setTarget(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete this studio?</DialogTitle>
                        <DialogDescription>
                            &quot;{target?.title}&quot; will be permanently removed. This action
                            cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" disabled={deleting} onClick={() => setTarget(null)}>
                            Cancel
                        </Button>
                        <Button variant="destructive" disabled={deleting} onClick={confirmDelete}>
                            {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Yes, delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}