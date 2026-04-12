"use client";

import * as ToolbarPrimitive from "@radix-ui/react-toolbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import type { SubscribedProvider } from "@/data/settings.ts";

const ALL_PROVIDERS = "all";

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
] as const;

export default function Toolbar({
  sort,
  watchType,
  filter,
  subscriptions,
}: {
  sort: {
    value: string;
    onSelect: (value: string) => void;
  };
  watchType: {
    value: string;
    onSelect: (value: string) => void;
  };
  filter: {
    value: string;
    onSelect: (value: string) => void;
  };
  subscriptions: SubscribedProvider[];
}) {
  return (
    <ToolbarPrimitive.Root className="w-full min-w-max rounded-md bg-card border px-3 py-2">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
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

        {watchType.value === "flatrate" && subscriptions.length > 0 && (
          <Select onValueChange={filter.onSelect} defaultValue={filter.value}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Filter by provider" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_PROVIDERS}>All Subscriptions</SelectItem>
              {subscriptions.map((sub) => (
                <SelectItem
                  key={`${sub.providerId}-${sub.region}`}
                  value={`${sub.providerId}.${sub.region}`}
                >
                  {sub.providerName} ({sub.region})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
    </ToolbarPrimitive.Root>
  );
}
