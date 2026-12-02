// Slovenske statistične regije in večji kraji v njih.
// Uporabljajo se pri filtriranju (najprej regija, nato kraj) in v obrazcu.

export const regije = [
  { naziv: 'Gorenjska', kraji: ['Bled', 'Bohinj', 'Jesenice', 'Kranj', 'Radovljica', 'Škofja Loka'] },
  { naziv: 'Goriška', kraji: ['Ajdovščina', 'Idrija', 'Kobarid', 'Nova Gorica', 'Tolmin'] },
  { naziv: 'Jugovzhodna Slovenija', kraji: ['Črnomelj', 'Kočevje', 'Metlika', 'Novo mesto'] },
  { naziv: 'Koroška', kraji: ['Dravograd', 'Radlje ob Dravi', 'Ravne na Koroškem', 'Slovenj Gradec'] },
  { naziv: 'Obalno-kraška', kraji: ['Izola', 'Koper', 'Piran', 'Portorož', 'Sežana'] },
  { naziv: 'Osrednjeslovenska', kraji: ['Domžale', 'Grosuplje', 'Kamnik', 'Ljubljana', 'Vrhnika'] },
  { naziv: 'Podravska', kraji: ['Lenart', 'Maribor', 'Ormož', 'Ptuj', 'Slovenska Bistrica'] },
  { naziv: 'Pomurska', kraji: ['Beltinci', 'Gornja Radgona', 'Lendava', 'Ljutomer', 'Murska Sobota'] },
  { naziv: 'Posavska', kraji: ['Brežice', 'Krško', 'Sevnica'] },
  { naziv: 'Primorsko-notranjska', kraji: ['Cerknica', 'Ilirska Bistrica', 'Postojna'] },
  { naziv: 'Savinjska', kraji: ['Celje', 'Laško', 'Rogaška Slatina', 'Velenje', 'Žalec'] },
  { naziv: 'Zasavska', kraji: ['Hrastnik', 'Trbovlje', 'Zagorje ob Savi'] },
]

export const imenaRegij = regije.map((regija) => regija.naziv)

// Vrne seznam krajev v izbrani regiji (prazen seznam, če regija ne obstaja).
export function krajiVRegiji(imeRegije) {
  return regije.find((regija) => regija.naziv === imeRegije)?.kraji ?? []
}

// Vrne ime regije, v kateri leži kraj (ali prazen niz).
export function regijaKraja(kraj) {
  return regije.find((regija) => regija.kraji.includes(kraj))?.naziv ?? ''
}
