// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  /*
    Review deployment. Nothing reads this yet — there is no canonical tag, no
    og:url and no sitemap — so it is here to keep a fake domain out of the config,
    not because anything breaks. Point it at the restaurant's own domain when
    there is one, and revisit it the moment a sitemap or canonical URL is added.
  */
  site: "https://fogon-don-nino-landing.vercel.app",
  vite: {
    plugins: [tailwindcss()],
  },
});

/*
  Note on the `vite` override in package.json — it is what keeps this file
  type-clean, so do not drop it casually.

  `@tailwindcss/vite@4.3.x` accepts Vite ^5.2 || ^6 || ^7 || ^8 and npm resolves
  the highest (8), while `astro@5.18.x` bundles Vite 6. With both majors installed
  there are two physical copies of Vite, the Tailwind plugin gets typed against a
  different `Plugin` than `defineConfig` expects, and `astro check` fails on an
  identity mismatch that has no runtime effect whatsoever.

  Pinning Vite to the major Astro actually bundles collapses it to one copy and
  still satisfies Tailwind's peer range. The sibling project has the same skew and
  never noticed, because it never ran `astro check`.
*/
