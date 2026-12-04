"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import type { Studio } from "@/types";
import StudioForm, { type StudioFormData } from "@/components/studios/StudioForm";
import PageLoader from "@/components/shared/PageLoader";
import { Button } from "@/components/ui/button";

function Message({ title, text }: { title: string; text: string }) {
    return (
        <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="mb-6 mt-2 text-muted-foreground">{text}</p>
            <Button nativeButton={false} render={<Link href="/my-listings" />}>
                Back to My Listings
            </Button>
        </div>
    );
}

function EditStudio() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const { data: session } = authClient.useSession();
    const user = session?.user;

    const [studio, setStudio] = useState<Studio | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        api<Studio>(`/api/studios/${id}`)
            .then(setStudio)
            .catch((err: Error) => setError(err.message));
    }, [id]);

    if (error) return <Message title="Studio not found" text={error} />;
    if (!studio || !user) return <PageLoader />;
    if (studio.ownerEmail !== user.email) {
        return (
            <Message
                title="Not your studio"
                text="You can only edit the studios you host."
            />
        );
    }

    const handleSubmit = async (data: StudioFormData) => {
        await api(`/api/studios/${id}`, {
            method: "PUT",
            body: JSON.stringify(data),
        });
        toast.success("Studio updated successfully!");
        router.push("/my-listings");
    };

    return (
        <div className="mx-auto max-w-3xl px-4 py-10">
            <h1 className="text-3xl font-bold">Update Studio</h1>
            <p className="mb-8 mt-2 text-muted-foreground">
                Change anything below and save. Your host details can&apos;t be edited.
            </p>
            <StudioForm
                initial={studio}
                owner={{ name: studio.ownerName, email: studio.ownerEmail }}
                submitLabel="Save Changes"
                onSubmit={handleSubmit}
            />
        </div>
    );
}

export default function EditStudioPage() {
    return (
        <Suspense fallback={<PageLoader />}>
            <EditStudio />
        </Suspense>
    );
}