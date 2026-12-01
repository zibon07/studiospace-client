import { ShieldCheck, BadgeCheck, Wrench, Headset } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Liability Protection",
    text: "Every booking is covered, so hosts and creators can focus on the work.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Profiles",
    text: "Hosts and creators are identity-checked before they can list or book.",
  },
  {
    icon: Wrench,
    title: "Equipment Safety",
    text: "Studio gear is checked against our safety standards before listing.",
  },
  {
    icon: Headset,
    title: "24/7 Host Support",
    text: "Our support team is available around the clock, every day.",
  },
];

export default function HostGuarantee() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading
        title="Host Guarantee & Creator Support"
        subtitle="Book and host with confidence. We've got your back."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {guarantees.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex h-full flex-col rounded-xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 text-white">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}