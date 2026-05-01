import { useEffect } from "react";
import confetti from "canvas-confetti";

import { Loader, Error, Section } from "@/common";
import { Hero } from "./components";

import { useGetShowsQuery } from "@/services/TMDB";
import { maxWidth } from "@/styles";
import { sections } from "@/constants";
import { cn } from "@/utils/helper";

const HERO_TAMIL_STARS = [
  1123766, // Vijay Sethupathi
  550165,  // Dhanush
  1072750, // Fahadh Faasil
];

const Home = () => {
  useEffect(() => {
    const fire = (opts: confetti.Options) =>
      confetti({ disableForReducedMotion: true, ...opts });

    fire({
      particleCount: 80,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
    });
    fire({
      particleCount: 80,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
    });
    const t = window.setTimeout(() => {
      fire({
        particleCount: 120,
        spread: 100,
        startVelocity: 45,
        origin: { y: 0.4 },
      });
    }, 250);
    return () => window.clearTimeout(t);
  }, []);

  const { data, isLoading, isError } = useGetShowsQuery({
    category: "movie",
    language: "ta",
    withCast: HERO_TAMIL_STARS,
    page: 1,
  });

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return <Error error="Unable to fetch the movies! " />;
  }

  const heroMovies = (data?.results ?? [])
    .filter((m: { backdrop_path: string | null }) => m.backdrop_path)
    .slice(0, 5);

  return (
    <>
      <Hero movies={heroMovies} />
      <div className={cn(maxWidth, "lg:mt-12 md:mt-8 sm:mt-6 xs:mt-4 mt-2")}>
        {sections.map(({ title, category, type, language }) => (
          <Section
            title={title}
            category={category}
            type={type}
            language={language}
            key={title}
          />
        ))}
      </div>
    </>
  );
};

export default Home;
