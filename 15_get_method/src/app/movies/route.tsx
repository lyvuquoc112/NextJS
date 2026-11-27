// export async function GET() {
//   return new Response("Hello from the GET method");
// }

import { NextRequest } from "next/server";
import { movies } from "./db";

// export async function GET() {
//   return Response.json(movies);
// }

export async function POST(request: Request) {
  let movie = await request.json();
  console.log("---------------", movie);

  const newMovie = { ...movie };
  movies.push(newMovie);
  return new Response(JSON.stringify(newMovie));
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("query");

  const filteredMovies = query
    ? movies.filter((m) => m.name.toLowerCase().includes(query))
    : movies;

  return new Response(JSON.stringify(filteredMovies));
}
