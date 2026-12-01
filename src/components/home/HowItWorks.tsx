import { Search, Clock, CalendarCheck, Clapperboard } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
    {
        icon: Search,
        title: "Discover Spaces",
        text: "Browse studios by category, location and price to find the right fit.",
    },
    {
        icon: Clock,
        title: "Select Shoot Hours",
        text: "Pick your date and time slot, with the full price shown upfront.",
    },
    {
        icon: CalendarCheck,
        title: "Book Instantly",
        text: "Send your request in one click and track its status in My Bookings.",
    },
    {
        icon: Clapperboard,
        title: "Create & Produce",
        text: "Arrive, set up and focus on making great work.",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="scroll-mt-20 bg-muted/40 py-16">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    title="How Booking Works"
                    subtitle="From first search to final shot in four simple steps."
                />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map(({ icon: Icon, title, text }, i) => (
                        <div
                            key={title}
                            className="relative h-full rounded-xl border bg-card p-6 text-center"
                        >
                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-fuchsia-500 px-3 py-0.5 text-xs font-semibold text-white">
                                Step {i + 1}
                            </span>
                            <div className="mx-auto mb-4 mt-2 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Icon className="h-7 w-7" />
                            </div>
                            <h3 className="font-semibold">{title}</h3>
                            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}