"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { useDebounce } from "@/lib/hooks.ts";
import { cn } from "@/lib/utils.ts";

export default function SearchBox({
  initialValue = "",
  className,
}: {
  initialValue?: string;
  className?: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState(initialValue);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const query = debouncedSearch.trim();

    if (query) {
      router.push(`/search?query=${encodeURIComponent(query)}`);
    } else {
      router.push("/search");
    }
  }, [router, debouncedSearch]);

  return (
    <div className={cn("relative", className)}>
      <Search
        size={16}
        className="absolute left-0 top-1/2 -translate-y-1/2 search-muted-foreground pointer-events-none"
        aria-hidden="true"
      />
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a movie, tv show, person...."
        className={cn(
          "rounded-none border-none border-b px-8 h-10",
          "focus-visible:ring-0",
        )}
      />
      <Button
        variant="ghost"
        size="icon"
        disabled={!search}
        onClick={() => setSearch("")}
        className="absolute right-0 top-1/2 -translate-y-1/2"
      >
        <X size={16} />
      </Button>
    </div>
  );
}
