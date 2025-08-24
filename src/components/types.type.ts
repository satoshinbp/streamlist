import type { Movie } from "@/data/tmdb/types.type";

export type MovieWithProvider = Movie & { netflix: boolean };
