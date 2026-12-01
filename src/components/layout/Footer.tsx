"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Aperture } from "lucide-react";
import { FaXTwitter, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { handleAnchorClick } from "@/lib/scroll";

const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/studios", label: "Explore Studios" },
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/#about", label: "About Us" },
];

const categories = [
    "Photo Studio",
    "Film Stage",
    "Podcast Lounge",
    "Music Suite",
    "Workshop",
];

const socials = [
    { icon: FaXTwitter, label: "X", href: "https://x.com" },
    { icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
    { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
    { icon: FaYoutube, label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
    const pathname = usePathname();
    const [email, setEmail] = useState("");
   

    

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) {
            toast.error("Please enter your email address");
            return;
        }
        toast.success("Thanks for subscribing to StudioSpace updates!");
        setEmail("");
    };

    return (
        <footer className="border-t bg-muted/40">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
                {/* Brand */}
                <div className="space-y-4">
                    <Link href="/" className="flex items-center gap-2 text-xl font-bold">
                        <span className="rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 p-1.5 text-white">
                            <Aperture className="h-5 w-5" />
                        </span>
                        <span>
                            Studio<span className="text-primary">Space</span>
                        </span>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        Our mission is to connect creators with inspiring spaces. Find,
                        book and produce in studios built for photographers, filmmakers,
                        podcasters and musicians.
                    </p>
                    <div className="flex gap-3">
                        {socials.map(({ icon: Icon, label, href }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="rounded-full border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                            >
                                <Icon className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick links */}
                <div>
                    <h3 className="mb-4 font-semibold">Quick Links</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {quickLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    onClick={(e) => handleAnchorClick(e, link.href, pathname)}
                                    className="hover:text-primary"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Categories */}
                <div>
                    <h3 className="mb-4 font-semibold">Popular Categories</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {categories.map((cat) => (
                            <li key={cat}>
                                <Link
                                    href={`/studios?category=${encodeURIComponent(cat)}`}
                                    className="hover:text-primary"
                                >
                                    {cat}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="mb-4 font-semibold">Newsletter</h3>
                    <p className="mb-3 text-sm text-muted-foreground">
                        Get new studio listings and creator tips in your inbox.
                    </p>
                    <form onSubmit={handleSubscribe} className="flex gap-2">
                        <Input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <Button type="submit">Join</Button>
                    </form>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row">
                    <p>© 2026 StudioSpace. All rights reserved.</p>
                    <p>
                        By using StudioSpace you agree to our Terms of Service and Privacy
                        Policy.
                    </p>
                </div>
            </div>
        </footer>
    );
}