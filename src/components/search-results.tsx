import MovieSummaryCard from "@/components/movie-summary-card.tsx";
import Profile from "@/components/profile.tsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function SearchResults({ query }: { query: string }) {
  const { results: movies } = await tmdb.search.movie({
    query: typeof query === "string" ? query : "",
  });
  const { results: people } = await tmdb.search.person({
    query: typeof query === "string" ? query : "",
  });

  return (
    <div className="flex gap-8">
      <Tabs defaultValue="movies">
        <TabsList>
          <TabsTrigger value="movies">Movies</TabsTrigger>
          <TabsTrigger value="people">People</TabsTrigger>
        </TabsList>
        <TabsContent value="movies" className="flex flex-col gap-4">
          {movies.length > 0
            ? movies.map((movie) => (
                <MovieSummaryCard key={movie.id} movie={movie} />
              ))
            : "There are no movies that matched your query."}
        </TabsContent>

        <TabsContent value="people">
          <div className="flex flex-col gap-4">
            {people.length > 0
              ? people.map((person) => (
                  <div className="flex items-center gap-4" key={person.id}>
                    <Profile person={person} className="size-12" />
                    <div>
                      <p className="text-title">{person.name}</p>
                      <p>
                        {person.knownForDepartment}
                        {" / "}
                        <span className="text-subtitle">
                          {person.knownFor
                            .map((movie) => movie.title)
                            .join(", ")}
                        </span>
                      </p>
                    </div>
                  </div>
                ))
              : "There are no movies that matched your query."}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
