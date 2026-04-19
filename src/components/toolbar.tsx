"use client";

import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import type { SubscribedProvider } from "@/data/settings.ts";
import { cn } from "@/lib/utils.ts";

const ALL_PROVIDERS = "all";

const sortFieldOptions = [
  { label: "Release Date", value: "releaseDate" },
  { label: "Popularity", value: "popularity" },
] as const;

const groupByOptions = [
  { label: "No grouping", value: "none" },
  { label: "Director", value: "director" },
] as const;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
      {children}
    </span>
  );
}

function ToggleGroup({
  options,
  value,
  onChange,
}: {
  options: { label: string; value: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex rounded-md border overflow-hidden">
      {options.map((opt, i) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={cn(
            "px-3 h-9 text-xs font-medium transition-colors",
            i > 0 && "border-l",
            value === opt.value
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function Divider() {
  return <div className="hidden sm:block h-9 w-px bg-border self-end" />;
}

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
  const [sortField, sortDir] = sort.value.split(".");

  const handleSortFieldChange = (field: string) => {
    sort.onSelect(`${field}.${sortDir}`);
  };

  const handleSortDirToggle = () => {
    sort.onSelect(`${sortField}.${sortDir === "desc" ? "asc" : "desc"}`);
  };

  return (
    <div className="w-full rounded-xl bg-card border px-4 py-3">
      <div className="flex flex-wrap gap-x-5 gap-y-3 items-end">
        {/* Sort */}
        <div className="flex flex-col gap-1.5">
          <SectionLabel>Sort</SectionLabel>
          <div className="flex items-center gap-1.5">
            <Select onValueChange={handleSortFieldChange} value={sortField}>
              <SelectTrigger className="w-[145px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortFieldOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              onClick={handleSortDirToggle}
              title={
                sortDir === "desc"
                  ? "Descending — click to switch"
                  : "Ascending — click to switch"
              }
            >
              {sortDir === "desc" ? (
                <ArrowDownIcon className="size-4" />
              ) : (
                <ArrowUpIcon className="size-4" />
              )}
            </Button>
          </div>
        </div>

        <Divider />

        {/* Watch type */}
        <div className="flex flex-col gap-1.5">
          <SectionLabel>Watch type</SectionLabel>
          <ToggleGroup
            options={[
              { label: "Streaming", value: "flatrate" },
              { label: "Rent", value: "rent" },
            ]}
            value={watchType.value}
            onChange={watchType.onSelect}
          />
        </div>

        {/* Provider filter */}
        {watchType.value === "flatrate" && subscriptions.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <SectionLabel>Provider</SectionLabel>
            <Select onValueChange={filter.onSelect} value={filter.value}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All subscriptions" />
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

        <Divider />

        {/* Group by */}
        <div className="flex flex-col gap-1.5">
          <SectionLabel>Group by</SectionLabel>
          <Select onValueChange={groupBy.onSelect} value={groupBy.value}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {groupByOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Group sort */}
        {groupBy.value !== "none" && (
          <div className="flex flex-col gap-1.5">
            <SectionLabel>Sort groups</SectionLabel>
            <ToggleGroup
              options={[
                { label: "A–Z", value: "name.asc" },
                { label: "Most", value: "count.desc" },
              ]}
              value={groupSort.value}
              onChange={groupSort.onSelect}
            />
          </div>
        )}
      </div>
    </div>
  );
}
