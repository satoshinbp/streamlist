import { ImageIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar.tsx";
import type { Person } from "@/data/tmdb/types.type.ts";

export default function Profile({
  person,
  className,
}: {
  person: Person;
  className?: string;
}) {
  return (
    <Avatar className={className}>
      <AvatarImage
        src={`https://image.tmdb.org/t/p/w500/${person.profilePath}`}
        alt={`Profile of ${person.name}`}
        className="object-cover"
      />
      <AvatarFallback>
        <ImageIcon />
      </AvatarFallback>
    </Avatar>
  );
}
