/**
 * ESLINT CONFIGURATION – checks the code for common mistakes.
 * Run it with:  npm run lint
 *
 * Uses Next.js's recommended rules ("core-web-vitals" also warns about
 * things that hurt performance, like using <img> instead of next/image).
 */
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  // Generated folders — not our source code, so don't check them.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
