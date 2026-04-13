"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";

interface Person {
  id: number;
  name: string;
  character?: string;
  profilePath: string;
}

const INITIAL_COUNT = 16;

export default function PeopleGrid({ people }: { people: Person[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? people : people.slice(0, INITIAL_COUNT);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 xl:grid-cols-9 2xl:grid-cols-11 gap-2">
        {visible.map((person) => (
          <Link
            key={person.id}
            href={`/people/${person.id}`}
            className="group space-y-1"
          >
            <div className="relative aspect-2/3 rounded-lg overflow-hidden bg-muted border">
              {person.profilePath ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w500/${person.profilePath}`}
                  alt={`Photo of ${person.name}`}
                  fill
                  className="object-cover transition-opacity group-hover:opacity-80"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon className="size-6 text-muted-foreground" />
                </div>
              )}
            </div>
            <div>
              <p className="text-xs font-medium leading-tight truncate">
                {person.name}
              </p>
              {person.character && (
                <p className="text-[10px] text-muted-foreground leading-tight truncate">
                  {person.character}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>

      {people.length > INITIAL_COUNT && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded((prev) => !prev)}
          className="w-full"
        >
          {expanded ? "Show less" : `Show all ${people.length} people members`}
        </Button>
      )}
    </div>
  );
}
