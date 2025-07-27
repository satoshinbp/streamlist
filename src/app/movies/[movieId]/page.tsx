import { getMovie } from "@/app/api/tmdb/movies";
import SearchBox from "@/components/search-box";
import SearchResults from "@/components/search-results";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ movieId: string }>;
}) {
  const { movieId } = await params;
  const movie = await getMovie(movieId);

  return (
    <div className="container">
      <h1>{movie.title}</h1>
      <p>{movie.overview}</p>
    </div>
  );
}
