"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  CalendarDays,
  CircleCheck,
  Clock,
  DollarSign,
  Hourglass,
  Inbox,
  Loader2,
  Mail,
  Warehouse,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { STATUS_STYLES, fmtDate, fmtTime } from "@/lib/booking";
import type { Booking, Studio } from "@/types";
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

const FILTERS = ["All", "Pending", "Confirmed", "Completed", "Cancelled"] as const;

const SUCCESS: Record<Booking["status"], string> = {
  Pending: "Booking updated",
  Confirmed: "Booking confirmed",
  Completed: "Booking marked as completed",
  Cancelled: "Booking cancelled",
};

export default function DashboardPage() {
  const { data: session } = authClient.useSession();
  const email = session?.user.email;

  const [bookings, setBookings] = useState<Booking[] | null>(null); // null = loading
  const [listings, setListings] = useState<number | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [target, setTarget] = useState<Booking | null>(null); // booking awaiting decline/cancel

  useEffect(() => {
    if (!email) return;
    const q = encodeURIComponent(email);
    api<Booking[]>(`/api/host-bookings?email=${q}`)
      .then(setBookings)
      .catch((err: Error) => {
        toast.error(err.message);
        setBookings([]);
      });
    api<Studio[]>(`/api/my-studios?email=${q}`)
      .then((list) => setListings(list.length))
      .catch(() => setListings(0));
  }, [email]);

  const updateStatus = async (b: Booking, status: Booking["status"]) => {
    if (!email) return;
    setBusyId(b._id);
    try {
      await api(`/api/bookings/${b._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, email }),
      });
      setBookings((prev) =>
        prev?.map((x) => (x._id === b._id ? { ...x, status } : x)) ?? []
      );
      toast.success(SUCCESS[status]);
      setTarget(null);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const count = (s: Booking["status"]) =>
    bookings?.filter((b) => b.status === s).length ?? 0;
  const earnings =
    bookings
      ?.filter((b) => b.status === "Confirmed" || b.status === "Completed")
      .reduce((sum, b) => sum + b.totalPrice, 0) ?? 0;

  const shown =
    bookings && (filter === "All" ? bookings : bookings.filter((b) => b.status === filter));

  const stats = [
    { label: "My listings", value: listings ?? "-", icon: Warehouse },
    { label: "Pending requests", value: count("Pending"), icon: Hourglass },
    { label: "Confirmed", value: count("Confirmed"), icon: CircleCheck },
    { label: "Earnings", value: `$${earnings}`, icon: DollarSign },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Host Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Manage booking requests for your studios.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" nativeButton={false} render={<Link href="/my-listings" />}>
            My Listings
          </Button>
          <Button nativeButton={false} render={<Link href="/add-studio" />}>
            Add New Studio
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-4 rounded-xl border bg-card p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-2xl font-bold">{bookings === null ? "-" : value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <h2 className="mb-3 text-xl font-semibold">Booking requests</h2>
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const selected = filter === f;
          const n = f === "All" ? bookings?.length ?? 0 : count(f);
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={selected}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "text-foreground/80 hover:border-primary hover:text-primary"
              }`}
            >
              {f} ({n})
            </button>
          );
        })}
      </div>

      {/* Loading */}
      {bookings === null && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      )}

      {/* Empty */}
      {shown?.length === 0 && (
        <div className="flex flex-col items-center rounded-xl border border-dashed px-4 py-16 text-center">
          <Inbox className="mb-4 h-12 w-12 text-primary" />
          <h3 className="text-xl font-semibold">
            {filter === "All" ? "No booking requests yet" : `No ${filter.toLowerCase()} bookings`}
          </h3>
          <p className="mb-6 mt-2 max-w-sm text-muted-foreground">
            {filter === "All"
              ? "When creators request your studios, you'll see them here."
              : "Try another filter to see your other requests."}
          </p>
          {filter === "All" ? (
            <Button
              nativeButton={false}
              render={<Link href={listings === 0 ? "/add-studio" : "/my-listings"} />}
            >
              {listings === 0 ? "List Your First Studio" : "View My Listings"}
            </Button>
          ) : (
            <Button onClick={() => setFilter("All")}>Show All</Button>
          )}
        </div>
      )}

      {/* List */}
      {shown && shown.length > 0 && (
        <div className="space-y-4">
          {shown.map((b) => {
            const busy = busyId === b._id;
            return (
              <div key={b._id} className="space-y-4 rounded-xl border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{b.studioTitle}</h3>
                    <a
                      href={`mailto:${b.userEmail}`}
                      className="mt-1 flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                    >
                      <Mail className="h-4 w-4" /> {b.userName} ({b.userEmail})
                    </a>
                  </div>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold ${STATUS_STYLES[b.status]}`}
                  >
                    {b.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" /> {fmtDate(b.date)}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4" /> {fmtTime(b.startTime)} to {fmtTime(b.endTime)} ({b.hours} hr)
                  </span>
                  <span className="font-semibold text-primary">${b.totalPrice}</span>
                </div>

                {b.status === "Pending" && (
                  <div className="flex gap-2">
                    <Button size="sm" disabled={busy} onClick={() => updateStatus(b, "Confirmed")}>
                      {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Confirm
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={busy}
                      onClick={() => setTarget(b)}
                    >
                      Decline
                    </Button>
                  </div>
                )}

                {b.status === "Confirmed" && (
                  <div className="flex gap-2">
                    <Button size="sm" disabled={busy} onClick={() => updateStatus(b, "Completed")}>
                      {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Mark Completed
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={busy}
                      onClick={() => setTarget(b)}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Decline / cancel confirmation */}
      <Dialog open={!!target} onOpenChange={(o) => !o && busyId === null && setTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {target?.status === "Pending" ? "Decline this request?" : "Cancel this booking?"}
            </DialogTitle>
            <DialogDescription>
              {target?.userName}&apos;s booking for &quot;{target?.studioTitle}&quot; on{" "}
              {target && fmtDate(target.date)} will be cancelled and the guest will see it as
              Cancelled in My Bookings.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" disabled={busyId !== null} onClick={() => setTarget(null)}>
              Go Back
            </Button>
            <Button
              variant="destructive"
              disabled={busyId !== null}
              onClick={() => target && updateStatus(target, "Cancelled")}
            >
              {busyId !== null && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Yes, cancel it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}