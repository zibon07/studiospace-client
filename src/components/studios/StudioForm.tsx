"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { ImagePlus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AMENITIES, CATEGORIES } from "@/lib/constants";
import { uploadImage } from "@/lib/upload";
import type { Studio } from "@/types";

export type StudioFormData = {
    title: string;
    category: string;
    hourlyRate: number;
    securityDeposit: number;
    maxCapacity: number;
    location: string;
    image: string;
    amenities: string[];
    overview: string;
};

type Props = {
    initial?: Studio;
    owner: { name: string; email: string };
    submitLabel: string;
    onSubmit: (data: StudioFormData) => Promise<void>;
};

const selectClass =
    "h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function StudioForm({ initial, owner, submitLabel, onSubmit }: Props) {
    const [image, setImage] = useState(initial?.image ?? "");
    const [amenities, setAmenities] = useState<string[]>(initial?.amenities ?? []);
    const [uploading, setUploading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    const toggleAmenity = (name: string) =>
        setAmenities((prev) =>
            prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]
        );

    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) return toast.error("Please choose an image file");
        if (file.size > 5 * 1024 * 1024) return toast.error("Image must be under 5 MB");

        setUploading(true);
        try {
            setImage(await uploadImage(file));
            toast.success("Image uploaded");
        } catch (err) {
            toast.error((err as Error).message);
        } finally {
            setUploading(false);
            e.target.value = ""; // lets the same file be chosen again
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!image.trim()) return toast.error("Please add a studio image");

        const f = new FormData(e.currentTarget);
        const data: StudioFormData = {
            title: String(f.get("title")).trim(),
            category: String(f.get("category")),
            hourlyRate: Number(f.get("hourlyRate")),
            securityDeposit: Number(f.get("securityDeposit")) || 0,
            maxCapacity: Number(f.get("maxCapacity")),
            location: String(f.get("location")).trim(),
            image: image.trim(),
            amenities,
            overview: String(f.get("overview")).trim(),
        };

        setSubmitting(true);
        try {
            await onSubmit(data);
        } catch (err) {
            toast.error((err as Error).message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="title">Studio Title</Label>
                    <Input
                        id="title"
                        name="title"
                        defaultValue={initial?.title}
                        placeholder="e.g. Sunrise Photo Loft"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <select
                        id="category"
                        name="category"
                        defaultValue={initial?.category ?? ""}
                        className={selectClass}
                        required
                    >
                        <option value="" disabled>
                            Select a category
                        </option>
                        {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="location">Location / Address</Label>
                    <Input
                        id="location"
                        name="location"
                        defaultValue={initial?.location}
                        placeholder="City, area or full address"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                    <Input
                        id="hourlyRate"
                        name="hourlyRate"
                        type="number"
                        min={1}
                        step="0.01"
                        defaultValue={initial?.hourlyRate}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="securityDeposit">Security Deposit ($)</Label>
                    <Input
                        id="securityDeposit"
                        name="securityDeposit"
                        type="number"
                        min={0}
                        step="0.01"
                        defaultValue={initial?.securityDeposit ?? 0}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="maxCapacity">Max Capacity (people)</Label>
                    <Input
                        id="maxCapacity"
                        name="maxCapacity"
                        type="number"
                        min={1}
                        defaultValue={initial?.maxCapacity}
                        required
                    />
                </div>
            </div>

            {/* Image */}
            <div className="space-y-2">
                <Label htmlFor="image">Studio Image</Label>
                <div className="flex flex-col gap-2 sm:flex-row">
                    <Input
                        id="image"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="Paste an image URL, or upload one"
                    />
                    <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFile}
                    />
                    <Button
                        type="button"
                        variant="outline"
                        disabled={uploading}
                        onClick={() => fileRef.current?.click()}
                    >
                        {uploading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <ImagePlus className="mr-2 h-4 w-4" />
                        )}
                        Upload
                    </Button>
                </div>
                {image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={image}
                        alt="Studio preview"
                        className="mt-2 aspect-video w-full max-w-sm rounded-lg border object-cover"
                    />
                )}
            </div>

            {/* Amenities */}
            <div className="space-y-2">
                <Label>Amenities</Label>
                <div className="flex flex-wrap gap-2">
                    {AMENITIES.map((a) => {
                        const selected = amenities.includes(a);
                        return (
                            <button
                                key={a}
                                type="button"
                                onClick={() => toggleAmenity(a)}
                                aria-pressed={selected}
                                className={`rounded-full border px-3 py-1 text-sm transition-colors ${selected
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "text-foreground/80 hover:border-primary hover:text-primary"
                                    }`}
                            >
                                {a}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="overview">Detailed Overview</Label>
                <Textarea
                    id="overview"
                    name="overview"
                    rows={5}
                    defaultValue={initial?.overview}
                    placeholder="Describe the space, its equipment and house rules"
                    required
                />
            </div>

            {/* Read-only owner info */}
            <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                    <Label>Host Name</Label>
                    <Input value={owner.name} readOnly disabled />
                </div>
                <div className="space-y-2">
                    <Label>Host Email</Label>
                    <Input value={owner.email} readOnly disabled />
                </div>
            </div>

            <Button
                type="submit"
                size="lg"
                className="w-full md:w-auto"
                disabled={submitting || uploading}
            >
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {submitLabel}
            </Button>
        </form>
    );
}