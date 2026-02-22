"use client";

import { useEffect, useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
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
import type { Region } from "@/data/tmdb/types.type";
import { cn } from "@/lib/utils.ts";

export default function RegionCombobox({
  defaultValue,
  onChange,
  className,
}: {
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}) {
  const [regions, setRegions] = useState<Region[]>([]);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);

  const options = regions.map((region) => ({
    value: region.iso31661,
    label: region.englishName,
  }));

  useEffect(() => {
    const fetchRegions = async () => {
      const res = await fetch("/api/watch/providers/regions", {
        method: "GET",
      });
      const data = (await res.json()) as { results: Region[] };
      setRegions(data.results);
    };

    void fetchRegions();
  }, []);

  const handleSelect = (selectedValue: string) => {
    const newValue = selectedValue === value ? "" : selectedValue;
    onChange?.(newValue);
    setValue(newValue);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("justify-between", className)}
        >
          {value
            ? options.find((region) => region.value === value)?.label
            : "Select region..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0">
        <Command>
          <CommandInput placeholder="Search region..." className="h-9" />
          <CommandList>
            <CommandEmpty>No region found.</CommandEmpty>
            <CommandGroup>
              {options.map((region) => (
                <CommandItem
                  key={region.value}
                  value={region.value}
                  keywords={[region.label]}
                  onSelect={handleSelect}
                >
                  {region.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === region.value ? "opacity-100" : "opacity-0",
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
