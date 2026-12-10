# Personal Website

My personal website, built with [Next.js](https://nextjs.org/) ❤️.

## Run the code locally

```
npm install
```

```
npm run dev
```

## Build

`npm run build` writes a static site to `out/`. `npm run serve` previews that
build locally.

## Deploy

Netlify builds `master` on every push and publishes `out/` — see
`netlify.toml`.

## Writing a post

Add `src/blogs/<year>/<slug>/index.md` with front matter:

```
---
path: "/blog/<year>/<slug>"
date: "2021-02-02"
title: "Post title"
---
```

The `path` value is the URL the post is published at. Images go in
`public/blog/<year>/<slug>/` and are referenced by absolute path.

## Kids games

`/kids/` lists little games for my daughter. Each game is plain HTML/JS in
`public/kids/<game>/`, with nothing to build. `public/kids/play/` is the
launcher she uses: big tiles and no links out. `public/kids/sw.js` caches it
all for offline play. Add a new game to `GAMES` in `sw.js`, to
`src/data/kids-games.json`, and as a tile in `public/kids/play/index.html`.
