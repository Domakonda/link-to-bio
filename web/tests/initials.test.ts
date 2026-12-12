import { expect, test } from "bun:test";
import { initials } from "../src/lib/initials";

test.each([
  ["Aravind Domakonda", "AD"],
  ["  aravind   domakonda  ", "AD"],
  ["Aravind Kumar Domakonda", "AD"],
  ["Aravind", "A"],
  ["", ""],
  ["   ", ""],
  ["Élodie Ñúñez", "ÉÑ"],
  ["𝒜da Lovelace", "𝒜L"],
])("C1 initials(%p) is %p", (name, expected) => {
  expect(initials(name)).toBe(expected);
});
