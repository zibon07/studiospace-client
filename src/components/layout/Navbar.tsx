"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Aperture, Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { handleAnchorClick } from "@/lib/scroll";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/studios", label: "Explore Studios" },
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/#about", label: "About Us" },
];

const userLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/add-studio", label: "Add New Studio" },
    { href: "/my-listings", label: "My Studio Listings" },
    { href: "/my-bookings", label: "My Bookings" },
];



export default function Navbar() {
    const pathname = usePathname();
    const { resolvedTheme, setTheme } = useTheme();
    const [open, setOpen] = useState(false);
    const [section, setSection] = useState("");

    useEffect(() => {
        if (pathname !== "/") return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setSection(e.target.id);
                    else setSection((cur) => (cur === e.target.id ? "" : cur));
                });
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );
        ["how-it-works", "about"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [pathname]);

    // TEMPORARY: replaced by the real session in the auth step.
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user ?? null;

    const handleLogout = async () => {
        await authClient.signOut();
        toast.success("Logged out successfully");
        router.push("/");
    };

    const isActive = (href: string) => {
        if (href.startsWith("/#"))
            return pathname === "/" && section === href.slice(2);
        if (href === "/") return pathname === "/" && section === "";
        return pathname.startsWith(href);
    };
    const linkClass = (href: string) =>
        `rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${isActive(href)
            ? "bg-primary/15 text-primary"
            : "text-foreground/70 hover:bg-accent hover:text-foreground"
        }`;

    return (
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md">
            <div className="h-0.5 bg-gradient-to-r from-primary via-fuchsia-500 to-amber-400" />
            <div className="border-b">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 text-xl font-bold">
                        <span className="rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 p-1.5 text-white">
                            <Aperture className="h-5 w-5" />
                        </span>
                        <span>
                            Studio<span className="text-primary">Space</span>
                        </span>
                    </Link>

                    {/* Desktop links */}
                    <nav className="hidden items-center gap-1 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleAnchorClick(e, link.href, pathname)}
                                className={linkClass(link.href)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right side */}
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Toggle theme"
                            className="text-foreground/80 hover:bg-accent hover:text-primary"
                            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                        >
                            <Sun className="h-5 w-5 dark:hidden" />
                            <Moon className="hidden h-5 w-5 dark:block" />
                        </Button>

                        {isPending ? (
                            <div className="h-9 w-9 animate-pulse rounded-full bg-muted" />
                        ) : user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger className="rounded-full outline-none ring-2 ring-primary/40 transition hover:ring-primary">
                                    <Avatar>
                                        <AvatarImage src={user.image ?? undefined} alt={user.name} />
                                        <AvatarFallback className="bg-primary/15 text-primary">
                                            {user.name[0]}
                                        </AvatarFallback>
                                    </Avatar>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuGroup>
                                        <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    {userLinks.map((item) => (
                                        <DropdownMenuItem
                                            key={item.href}
                                            render={<Link href={item.href} />}
                                        >
                                            {item.label}
                                        </DropdownMenuItem>
                                    ))}
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <div className="hidden items-center gap-2 md:flex">
                                <Button
                                    variant="ghost"
                                    className="text-foreground/80 hover:bg-accent hover:text-primary"
                                    nativeButton={false}
                                    render={<Link href="/login" />}
                                >
                                    Login
                                </Button>
                                <Button nativeButton={false} render={<Link href="/register" />}>
                                    Register
                                </Button>
                            </div>
                        )}

                        {/* Mobile menu button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            aria-label="Toggle menu"
                            onClick={() => setOpen(!open)}
                        >
                            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile menu */}
                {open && (
                    <div className="space-y-1 border-t px-4 py-3 md:hidden">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={(e) => {
                                    handleAnchorClick(e, link.href, pathname);
                                    setOpen(false);
                                }}
                                className={`block ${linkClass(link.href)}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        {!user && (
                            <div className="flex gap-2 pt-2">
                                <Button
                                    variant="outline"
                                    className="flex-1"
                                    nativeButton={false}
                                    render={<Link href="/login" />}
                                    onClick={() => setOpen(false)}
                                >
                                    Login
                                </Button>
                                <Button
                                    className="flex-1"
                                    nativeButton={false}
                                    render={<Link href="/register" />}
                                    onClick={() => setOpen(false)}
                                >
                                    Register
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
}