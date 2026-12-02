import { Suspense } from "react";
import StudiosExplorer from "@/components/studios/StudiosExplorer";
import PageLoader from "@/components/shared/PageLoader";

export default function StudiosPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <StudiosExplorer />
    </Suspense>
  );
}