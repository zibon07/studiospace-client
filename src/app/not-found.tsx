import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const stripes = [80, 118, 156, 194, 232];

export default function NotFound() {
    return (
        <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
            <svg
                viewBox="0 0 320 240"
                className="mb-8 w-full max-w-xs text-primary"
                role="img"
                aria-label="A film clapperboard showing 404 under a spotlight"
            >
                <defs>
                    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Spotlight beam */}
                <polygon points="160,0 20,235 300,235" fill="url(#beam)" />

                {/* Clapperboard body */}
                <rect x="60" y="95" width="200" height="125" rx="12" className="fill-card stroke-primary" strokeWidth="3" />

                {/* Fixed top bar */}
                <rect x="60" y="95" width="200" height="24" rx="4" fill="currentColor" />
                {stripes.map((x) => (
                    <polygon
                        key={x}
                        points={`${x},95 ${x + 18},95 ${x + 4},119 ${x - 14},119`}
                        className="fill-card"
                    />
                ))}

                {/* Moving clapstick */}
                <g className="clapstick">
                    <rect x="60" y="65" width="200" height="28" rx="6" fill="currentColor" />
                    {stripes.map((x) => (
                        <polygon
                            key={x}
                            points={`${x},65 ${x + 18},65 ${x + 4},93 ${x - 14},93`}
                            className="fill-card"
                        />
                    ))}
                </g>
                <circle cx="62" cy="93" r="5" className="fill-foreground" />

                {/* Text on the board */}
                <text x="160" y="182" textAnchor="middle" fontSize="54" fontWeight="700" className="fill-foreground">
                    404
                </text>
                <text x="160" y="208" textAnchor="middle" fontSize="11" letterSpacing="2" className="fill-muted-foreground">
                    SCENE MISSING · TAKE 1
                </text>
            </svg>

            <h1 className="text-3xl font-bold sm:text-4xl">This scene isn&apos;t on the set</h1>
            <p className="mb-8 mt-3 max-w-md text-muted-foreground">
                The page you&apos;re looking for was moved, renamed or never existed. Let&apos;s
                get you back to the studio.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
                <Link href="/" className={buttonVariants({ size: "lg" })}>
                    Return to Home
                </Link>
                <Link href="/studios" className={buttonVariants({ size: "lg", variant: "outline" })}>
                    Explore Studios
                </Link>
            </div>
        </div>
    );
}