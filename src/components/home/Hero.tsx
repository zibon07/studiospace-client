"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Button } from "@/components/ui/button";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
    {
        title: "Find the Perfect Studio for Your Next Shoot",
        text: "Cyc walls, natural light lofts and fully equipped photo studios, bookable by the hour.",
        image: "",
        gradient: "from-slate-900 to-indigo-900",
    },
    {
        title: "Sound Stages Built for Cinema",
        text: "Rent professional film stages with lighting grids, green screens and crew-ready space.",
        image: "",
        gradient: "from-zinc-900 to-rose-900",
    },
    {
        title: "Record, Podcast and Produce",
        text: "Acoustically treated music suites and podcast lounges, ready when you are.",
        image: "",
        gradient: "from-neutral-900 to-emerald-900",
    },
];

export default function Hero() {
    const swiperRef = useRef<SwiperType | null>(null);
    const [active, setActive] = useState(0);

    // false on the server, true in the browser
    const mounted = useSyncExternalStore(
        () => () => { },
        () => true,
        () => false
    );

    // Placeholder for the server render: same height, so the page doesn't jump
    if (!mounted) {
        return (
            <section className="h-[80vh] min-h-[520px] w-full bg-gradient-to-br from-slate-900 to-indigo-900" />
        );
    }

    return (
        <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden">
            <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                speed={1000}
                loop
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                onSwiper={(s) => (swiperRef.current = s)}
                onSlideChange={(s) => setActive(s.realIndex)}
                className="absolute inset-0 h-full"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.title}>
                        <div className={`relative flex h-full items-center bg-gradient-to-br ${slide.gradient}`}>
                            {slide.image && (
                                <Image
                                    src={slide.image}
                                    alt={slide.title}
                                    fill
                                    priority
                                    className="hero-img object-cover"
                                />
                            )}
                            <div className="absolute inset-0 bg-black/55" />

                            <div className="relative mx-auto w-full max-w-7xl px-4">
                                <div className="max-w-2xl space-y-5 text-white">
                                    <h1 className="hero-in text-4xl font-bold leading-tight sm:text-6xl">
                                        {slide.title}
                                    </h1>
                                    <p
                                        className="hero-in text-base text-white/85 sm:text-lg"
                                        style={{ animationDelay: "0.2s" }}
                                    >
                                        {slide.text}
                                    </p>
                                    <div
                                        className="hero-in flex flex-wrap gap-3"
                                        style={{ animationDelay: "0.4s" }}
                                    >
                                        <Button size="lg" nativeButton={false} render={<Link href="/studios" />}>
                                            Explore Studios
                                        </Button>
                                        <Button
                                            size="lg"
                                            variant="outline"
                                            className="bg-transparent text-white hover:bg-white/10 hover:text-white"
                                            nativeButton={false}
                                            render={<Link href="/studios" />}
                                        >
                                            Host Your Space
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Slide indicators */}
            <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-7xl gap-3 px-4">
                {slides.map((slide, i) => (
                    <button
                        key={slide.title}
                        type="button"
                        aria-label={`Go to slide ${i + 1}`}
                        onClick={() => swiperRef.current?.slideToLoop(i)}
                        className="h-1 w-full max-w-24 bg-white/30"
                    >
                        {i === active && (
                            <div key={active} className="hero-progress h-full bg-white" />
                        )}
                    </button>
                ))}
            </div>
        </section>
    );
}