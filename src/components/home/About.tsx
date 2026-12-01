import { Users, Sparkles, HeartHandshake } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const values = [
  { icon: Users, title: "Built for Creators", text: "Made for photographers, filmmakers, podcasters and musicians." },
  { icon: Sparkles, title: "Spaces That Inspire", text: "Every listing is a space owners are proud to share." },
  { icon: HeartHandshake, title: "Peer to Peer", text: "Creators and hosts connect directly, with fair and transparent pricing." },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-muted/40 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          title="About StudioSpace"
          subtitle="We believe great work needs the right space. StudioSpace connects creators with studio owners, so every shoot, session and project has a place to happen."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="h-full rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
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