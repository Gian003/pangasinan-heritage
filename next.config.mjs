/**
 * NEXT.JS CONFIGURATION – settings for building a static site for GitHub Pages.
 */

// GitHub Pages serves a project at https://<user>.github.io/<repo-name>/,
// so every URL needs the repo name in front of it. Change this if the
// repository is renamed.
const basePath = "/pangasinan-heritage";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static Site Generation: `npm run build` writes plain HTML/CSS/JS files
  // into the `out/` folder. No Node.js server is needed to host them.
  output: "export",

  images: {
    // Next.js normally resizes images on a server. GitHub Pages has no
    // server, so we saved each photo in 3 sizes (public/images/) and this
    // "custom loader" picks the right file for each screen width.
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.js",
    // The widths offered to the browser in each image's `srcset`.
    // They match the files we generated: *-320, *-640, *-1280.webp
    imageSizes: [320],
    deviceSizes: [640, 1280],
  },

  basePath,

  // Generates /about/index.html instead of /about.html. GitHub Pages
  // serves folders with index.html reliably, so every URL works.
  trailingSlash: true,

  // Makes the base path available in components (used by the Image atom).
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
