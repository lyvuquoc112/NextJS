import ShowMovie from "@/components/custom-components/ShowMovie";
import { prisma } from "@/utils/prisma";
import { connection } from "next/server";
import { Suspense } from "react";

function AllMovies() {
  return (
    <div>
      <h1>All Movies</h1>
      <Suspense fallback={<p>Loading movies...</p>}>
        <MovieList />
      </Suspense>
    </div>
  );
}

async function MovieList() {
  await connection();
  const movies = await prisma.orm.Movie.all();

  return movies.length > 0 ? (
    <div>
      {movies.map((movie) => (
        <ShowMovie key={movie.id} data={movie} />
      ))}
    </div>
  ) : (
    <p>No movies found.</p>
  );
}

export default AllMovies;
