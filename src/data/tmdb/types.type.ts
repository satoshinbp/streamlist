export interface Movie {
  adult: boolean;
  backdropPath: string;
  genreIds: number[];
  id: number;
  originalLanguage: string;
  originalTitle: string;
  overview: string;
  popularity: number;
  posterPath: string;
  releaseDate: string;
  title: string;
  video: boolean;
  voteAverage: number;
  voteCount: number;
}

export type MovieDetails = Omit<Movie, "genreIds"> & {
  belongsToCollection: string | null;
  budget: number;
  genres: { id: number; name: string }[];
  homepage: string;
  imdbId: string;
  productionCompanies: {
    id: number;
    logoPath: string | null;
    name: string;
    originCountry: string;
  }[];
  productionCountries: {
    iso31661: string;
    name: string;
  }[];
  revenue: number;
  runtime: number;
  spokenLanguages: {
    englishName: string;
    iso6391: string;
    name: string;
  }[];
  status: string;
  tagline: string;
};

export interface PersonMovieCredits {
  id: number;
  cast: (Movie & {
    character: string;
    creditId: string;
    order: number;
  })[];
  crew: (Movie & {
    creditId: string;
    department: string;
    job: string;
  })[];
}

export interface Person {
  adult: boolean;
  gender: number;
  id: number;
  knownForDepartment: string;
  name: string;
  originalName: string;
  popularity: number;
  profilePath: string;
  knownFor: (Movie & {
    mediaType: string;
  })[];
}

export type PersonDetails = Omit<Person, "originalName" | "knownFor"> & {
  alsoKnownAs: string[];
  biography: string;
  birthday: string;
  deathday: string;
  homepage: string;
  imdbId: string;
  placeOfBirth: string;
};

export interface MoviePersonCredits {
  id: number;
  cast: (Omit<Person, "knownFor"> & {
    castId: number;
    character: string;
    creditId: string;
    order: number;
  })[];
  crew: (Omit<Person, "knownFor"> & {
    order: number;
    creditId: string;
    department: string;
    job: string;
  })[];
}

export interface Provider {
  logPath: string;
  providerId: number;
  providerName: string;
  displayPriority: number;
}

export type WatchType = "flatrate" | "rent" | "buy";

export type Watch = {
  link: string;
} & Partial<Record<WatchType, Provider[]>>;

export interface MovieWatchProviders {
  id: number;
  results: Record<string, Watch>;
}

export interface Region {
  iso31661: string;
  englishName: string;
  nativeName: string;
}
