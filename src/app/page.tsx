import TrendingMovies from "@/components/trending-movies";

export default function Home() {
  return (
    <div className="max-w-6xl m-auto px-16 py-8 flex flex-col items-center gap-4">
      <TrendingMovies />
    </div>
  );
}
