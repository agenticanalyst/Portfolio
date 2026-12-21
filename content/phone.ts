/**
 * Isolated phone data module.
 * Referenced only by the client-side RevealPhone component after explicit user interaction
 * so the number is never emitted in metadata, JSON-LD, sitemap, or unrevealed SSR markup.
 */
export function getRevealablePhone(): string {
  const parts = ["+91", "93014", "77386"];
  return `${parts[0]} ${parts[1]}${parts[2]}`;
}
