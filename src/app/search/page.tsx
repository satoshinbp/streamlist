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
      <SearchBox initialValue={query} />

      <div className="border-b" />

      <SearchResults query={query} />
    </>
  );
}
