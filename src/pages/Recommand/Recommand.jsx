import { ArrowRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage";
import Message from "../../components/Message";
import { animeLink } from "../../utils/links";
import { useRecommands } from "../../utils/queries";

const Pick = ({ label, anime }) => (
  <Link to={animeLink(anime)} className="group flex-1 min-w-0 max-w-44">
    <p className="text-sm text-muted mb-2">{label}</p>
    <img
      src={anime.poster}
      alt=""
      loading="lazy"
      className="w-full aspect-[225/320] object-cover rounded-xl bg-raised"
    />
    <h2 className="font-semibold leading-snug mt-2 group-hover:text-accent-soft transition-colors">
      {anime.anime_name}
    </h2>
  </Link>
);

const Recommand = () => {
  const { data, isLoading, isLoadingError } = useRecommands();

  if (isLoadingError) return <ErrorMessage />;
  return (
    <div className="flex flex-col gap-6">
      <title>For you | Anime Slayer</title>
      <h1 className="font-display text-3xl">For you</h1>
      {data?.length === 0 ? <Message title="No recommendations yet" /> : null}
      <ul className="grid lg:grid-cols-2 gap-6" aria-busy={isLoading}>
        {isLoading
          ? [0, 1].map((i) => (
              <li key={i} className="h-96 rounded-2xl bg-surface animate-pulse" />
            ))
          : data.map(({ loved, will_love, explanation }) => (
              <li
                key={loved.anime_name + will_love.anime_name}
                className="rounded-2xl bg-surface p-4 sm:p-6 flex flex-col gap-4"
              >
                <div className="flex justify-center gap-3 sm:gap-5">
                  <Pick label="If you loved" anime={loved} />
                  <ArrowRight className="self-center shrink-0 text-accent-soft" aria-hidden />
                  <Pick label="You will love" anime={will_love} />
                </div>
                {explanation ? (
                  <p className="text-center text-muted text-balance">{explanation}</p>
                ) : null}
              </li>
            ))}
      </ul>
    </div>
  );
};

export default Recommand;
