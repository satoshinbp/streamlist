"use client";

import { useState } from "react";
import * as ToolbarPrimitive from "@radix-ui/react-toolbar";
import { Check, ChevronsUpDown, FileIcon } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command.tsx";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover.tsx";
import { Slider } from "@/components/ui/slider.tsx";
import type { Movie } from "@/data/tmdb/types.type.ts";
import { cn } from "@/lib/utils.ts";

const sortingOptions = [
  {
    label: "Release Date (asc)",
    value: "releaseDate.asc",
  },
  {
    label: "Release Date (desc)",
    value: "releaseDate.desc",
  },
  {
    label: "Popularity (asc)",
    value: "popularity.asc",
  },
  {
    label: "Popularity (desc)",
    value: "popularity.desc",
  },
] as const;

export default function Toolbar({
  sort,
  slider,
}: {
  sort: {
    onSelect: (value: keyof Movie | "") => void;
  };
  slider: {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    className?: string;
  };
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  return (
    <ToolbarPrimitive.Root className="flex items-center justify-between w-full min-w-max rounded-md bg-card border px-3 py-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[200px] justify-between"
          >
            {value
              ? sortingOptions.find((o) => o.value === value)?.label
              : "Sort by"}
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput className="h-9" />
            <CommandList>
              <CommandEmpty>Not found.</CommandEmpty>
              <CommandGroup>
                {sortingOptions.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={(currentValue) => {
                      const newValue =
                        currentValue === value
                          ? ""
                          : (currentValue as keyof Movie);
                      sort.onSelect(newValue);
                      setValue(newValue);
                      setOpen(false);
                    }}
                  >
                    {option.label}
                    <Check
                      className={cn(
                        "ml-auto",
                        value === option.value ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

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
