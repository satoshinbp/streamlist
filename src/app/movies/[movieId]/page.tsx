import tmdb from "@/data/tmdb";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ movieId: string }>;
}) {
  const { movieId } = await params;
  const movie = await tmdb.movies.getDetails(movieId);

  return (
    <div className="container">
      <h1>{movie.title}</h1>
      <p>{movie.overview}</p>
    </div>
  );
}
