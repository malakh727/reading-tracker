import { Suspense } from "react";
import { ReadingDetail } from "@/app/_components/ReadingDetail";

// The id comes from the query string, which only exists in the browser.
// Suspense lets the static export prerender this page's shell; the detail
// itself renders on the client.
export default function ReadingDetailPage() {
  return (
    <Suspense fallback={<p className="text-text-muted text-sm">Loading reading…</p>}>
      <ReadingDetail />
    </Suspense>
  );
}
