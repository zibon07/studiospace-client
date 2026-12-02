"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import StudioForm, { type StudioFormData } from "@/components/studios/StudioForm";

export default function AddStudioPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  if (!user) return null; // the private layout already guarantees a session

  const handleSubmit = async (data: StudioFormData) => {
    await api("/api/studios", {
      method: "POST",
      body: JSON.stringify({
        ...data,
        ownerName: user.name,
        ownerEmail: user.email,
      }),
    });
    toast.success("Studio added successfully!");
    router.push("/my-listings");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">Add New Studio</h1>
      <p className="mb-8 mt-2 text-muted-foreground">
        Share your space with creators. Fill in the details below.
      </p>
      <StudioForm
        owner={{ name: user.name, email: user.email }}
        submitLabel="Publish Studio"
        onSubmit={handleSubmit}
      />
    </div>
  );
}