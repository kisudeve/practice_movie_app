import MovieHeader from "./MovieHeader";
import MovieMain from "./MovieMain";
import { axiosInstance } from "../api/axios";
import { Suspense } from "react";
import MovieLoader from "./MovieLoader";
import MovieList from "./MovieList";

async function fetchMovies(movie: string) {
  await new Promise((resolve) =>
    setTimeout(resolve, [2000, 4000, 6000, 8000][Math.floor(Math.random() * 3)])
  );
  const {
    data: { results },
  } = await axiosInstance.get(movie);
  return results;
}
export default function Movie() {
  const nowPromise = fetchMovies("now_playing");
  const popularPromise = fetchMovies("popular");
  const upcomingPromise = fetchMovies("upcoming");
  return (
    <>
      <MovieHeader />
      <MovieMain />
      <Suspense fallback={<MovieLoader title="Now Playing" />}>
        <MovieList usePromise={nowPromise} title="Now Playing" />
      </Suspense>
      <Suspense fallback={<MovieLoader title="Popular" />}>
        <MovieList usePromise={popularPromise} title="Popular" />
      </Suspense>
      <Suspense fallback={<MovieLoader title="Upcoming" />}>
        <MovieList usePromise={upcomingPromise} title="Upcoming" />
      </Suspense>
    </>
  );
}
