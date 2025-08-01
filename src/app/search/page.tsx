import SearchBox from "@/components/search-box.tsx";
import SearchResults from "@/components/search-results.tsx";

interface Props {
  searchParams: Promise<{ query?: string }>;
}

export default async function SearchPage(props: Props) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? "";

  return (
    <>
      <div className="max-w-6xl m-auto px-4">
        <SearchBox initialValue={query} />
      </div>

      <div className="border-b" />

      <div className="max-w-6xl m-auto p-4">
        <SearchResults query={query} />
      </div>
    </>
  );
}
