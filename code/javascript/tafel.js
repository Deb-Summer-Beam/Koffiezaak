// controleren of er genoeg zitplaatsen zijn
export function pastAanTafel(zitplaatsen, personen) {
  return zitplaatsen >= personen;
}
const boeking = { tafelnummer: 1, datum: "2026-12-17", tijd: "15:00" };

export function isTafelBezet(tafelnummer, datum, tijd) {
  // De tafel is bezet als het tafelnummer, de datum en de tijd overeenkomen.
  return tafelnummer === boeking.tafelnummer && datum === boeking.datum && tijd === boeking.tijd;
}