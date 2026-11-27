import { promises } from "dns";
import React, { Suspense } from "react";
import { games } from "../../data/game";
import { FaCalendar, FaDesktop, FaGamepad, FaStar } from "react-icons/fa";

interface MainGamePageProps {
  params: Promise<{ slug: string[] }>;
}

const MainGamePageContent = async ({ params }: MainGamePageProps) => {
  const { slug } = await params;
  const [category, gameSlug] = slug;
  const game = games.find(
    (game) => game.category == category && game.slug == gameSlug,
  );

  if (!game) {
    return <h1>Game not found</h1>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/**Game Banner */}
      <div className="relative w-full h-96 overflow-hidden rounded-lg shadow-lg">
        <img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white text-center">
            {game.title}
          </h1>
        </div>
      </div>

      {/**Game Details */}
      <div className="mt-8 space-y-6">
        <p className="text-lg text-gray-900 leading-relaxed">
          {game.description}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-gray-300">
          <div className="flex items-center bg-gray-800 p-4 rounded-lg">
            <FaStar className="text-yellow-400 mr-2" />
            <span>Rating:{game.rating}/10</span>
          </div>
          <div className="flex items-center bg-gray-800 p-4 rounded-lg">
            <FaCalendar className="mr-2" />
            <span>Release Day:{game.releaseDate}</span>
          </div>
          <div className="flex items-center bg-gray-800 p-4 rounded-lg">
            <FaGamepad className="mr-2" />
            <span>Developer:{game.developer}</span>
          </div>
          <div className="flex items-center bg-gray-800 p-4 rounded-lg">
            <FaDesktop className="mr-2" />
            <span>Platform:{game.platforms.join(", ")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const MainGamePage = ({ params }: MainGamePageProps) => {
  return (
    <Suspense fallback={<div>Loading game...</div>}>
      <MainGamePageContent params={params} />
    </Suspense>
  );
};

export default MainGamePage;
