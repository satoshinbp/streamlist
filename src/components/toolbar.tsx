"use client";

import * as ToolbarPrimitive from "@radix-ui/react-toolbar";
import RegionCombobox from "@/components/combobox-region.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";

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

const watchProviderOptions = [
  {
    label: "NETFLIX",
    value: "flatrate.8",
  },
  {
    label: "Amazon Video (Rent)",
    value: "rent.10",
  },
  {
    label: "Amazon Video (Buy)",
    value: "buy.10",
  },
  {
    label: "Criterion Channel",
    value: "flatrate.258",
  },
] as const;

export default function Toolbar({
  sort,
  watchProvider,
  region,
}: {
  sort: {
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
  return (
    <ToolbarPrimitive.Root className="w-full min-w-max rounded-md bg-card border px-3 py-2">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Select
          onValueChange={watchProvider.onSelect}
          defaultValue={watchProvider.value}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            {watchProviderOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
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
          <SelectValue placeholder="Theme" />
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
