"use client";

import { useEffect, useState } from "react";
import * as ToolbarPrimitive from "@radix-ui/react-toolbar";
import RegionCombobox from "@/components/combobox-region.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import type { Provider } from "@/data/tmdb/types.type";

const sortingOptions = [
  {
    label: "Release Date (desc)",
    value: "releaseDate.desc",
  },
  {
    label: "Release Date (asc)",
    value: "releaseDate.asc",
  },
  {
    label: "Popularity (desc)",
    value: "popularity.desc",
  },
  {
    label: "Popularity (asc)",
    value: "popularity.asc",
  },
] as const;

const watchTypeOptions = [
  { label: "Streaming", value: "flatrate" },
  { label: "Rent", value: "rent" },
  { label: "Buy", value: "buy" },
] as const;

export default function Toolbar({
  sort,
  watchType,
  watchProvider,
  region,
}: {
  sort: {
    value: string;
    onSelect: (value: string) => void;
  };
  watchType: {
    value: string;
    onSelect: (value: string) => void;
  };
  watchProvider: {
    value: string;
    onSelect: (value: string) => void;
  };
  region: {
    value: string;
    onSelect: (value: string) => void;
  };
}) {
  const [providers, setProviders] = useState<Provider[]>([]);

  useEffect(() => {
    const fetchProviders = async () => {
      const res = await fetch(
        `/api/watch/providers/movie?watch_region=${region.value}`,
      );
      const data = (await res.json()) as { results: Provider[] };
      setProviders(data.results);
    };

    void fetchProviders();
  }, [region.value]);

  return (
    <ToolbarPrimitive.Root className="w-full min-w-max rounded-md bg-card border px-3 py-2">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Select
          onValueChange={watchType.onSelect}
          defaultValue={watchType.value}
        >
          <SelectTrigger className="w-full sm:w-[140px]">
            <SelectValue placeholder="Watch type" />
          </SelectTrigger>
          <SelectContent>
            {watchTypeOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          onValueChange={watchProvider.onSelect}
          defaultValue={watchProvider.value}
        >
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Provider" />
          </SelectTrigger>
          <SelectContent>
            {providers.map((provider) => (
              <SelectItem
                key={provider.providerId}
                value={String(provider.providerId)}
              >
                {provider.providerName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <RegionCombobox
          defaultValue={region.value}
          onChange={region.onSelect}
          className="w-full sm:w-[180px]"
        />
      </div>

      <ToolbarPrimitive.Separator className="my-2.5 h-px bg-border" />

      <Select onValueChange={sort.onSelect} defaultValue={sort.value}>
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          {sortingOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </ToolbarPrimitive.Root>
  );
}
