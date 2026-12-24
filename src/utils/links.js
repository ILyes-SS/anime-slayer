export function animeLink(anime, page = "description") {
  return `/animePage/${encodeURIComponent(anime.anime_name)}/${page}`;
}
