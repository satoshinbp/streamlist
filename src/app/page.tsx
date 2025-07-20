import TrendingMovies from "@/components/trending-movies";

export default function Home() {
  return (
    <div className="max-w-6xl m-auto p-4 flex flex-col gap-4">
      <TrendingMovies />
    </div>
  );
}
