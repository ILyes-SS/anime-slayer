// Runs at the end of the build. Writes the pages as ready-made HTML, so that
// they show before the JavaScript and Supabase answer.
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { renderToString } from "react-dom/server";
import { createMemoryRouter } from "react-router-dom";
import App from "./App";
import queryClient, { addSnapshot } from "./config/queryClient";
import supabase from "./config/SupabaseClient";
import { routes } from "./routes";
import { animeLink } from "./utils/links";
import { recommandsQuery } from "./utils/queries";

const dist = path.resolve("dist");
const assets = fs.readdirSync(`${dist}/assets`);
const asset = (pattern) => `/assets/${assets.find((name) => pattern.test(name))}`;

let shell = fs.readFileSync(`${dist}/index.html`, "utf8");
const css = shell.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
const loginCode = assets.find(
  (name) => name.endsWith(".js") && !shell.includes(name)
);
const head = [
  asset(/^figtree-latin-wght.*woff2$/),
  asset(/^bebas-neue-latin-400.*woff2$/),
]
  .map((href) => `<link rel="preload" as="font" type="font/woff2" href="${href}" crossorigin>`)
  // hides what only visitors see until React knows the user (see index.css)
  .concat(
    `<script>if(Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k))){document.documentElement.className="has-session";document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:"/assets/${loginCode}"}))}</script>`,
    `<style>${fs.readFileSync(dist + css[1], "utf8")}</style>`
  )
  .join("");
shell = shell.replace(css[0], () => head);

// Netlify sends app.html for every address that has no page of its own
fs.writeFileSync(`${dist}/app.html`, shell);

async function load(query) {
  const { data, error } = await query.abortSignal(AbortSignal.timeout(15_000));
  if (error) throw new Error(error.message);
  return data;
}

function write(file, url, snapshot) {
  const html = renderToString(
    <App router={createMemoryRouter(routes, { initialEntries: [url] })} />
  );
  // React puts titles and image preloads first; they belong in the head
  const [, tags, body] = html.match(/^((?:<title>.*?<\/title>|<link[^>]*>)*)(.*)$/s);
  const page = shell
    .replace(/<title>.*?<\/title>/, "")
    .replace("</head>", () => tags + "</head>")
    .replace('<div id="root"></div>', () =>
      `<div id="root" data-path="${encodeURI(decodeURI(url))}">${body}</div>` +
      `<script id="snapshot" type="application/json">${snapshot}</script>`
    );
  fs.mkdirSync(path.dirname(`${dist}/${file}`), { recursive: true });
  fs.writeFileSync(`${dist}/${file}`, page);
}

try {
  globalThis.localStorage = { getItem: () => null };
  const [animes, episodes, recommands] = await Promise.all([
    load(supabase.from("anime").select().order("anime_id")),
    load(supabase.from("episodes").select().order("episode_num")),
    load(recommandsQuery()),
  ]);
  // ponytail: every page carries the whole list. Fine for a few hundred animes.
  const data = { animes, episodes, recommands };
  const snapshot = JSON.stringify(data).replaceAll("<", "\\u003c");
  addSnapshot(data);
  queryClient.setQueryData(["user"], null);

  write("index.html", "/animes/all", snapshot);
  write("animes/all.html", "/animes/all", snapshot);
  write("recommand.html", "/recommand", snapshot);

  // Netlify redirects to lowercase when a file has the same path as the address,
  // which would change the name of the anime. So these pages get neutral file
  // names, and _redirects connects them to their addresses.
  const redirects = [];
  for (const anime of animes) {
    if (/[/\\?#%:*]/.test(anime.anime_name)) continue; // special in _redirects
    const pages = ["description", "episodes"].concat(
      episodes
        .filter((episode) => episode.anime_id === anime.anime_id)
        .map((episode) => `episodes/${episode.episode_num}`)
    );
    for (const page of pages) {
      const file = `pages/${anime.anime_id}-${page.replace("/", "-")}.html`;
      write(file, animeLink(anime, page), snapshot);
      redirects.push(`${animeLink(anime, page)} /${file} 200\n`);
    }
  }
  const rules = fs.readFileSync(`${dist}/_redirects`, "utf8");
  fs.writeFileSync(`${dist}/_redirects`, redirects.join("") + rules);
  console.log("Prerendered the pages");
} catch (error) {
  // The site still works without them, only slower
  console.warn("Could not prerender the pages:", error);
}
fs.rmSync(`${dist}/.prerender`, { recursive: true });
process.exit();
