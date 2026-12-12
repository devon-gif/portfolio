import localFont from "next/font/local";

/**
 * Shared display serif for the light "Archer Studio" marketing system.
 * Exposes the --font-luxury-serif CSS variable consumed by the .archer-studio
 * theme in globals.css. Import { fraunces } and apply fraunces.variable on the
 * page root so every marketing page renders identical typography.
 */
export const fraunces = localFont({
  variable: "--font-luxury-serif",
  src: "./fonts/Fraunces.woff2",
  weight: "100 900",
  display: "swap",
});
