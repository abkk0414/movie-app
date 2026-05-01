import { Link } from "react-router-dom";
import { FaYoutube, FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useMediaQuery } from "usehooks-ts";

import Image from "../Image";
import { IMovie } from "@/types";
import { useWatchlist } from "@/context/watchlistContext";
import { cn } from "@/utils/helper";

const MovieCard = ({
  movie,
  category,
}: {
  movie: IMovie;
  category: string;
}) => {
  const { poster_path, original_title: title, name, id, release_date, first_air_date } = movie;
  const isMobile = useMediaQuery("(max-width: 380px)");
  const { has, toggle } = useWatchlist();
  const cat = category as "movie" | "tv";
  const saved = has(String(id), cat);
  const year = (release_date || first_air_date || "").slice(0, 4);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle({
      id: String(id),
      category: cat,
      title: title || name,
      poster_path,
      addedAt: Date.now(),
      year,
    });
  };

  return (
    <>
      <div className="relative w-[170px]">
        <Link
          to={`/${category}/${id}`}
          className="dark:bg-[#1f1f1f] bg-[#f5f5f5] rounded-lg relative group w-[170px] select-none xs:h-[250px] h-[216px] overflow-hidden block"
        >
          <Image
            height={!isMobile ? 250 : 216}
            width={170}
            src={`https://image.tmdb.org/t/p/original/${poster_path}`}
            alt={movie.original_title}
            className=" object-cover rounded-lg drop-shadow-md shadow-md group-hover:shadow-none group-hover:drop-shadow-none transition-all duration-300 ease-in-out"
            effect="zoomIn"
          />

          <div className="absolute top-0 left-0 w-[170px]  h-full group-hover:opacity-100 opacity-0 bg-[rgba(0,0,0,0.6)] transition-all duration-300 rounded-lg flex items-center justify-center">
            <div className="xs:text-[48px] text-[42px] text-[#ff0000] scale-[0.4] group-hover:scale-100 transition-all duration-300 ">
              <FaYoutube />
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleBookmark}
          aria-label={saved ? "Remove from watchlist" : "Add to watchlist"}
          aria-pressed={saved}
          className={cn(
            "absolute top-2 right-2 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors duration-200",
            saved && "text-[#ff0000]"
          )}
        >
          {saved ? <FaBookmark size={14} /> : <FaRegBookmark size={14} />}
        </button>
      </div>

      <h4 className="dark:text-gray-300 text-center cursor-default sm:text-base xs:text-[14.75px] text-[14px] font-medium ">
        {(title?.length > 50 ? title.split(":")[0] : title) || name}
      </h4>
      {year && (
        <p className="text-center text-[12.5px] dark:text-gray-500 text-gray-500 -mt-[2px]">
          {year}
        </p>
      )}
    </>
  );
};

export default MovieCard
