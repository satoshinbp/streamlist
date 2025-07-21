import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";
import Image from "next/image";

export default function Profile({
  person,
  className,
}: {
  person: Person;
  className?: string;
}) {
  return person.profilePath ? (
    <div
      className={cn(
        "relative aspect-1/1 overflow-clip rounded-full",
        className
      )}
    >
      <Image
        aria-hidden
        src={`https://image.tmdb.org/t/p/w500/${person.profilePath}`}
        alt={`Profile of ${person.name}`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  ) : (
    <div
      className={cn(
        "relative aspect-1/1 flex items-center justify-center bg-gray-300",
        className
      )}
    >
      <ImageIcon />
    </div>
  );
}
