import type { Booking } from "@/types";

export const STATUS_STYLES: Record<Booking["status"], string> = {
    Pending: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    Confirmed: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
    Completed: "bg-primary/15 text-primary",
    Cancelled: "bg-red-500/15 text-red-700 dark:text-red-400",
};

export const fmtDate = (d: string) =>
    new Date(`${d}T00:00:00`).toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
    });

export const fmtTime = (t: string) => {
    const h = Number(t.slice(0, 2));
    return `${h % 12 || 12}:${t.slice(3)} ${h < 12 ? "AM" : "PM"}`;
};