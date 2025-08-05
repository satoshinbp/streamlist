import SearchBox from "@/components/search-box.tsx";
import SearchResults from "@/components/search-results.tsx";

interface Props {
  searchParams: Promise<{ query?: string }>;
}

export default async function SearchPage(props: Props) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? "";

  return (
    <div className="flex flex-col gap-2">
      <SearchBox initialValue={query} />
      <SearchResults query={query} />
    </div>
  );
}
