"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { useDebounce } from "@/lib/hooks/client.ts";
import { cn } from "@/lib/utils.ts";

export default function SearchBox({
  initialValue = "",
  onChange,
  className,
}: {
  initialValue?: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState(initialValue);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const query = debouncedSearch.trim();
    onChange(query);
  }, [router, debouncedSearch]);

  return (
    <div className={cn("relative", className)}>
      <Button
        variant="ghost"
        size="icon"
        disabled
        className="absolute left-0 top-1/2 -translate-y-1/2"
      >
        <Search size={16} aria-hidden="true" />
      </Button>
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a movie, tv show, person...."
        className="px-8"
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
