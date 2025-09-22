import { ImageIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar.tsx";

export default function Profile({
  person,
  className,
}: {
  person: { name: string; profilePath: string };
  className?: string;
}) {
  return (
    <Avatar className={className}>
      <AvatarImage
        src={`https://image.tmdb.org/t/p/w500/${person.profilePath}`}
        alt={`Profile of ${person.name}`}
        title={person.name}
        className="object-cover"
      />
      <AvatarFallback>
        <ImageIcon />
      </AvatarFallback>
    </Avatar>
  );
}
