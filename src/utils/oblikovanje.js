// Pomožne funkcije za prikaz datumov in cen v slovenskem jeziku.

const oblikaDatuma = new Intl.DateTimeFormat('sl-SI', {
  weekday: 'short',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const oblikaCene = new Intl.NumberFormat('sl-SI', {
  style: 'currency',
  currency: 'EUR',
})

export function formatirajDatum(isoDatum) {
  return oblikaDatuma.format(new Date(`${isoDatum}T00:00:00`))
}

export function formatirajCeno(cena) {
  return cena === 0 ? 'Brezplačno' : oblikaCene.format(cena)
}

export function razvrstiPoDatumu(seznam) {
  return [...seznam].sort((a, b) => a.datum.localeCompare(b.datum))
}

// Pravilna slovnična oblika besede "dogodek" glede na število (1 dogodek, 2 dogodka, 3 dogodki, 5 dogodkov).
export function steviloDogodkov(stevilo) {
  const ostanek = stevilo % 100
  if (ostanek === 1) return `${stevilo} dogodek`
  if (ostanek === 2) return `${stevilo} dogodka`
  if (ostanek === 3 || ostanek === 4) return `${stevilo} dogodki`
  return `${stevilo} dogodkov`
}
