"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SearchBox from "@/components/search-box.tsx";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";

type Props = Readonly<{
  children: React.ReactNode;
}>;

export default function SearchLayout(props: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("query") || "";

  const segments = pathname.split("/");
  const currentTab = segments[segments.length - 1];

  const handleSearch = (query: string) => {
    router.push(query ? `${pathname}?query=${query}` : pathname);
  };

  const handleTabValueChange = (value: string) => {
    const route = `/search/${value}`;
    router.push(query ? `${route}?query=${query}` : route);
  };

  return (
    <div className="flex flex-col gap-2">
      <SearchBox initialValue={query} onChange={handleSearch} />
      <Tabs value={currentTab} onValueChange={handleTabValueChange}>
        <TabsList>
          <TabsTrigger value="movies">Movies</TabsTrigger>
          <TabsTrigger value="people">People</TabsTrigger>
        </TabsList>
        {props.children}
      </Tabs>
    </div>
  );
}
