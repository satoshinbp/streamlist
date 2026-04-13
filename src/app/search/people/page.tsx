import Image from "next/image";
import Link from "next/link";
import { ImageIcon } from "lucide-react";
import tmdb from "@/data/tmdb/index.ts";

type Props = Readonly<{
  searchParams: Promise<{ query?: string }>;
}>;

export default async function SearchPage(props: Props) {
  const searchParams = await props.searchParams;
  const query = searchParams.query;

  if (!query) {
    return "Please provide a search query.";
  }

  const { results: people } = await tmdb.search.person({ query });

  if (people.length === 0) {
    return "There are no people that matched your query.";
  }

  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 xl:grid-cols-9 2xl:grid-cols-11 gap-3 mt-3">
      {people.map((person) => (
        <Link
          key={person.id}
          href={`/people/${person.id}`}
          className="group space-y-1.5"
        >
          <div className="relative aspect-2/3 rounded-lg overflow-hidden bg-muted border">
            {person.profilePath ? (
              <Image
                src={`https://image.tmdb.org/t/p/w500/${person.profilePath}`}
                alt={`Photo of ${person.name}`}
                fill
                className="object-cover transition-opacity group-hover:opacity-80"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ImageIcon className="size-8 text-muted-foreground" />
              </div>
            )}
          </div>
          <div>
            <p className="text-sm font-medium leading-tight truncate">
              {person.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {person.knownForDepartment}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
