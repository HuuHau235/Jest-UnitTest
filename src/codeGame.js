export function toCamelCase(str) {
  if (!str) return "";

  return str
    .split(/[-_]/)
    .map((word, index) =>
      index === 0
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join("");
}

export function spinWords(string) {
  return string
    .split(" ")
    .map(word =>
      word.length >= 5 ? word.split("").reverse().join("") : word
    )
    .join(" ");
}
