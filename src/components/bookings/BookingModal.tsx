"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import type { Studio } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

type Props = {
    studio: Studio;
    user: { name: string; email: string };
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

export default function BookingModal({ studio, user, open, onOpenChange }: Props) {
    const router = useRouter();
    const [date, setDate] = useState("");
    const [start, setStart] = useState("");
    const [end, setEnd] = useState("");
    const [loading, setLoading] = useState(false);

    const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
    const minutes = start && end ? toMin(end) - toMin(start) : 0;
    const hours = minutes > 0 ? Number((minutes / 60).toFixed(2)) : 0;
    const total = hours * studio.hourlyRate;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (minutes < 60) {
            toast.error("Minimum booking is 1 hour, and the end time must be after the start time");
            return;
        }

        setLoading(true);
        try {
            await api("/api/bookings", {
                method: "POST",
                body: JSON.stringify({
                    studioId: studio._id,
                    date,
                    startTime: start,
                    endTime: end,
                    userName: user.name,
                    userEmail: user.email,
                }),
            });
            toast.success("Booking request sent! Track it in My Bookings.");
            onOpenChange(false);
            router.push("/my-bookings");
        } catch (err) {
            toast.error((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={(o) => !loading && onOpenChange(o)}>
            <DialogContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>Book {studio.title}</DialogTitle>
                        <DialogDescription>
                            Choose your date and shoot hours. The host will confirm your request.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-2">
                        <Label htmlFor="date">Date</Label>
                        <Input
                            id="date"
                            type="date"
                            min={today}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                            <Label htmlFor="start">Start time</Label>
                            <Input
                                id="start"
                                type="time"
                                value={start}
                                onChange={(e) => setStart(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="end">End time</Label>
                            <Input
                                id="end"
                                type="time"
                                value={end}
                                onChange={(e) => setEnd(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Price summary */}
                    <div className="space-y-2 rounded-lg border bg-muted/40 p-4 text-sm">
                        <div className="flex justify-between text-muted-foreground">
                            <span>
                                ${studio.hourlyRate} × {hours} hr
                            </span>
                            <span>${total}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>Security deposit</span>
                            <span>${studio.securityDeposit}</span>
                        </div>
                        <div className="flex justify-between border-t pt-2 text-base font-semibold">
                            <span>Booking total</span>
                            <span className="text-primary">${total}</span>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            disabled={loading}
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Send Request
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}