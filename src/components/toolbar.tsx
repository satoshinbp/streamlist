"use client";

import * as ToolbarPrimitive from "@radix-ui/react-toolbar";
import {
  ArrowUpDownIcon,
  LayersIcon,
  SlidersHorizontalIcon,
  TvIcon,
} from "lucide-react";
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

const groupByOptions = [
  { label: "No grouping", value: "none" },
  { label: "Director", value: "director" },
] as const;

const groupSortOptions = [
  { label: "Alphabetical", value: "name.asc" },
  { label: "Most movies", value: "count.desc" },
] as const;

export default function Toolbar({
  sort,
  watchType,
  filter,
  groupBy,
  groupSort,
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
  groupBy: {
    value: string;
    onSelect: (value: string) => void;
  };
  groupSort: {
    value: string;
    onSelect: (value: string) => void;
  };
  subscriptions: SubscribedProvider[];
}) {
  return (
    <ToolbarPrimitive.Root className="w-full rounded-md bg-card border px-3 py-2">
      <div className="flex flex-wrap gap-2 items-center">
        {/* Sort */}
        <div className="flex items-center gap-1.5">
          <ArrowUpDownIcon className="size-3.5 text-muted-foreground shrink-0" />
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
        </div>

        {/* Watch type */}
        <div className="flex items-center gap-1.5">
          <TvIcon className="size-3.5 text-muted-foreground shrink-0" />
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
        </div>

        {/* Provider filter */}
        {watchType.value === "flatrate" && subscriptions.length > 0 && (
          <div className="flex items-center gap-1.5">
            <SlidersHorizontalIcon className="size-3.5 text-muted-foreground shrink-0" />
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
          </div>
        )}

        {/* Separator */}
        <div className="hidden sm:block w-px self-stretch bg-border mx-0.5" />

        {/* Group by */}
        <div className="flex items-center gap-1.5">
          <LayersIcon className="size-3.5 text-muted-foreground shrink-0" />
          <Select onValueChange={groupBy.onSelect} defaultValue={groupBy.value}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="Group by" />
            </SelectTrigger>
            <SelectContent>
              {groupByOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Group sort — visible only when grouped */}
        {groupBy.value !== "none" && (
          <div className="flex items-center gap-1.5">
            <ArrowUpDownIcon className="size-3.5 text-muted-foreground shrink-0" />
            <Select onValueChange={groupSort.onSelect} value={groupSort.value}>
              <SelectTrigger className="w-full sm:w-[160px]">
                <SelectValue placeholder="Sort groups by" />
              </SelectTrigger>
              <SelectContent>
                {groupSortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    </ToolbarPrimitive.Root>
  );
}
