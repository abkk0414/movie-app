import { Link } from "react-router-dom";
import { FaRegBookmark } from "react-icons/fa";

import { MovieCard } from "@/common";
import { useWatchlist } from "@/context/watchlistContext";
import { smallMaxWidth } from "@/styles";
import { IMovie } from "@/types";

const Watchlist = () => {
  const { items } = useWatchlist();

  if (items.length === 0) {
    return (
      <section className={`${smallMaxWidth} min-h-[60vh] flex items-center justify-center`}>
        <div className="flex flex-col items-center gap-3 text-center font-nunito">
          <FaRegBookmark className="dark:text-gray-300 text-gray-700 w-12 h-12" />
          <h3 className="sm:text-2xl xs:text-xl text-lg dark:text-gray-50 text-gray-900 font-semibold">
            Your watchlist is empty
          </h3>
          <p className="sm:text-base text-[14px] dark:text-gray-300 text-gray-700 max-w-[420px]">
            Browse movies and TV shows and tap the bookmark icon to save titles here for later.
          </p>
          <Link
            to="/"
            className="mt-2 sm:py-2 py-[6px] sm:px-6 px-4 bg-[#ff0000] text-gray-50 rounded-full sm:text-[15.25px] text-[14px] shadow-md hover:-translate-y-1 transition-all duration-300 font-medium"
          >
            Start browsing
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={`${smallMaxWidth} pt-6`}>
      <h2 className="sm:text-2xl xs:text-xl text-lg font-bold dark:text-gray-50 text-gray-900 font-nunito mb-6">
        My Watchlist <span className="dark:text-gray-400 text-gray-500 font-normal">({items.length})</span>
      </h2>

      <div className="flex flex-wrap xs:gap-4 gap-[14px] justify-center">
        {items.map((item) => {
          const movie: IMovie = {
            id: item.id,
            poster_path: item.poster_path,
            original_title: item.title,
            name: item.title,
            overview: "",
            backdrop_path: "",
            release_date: item.year ? `${item.year}-01-01` : undefined,
          };
          return (
            <div
              key={`${item.category}-${item.id}`}
              className="flex flex-col xs:gap-4 gap-2 xs:max-w-[170px] max-w-[124px] rounded-lg lg:mb-6 md:mb-5 sm:mb-4 mb-[10px]"
            >
              <MovieCard movie={movie} category={item.category} />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Watchlist;
