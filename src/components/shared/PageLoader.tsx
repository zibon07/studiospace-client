import { Aperture } from "lucide-react";

export default function PageLoader() {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
            <Aperture className="h-10 w-10 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Loading StudioSpace...</p>
        </div>
    );
}