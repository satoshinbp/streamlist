import { searchMovie } from "@/api/tmdb/search";
import { Card, CardContent } from "@/components/ui/card";
import MoviePoster from "@/components/movie-poster";
import { truncateText } from "@/lib/text";
import { formatDisplayDate } from "@/lib/date";

export default async function SearchResults({ query }: { query: string }) {
  const { results: movies } = await searchMovie({
    query: typeof query === "string" ? query : "",
  });

  return (
    <div className="flex gap-8">
      <div className="w-36">Search results</div>
      <div className="flex flex-col gap-4">
        {movies.length > 0
          ? movies.map((movie) => (
              <Card key={movie.id} className="p-0">
                <CardContent className="min-h-36 p-0 flex">
                  <MoviePoster movie={movie} className="h-full rounded-l-xl" />
                  <div className="p-4 flex flex-col gap-2 justify-between">
                    <div>
                      <p className="text-title">{movie.title}</p>
                      {movie.releaseDate && (
                        <p className="text-subtitle">
                          {formatDisplayDate(movie.releaseDate)}
                        </p>
                      )}
                    </div>
                    <p>{truncateText(movie.overview, 300)}</p>
                  </div>
                </CardContent>
              </Card>
            ))
          : "There are no movies that matched your query."}
      </div>
    </div>
  );
}
