// The first character, by code point, of the first and last word, uppercased.
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter((word) => word !== "");
  const picked = words.length > 1 ? [words[0], words.at(-1)] : words;
  return picked
    .map((word) => [...(word ?? "")][0] ?? "")
    .join("")
    .toUpperCase();
}
