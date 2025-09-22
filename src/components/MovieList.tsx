import { useEffect, useState } from "react";
import MovieLoaderCard from "./MovieCardLoader";
import MovieListItem from "./MovieListItem";
import { axiosInstance } from "../api/axios";

export default function MovieList({
  title,
  movie,
}: {
  title: string;
  movie: string;
}) {
  const [movies, setMovies] = useState<MovieType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      await new Promise((resolve) =>
        setTimeout(
          resolve,
          [2000, 4000, 6000, 8000][Math.floor(Math.random() * 4)]
        )
      );
      setIsLoading(true);
      try {
        const {
          data: { results },
        } = await axiosInstance.get(movie);
        setMovies(results);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [movie]);
  return (
    <>
      <article className="bg-black px-4 pt-4 xs:px-0">
        <section className="container mx-auto py-8 text-white">
          <span className="text-yellow-600">ONLINE STREAMING</span>
          <h2 className="text-[36px] font-bold mb-8">{title}</h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:px-0">
            {/* 아이템 1개 */}
            {isLoading && <MovieLoaderCard />}
            {!isLoading &&
              movies.map((movie) => (
                <MovieListItem key={movie.id} {...movie} />
              ))}
          </div>
        </section>
      </article>
    </>
  );
}
