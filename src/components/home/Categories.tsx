import Link from "next/link";
import { Camera, Clapperboard, Mic, Music, Palette } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const categories = [
  { name: "Photo Studio", icon: Camera, text: "Cyc walls and natural light spaces" },
  { name: "Film Stage", icon: Clapperboard, text: "Sound stages for cinema and video" },
  { name: "Podcast Lounge", icon: Mic, text: "Cozy, soundproofed recording rooms" },
  { name: "Music Suite", icon: Music, text: "Pro recording and rehearsal suites" },
  { name: "Workshop", icon: Palette, text: "Art and craft workshop spaces" },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading
        title="Browse by Studio Category"
        subtitle="Pick the kind of space your project needs."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map(({ name, icon: Icon, text }) => (
          <Link
            key={name}
            href={`/studios?category=${encodeURIComponent(name)}`}
            className="group flex h-full flex-col items-center rounded-xl border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md"
          >
            <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-7 w-7" />
            </div>
            <h3 className="font-semibold">{name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}