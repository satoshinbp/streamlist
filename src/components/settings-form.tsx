"use client";

import { useEffect, useState } from "react";
import { PlusIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import RegionCombobox from "@/components/combobox-region.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import type { SubscribedProvider } from "@/data/settings.ts";
import type { Provider } from "@/data/tmdb/types.type";

export default function SettingsForm({
  initialProviders,
}: {
  initialProviders: SubscribedProvider[];
}) {
  const [providers, setProviders] =
    useState<SubscribedProvider[]>(initialProviders);
  const [availableProviders, setAvailableProviders] = useState<Provider[]>([]);
  const [region, setRegion] = useState("JP");
  const [selectedProvider, setSelectedProvider] = useState("");

  useEffect(() => {
    const fetchProviders = async () => {
      const res = await fetch(
        `/api/watch/providers/movie?watch_region=${region}`,
      );
      const data = (await res.json()) as { results: Provider[] };
      setAvailableProviders(data.results);
      setSelectedProvider("");
    };

    void fetchProviders();
  }, [region]);

  const handleAdd = () => {
    const provider = availableProviders.find(
      (p) => String(p.providerId) === selectedProvider,
    );

    if (!provider) return;

    const entry: SubscribedProvider = {
      providerId: provider.providerId,
      providerName: provider.providerName,
      region,
    };

    toast.promise(
      fetch("/api/settings/providers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      }),
      {
        loading: "Adding provider...",
        success: () => {
          setProviders((prev) => {
            const exists = prev.some(
              (p) =>
                p.providerId === entry.providerId && p.region === entry.region,
            );

            return exists ? prev : [...prev, entry];
          });

          return `Added ${provider.providerName}`;
        },
        error: "Failed to add provider",
      },
    );
  };

  const handleDelete = (entry: SubscribedProvider) => {
    toast.promise(
      fetch("/api/settings/providers", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerId: entry.providerId,
          region: entry.region,
        }),
      }),
      {
        loading: "Removing provider...",
        success: () => {
          setProviders((prev) =>
            prev.filter(
              (p) =>
                !(
                  p.providerId === entry.providerId && p.region === entry.region
                ),
            ),
          );

          return `Removed ${entry.providerName}`;
        },
        error: "Failed to remove provider",
      },
    );
  };

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Add Subscription</h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <RegionCombobox
            defaultValue={region}
            onChange={(value) => setRegion(value)}
            className="w-full sm:w-[180px]"
          />

          <Select value={selectedProvider} onValueChange={setSelectedProvider}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Provider" />
            </SelectTrigger>
            <SelectContent>
              {availableProviders.map((provider) => (
                <SelectItem
                  key={provider.providerId}
                  value={String(provider.providerId)}
                >
                  {provider.providerName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            onClick={handleAdd}
            disabled={!selectedProvider}
            size="icon"
            className="shrink-0"
          >
            <PlusIcon />
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          Subscriptions ({providers.length})
        </h2>
        {providers.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No subscriptions registered yet.
          </p>
        ) : (
          <div className="space-y-2">
            {providers.map((entry) => (
              <div
                key={`${entry.providerId}-${entry.region}`}
                className="flex items-center justify-between rounded-md border px-3 py-2"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">{entry.providerName}</span>
                  <span className="text-muted-foreground text-sm">
                    {entry.region}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(entry)}
                >
                  <XIcon className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
