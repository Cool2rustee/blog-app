import { Loader2 } from "lucide-react";

export default function PageLoader() {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-24 text-zinc-700">
      <Loader2 className="animate-spin" aria-hidden="true" />
      <span>Loading…</span>
    </div>
  );
}
