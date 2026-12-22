# PROJECT

A static portfolio showcase for [boywithdragons](https://github.com/boywithdragons), designed for GitHub Pages at `/Projects/`.

## Architecture

Dependency-free HTML, CSS, and JavaScript are generated into `dist/` by Node.js. `data/projects.json` holds the nine editorially curated projects. `data/repositories.json` is a cache of GitHub repository facts. The build excludes featured repositories and empty repositories from the archive.

## Develop and test

Use Node.js 22 or later. Run `npm test`, then `npm run build`. Serve `dist` using a local static server with a `/Projects/` mount to test the exact deployment path. No browser secrets are used.

## Repository discovery

Run `npm run sync` to fetch all public owner repositories with GitHub API pagination. Set `GITHUB_TOKEN` for a higher rate limit. On API failure, the cached JSON remains available. GitHub Actions runs sync weekly before building. New nonempty repositories enter the archive automatically; descriptions and primary language come from repository metadata.

## Curation

Edit `data/projects.json` to update featured editorial content. The first three entries are fixed by test. Links are editorial and never overwritten by sync. Only add a live link after verifying deployment. The six remaining featured positions can be reordered in the JSON file.

## Deploy

Create a public GitHub repository named `Projects`, push this directory to `main`, then select **GitHub Actions** as the Pages source under Settings â†’ Pages. The included workflow builds and deploys the `dist` folder. The intended URL is `https://boywithdragons.github.io/Projects/`; it is not live until deployment succeeds.

## Known limitations

The archive cache is a starting snapshot and metadata descriptions may be sparse until sync runs. Project detail pages give concise verified summaries and link to source; project screenshots and independent live checks remain to be completed. Some project repositories require external keys or datasets to run locally. This site makes no claim about measured Lighthouse scores or production adoption.
