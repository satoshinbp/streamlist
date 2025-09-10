"use client";

import { useRouter } from "next/navigation";
import RegionCombobox from "@/components/combobox-region.tsx";

export default function WatchlistLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1>Watchlist</h1>
        <RegionCombobox
          onChange={(region) => {
            router.push(`/watchlist/${region.toLowerCase()}`);
          }}
        />
      </div>
      {children}
    </div>
  );
}
