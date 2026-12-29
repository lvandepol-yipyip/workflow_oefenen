// Alle bedragen zijn in centen.
export function totaal(producten) {
  return producten.reduce((som, p) => som + p.prijs * p.aantal, 0);
}

export function metKorting(bedrag, percentage) {
  if (percentage < 0 || percentage > 100) {
    throw new RangeError("Korting moet tussen 0 en 100 liggen");
  }
  return Math.round(bedrag * (1 - percentage / 100));
}
