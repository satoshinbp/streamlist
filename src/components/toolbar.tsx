"use client";

import * as ToolbarPrimitive from "@radix-ui/react-toolbar";
import { FileIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { Slider } from "@/components/ui/slider.tsx";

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

export default function Toolbar({
  sort,
  slider,
}: {
  sort: {
    value: string;
    onSelect: (value: string) => void;
  };
  slider: {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    className?: string;
  };
}) {
  return (
    <ToolbarPrimitive.Root className="flex items-center justify-between w-full min-w-max rounded-md bg-card border px-3 py-2">
      <Select onValueChange={sort.onSelect} defaultValue={sort.value}>
        <SelectTrigger className="w-[180px]">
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

      <div className="w-[20%] flex items-center gap-2">
        <FileIcon size={36} />
        <Slider
          value={[slider.value]}
          min={slider.min}
          max={slider.max}
          onValueChange={([value]) => slider.onChange(value)}
        />
        <div className="grid grid-cols-2 grid-rows-2 gap-0.5">
          <FileIcon size={12} />
          <FileIcon size={12} />
          <FileIcon size={12} />
          <FileIcon size={12} />
        </div>
      </div>
    </ToolbarPrimitive.Root>
  );
}
