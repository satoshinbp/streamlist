import TrendingMovies from "@/components/trending-movies";

export default function Home() {
  return (
    <div className="p-4">
      <div className="flex flex-col items-center gap-4">
        <TrendingMovies />
      </div>
    </div>
  );
}
