import test from "node:test";
import assert from "node:assert/strict";
import { totaal, metKorting } from "../src/prijs.js";

test("telt producten op", () => {
  const producten = [
    { prijs: 250, aantal: 2 },
    { prijs: 100, aantal: 1 },
  ];
  assert.equal(totaal(producten), 600);
});

test("een lege winkelwagen kost niets", () => {
  assert.equal(totaal([]), 0);
});

test("past korting toe", () => {
  assert.equal(metKorting(1000, 20), 800);
});

test("weigert ongeldige korting", () => {
  assert.throws(() => metKorting(1000, 120), RangeError);
});
