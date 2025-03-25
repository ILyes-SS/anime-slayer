import React from "react";

const Trailer = ({ src }) => {
  return (
    <section className="p-3">
      <h1 className="text-gray-200 text-3xl font-semibold">Trailer</h1>
      <div className="relative mt-3 w-full pb-[56.25%] h-0">
        <iframe
          className="rounded-2xl absolute top-0 left-0 w-full h-full"
          src={"https://www.youtube.com/embed/" + src}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
};

export default Trailer;
