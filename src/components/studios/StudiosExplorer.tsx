"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Search, SearchX } from "lucide-react";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import type { Studio } from "@/types";
import StudioCard from "@/components/studios/StudioCard";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "rating", label: "Top rated" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
];

const selectClass =
  "h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function StudiosExplorer() {
  const router = useRouter();
  const params = useSearchParams();

  const category = params.get("category") ?? "";
  const search = params.get("search") ?? "";
  const sort = params.get("sort") ?? "newest";

  const [q, setQ] = useState(search);
  const [result, setResult] = useState<{ key: string; list: Studio[] } | null>(null);

  // the API query for the current filters
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (search) query.set("search", search);
  query.set("sort", sort);
  const key = query.toString();
  const loading = result?.key !== key;

  const go = (next: URLSearchParams) => {
    const str = next.toString();
    router.replace(str ? `/studios?${str}` : "/studios", { scroll: false });
  };

  const setParam = (name: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(name, value);
    else next.delete(name);
    go(next);
  };

  // fetch whenever the filters change
  useEffect(() => {
    let ignore = false;
    api<Studio[]>(`/api/studios?${key}`)
      .then((list) => !ignore && setResult({ key, list }))
      .catch((err: Error) => {
        toast.error(err.message);
        if (!ignore) setResult({ key, list: [] });
      });
    return () => {
      ignore = true;
    };
  }, [key]);

  // debounce the search box: update the URL 400ms after typing stops
  useEffect(() => {
    if (q.trim() === search) return;
    const t = setTimeout(() => {
      const next = new URLSearchParams(params.toString());
      if (q.trim()) next.set("search", q.trim());
      else next.delete("search");
      go(next);
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, search]);

  const clearFilters = () => {
    setQ("");
    router.replace("/studios", { scroll: false });
  };

  const hasFilters = category || search;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading
        title="Explore Studios"
        subtitle="Find the right space for your next shoot, session or project."
      />

      {/* Controls */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by studio name or location"
              className="pl-9"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setParam("sort", e.target.value)}
            className={selectClass}
            aria-label="Sort studios"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {["", ...CATEGORIES].map((c) => {
            const selected = category === c;
            return (
              <button
                key={c || "all"}
                type="button"
                onClick={() => setParam("category", c)}
                aria-pressed={selected}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "text-foreground/80 hover:border-primary hover:text-primary"
                }`}
              >
                {c || "All"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-96 w-full rounded-xl" />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && result?.list.length === 0 && (
        <div className="flex flex-col items-center rounded-xl border border-dashed px-4 py-16 text-center">
          <SearchX className="mb-4 h-12 w-12 text-primary" />
          <h2 className="text-xl font-semibold">No studios found</h2>
          <p className="mb-6 mt-2 max-w-sm text-muted-foreground">
            Nothing matches your search yet. Try different keywords or another category.
          </p>
          {hasFilters ? (
            <Button onClick={clearFilters}>Clear Filters</Button>
          ) : (
            <Button nativeButton={false} render={<Link href="/add-studio" />}>
              List a Studio
            </Button>
          )}
        </div>
      )}

      {/* Grid */}
      {!loading && result && result.list.length > 0 && (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            Showing {result.list.length} studio{result.list.length > 1 && "s"}
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.list.map((studio) => (
              <StudioCard key={studio._id} studio={studio} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}