import React from "react";
import { useOutletContext } from "react-router-dom";

const Description = () => {
  const anime = useOutletContext();
  const facts = [
    ["Studio", anime.studio],
    ["Source", anime.source],
    ["Episode duration", anime.episode_duration],
    ["Season", anime.season],
  ].filter(([, value]) => value);

  return (
    <div className="grid lg:grid-cols-[1fr_16rem] gap-8">
      <div className="flex flex-col gap-6 min-w-0">
        <p className="leading-relaxed max-w-[70ch] whitespace-pre-line">
          {anime.summary}
        </p>
        {anime.trailer ? (
          <section>
            <h2 className="font-display text-2xl mb-2">Trailer</h2>
            <iframe
              className="w-full aspect-video rounded-xl bg-surface"
              src={"https://www.youtube.com/embed/" + anime.trailer}
              title={`${anime.anime_name} trailer`}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </section>
        ) : null}
      </div>
      <aside className="flex flex-col gap-6 max-lg:order-first">
        <ul aria-label="Genres" className="flex flex-wrap gap-2">
          {anime.genres?.map((genre) => (
            <li key={genre} className="bg-raised text-sm rounded-md px-2.5 py-1">
              {genre}
            </li>
          ))}
        </ul>
        <dl className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt className="text-sm text-muted">{name}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
};

export default Description;
