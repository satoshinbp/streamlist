import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { format } from "date-fns";

export function MoviePoster({
  movie,
}: {
  movie: { title: string; posterPath: string; releaseDate: string };
}) {
  const releaseDate = new Date(movie.releaseDate);

  return (
    <Card className="pt-0 border-none shadow-none">
      <CardContent className="p-0">
        <Image
          aria-hidden
          src={`https://image.tmdb.org/t/p/w500/${movie.posterPath}`}
          alt="Globe icon"
          width={0}
          height={0}
          className="w-full h-auto rounded-lg"
        />
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-1 text-lg md:text-base lg:text-sm xl:text-xs px-2.5">
        <p className="font-semibold">{movie.title}</p>
        <p>{format(releaseDate, "yyyy-MM-dd")}</p>
      </CardFooter>
    </Card>
  );
}
