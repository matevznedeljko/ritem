// Slovenske regije in kraji v njih – od mest do manjših krajev,
// kjer potekajo veselice. Uporabljajo se pri filtriranju
// (najprej regija, nato kraj) in v obrazcu za dodajanje dogodka.

const seznamRegij = [
  {
    naziv: 'Gorenjska',
    kraji: ['Begunje na Gorenjskem', 'Bled', 'Bohinj', 'Cerklje na Gorenjskem', 'Gorje', 'Jesenice', 'Kranj', 'Radovljica', 'Škofja Loka', 'Žiri'],
  },
  {
    naziv: 'Goriška',
    kraji: ['Ajdovščina', 'Cerkno', 'Idrija', 'Kanal', 'Kobarid', 'Most na Soči', 'Nova Gorica', 'Tolmin'],
  },
  {
    naziv: 'Jugovzhodna Slovenija',
    kraji: ['Črnomelj', 'Dolenjske Toplice', 'Kočevje', 'Metlika', 'Mirna Peč', 'Novo mesto', 'Ribnica', 'Semič', 'Šentjernej', 'Trebnje', 'Vinica', 'Žužemberk'],
  },
  {
    naziv: 'Koroška',
    kraji: ['Črna na Koroškem', 'Dravograd', 'Mežica', 'Prevalje', 'Radlje ob Dravi', 'Ravne na Koroškem', 'Slovenj Gradec'],
  },
  {
    naziv: 'Obalno-kraška',
    kraji: ['Ankaran', 'Divača', 'Izola', 'Komen', 'Koper', 'Piran', 'Portorož', 'Sežana'],
  },
  {
    naziv: 'Osrednjeslovenska',
    kraji: ['Brezovica pri Ljubljani', 'Domžale', 'Grosuplje', 'Ig', 'Kamnik', 'Litija', 'Ljubljana', 'Logatec', 'Medvode', 'Moravče', 'Škofljica', 'Velike Lašče', 'Vrhnika'],
  },
  {
    naziv: 'Podravje',
    kraji: ['Cirkulane', 'Destrnik', 'Hoče', 'Kidričevo', 'Lenart', 'Maribor', 'Ormož', 'Ptuj', 'Ruše', 'Slovenska Bistrica'],
  },
  {
    naziv: 'Pomurje',
    kraji: ['Beltinci', 'Cankova', 'Gornja Radgona', 'Lendava', 'Ljutomer', 'Moravske Toplice', 'Murska Sobota', 'Radenci', 'Turnišče'],
  },
  {
    naziv: 'Posavje',
    kraji: ['Bizeljsko', 'Brežice', 'Kostanjevica na Krki', 'Krško', 'Radeče', 'Sevnica'],
  },
  {
    naziv: 'Primorsko-notranjska',
    kraji: ['Cerknica', 'Ilirska Bistrica', 'Nova vas (Bloke)', 'Pivka', 'Postojna', 'Stari trg pri Ložu'],
  },
  {
    naziv: 'Savinjska',
    kraji: ['Braslovče', 'Celje', 'Laško', 'Mozirje', 'Polzela', 'Rogaška Slatina', 'Slovenske Konjice', 'Šentjur', 'Šoštanj', 'Velenje', 'Žalec'],
  },
  {
    naziv: 'Zasavje',
    kraji: ['Hrastnik', 'Izlake', 'Kisovec', 'Trbovlje', 'Zagorje ob Savi'],
  },
]

// Kraje razvrstimo po slovenski abecedi (č, š, ž na pravem mestu).
export const regije = seznamRegij.map((regija) => ({
  naziv: regija.naziv,
  kraji: [...regija.kraji].sort((a, b) => a.localeCompare(b, 'sl')),
}))

export const imenaRegij = regije.map((regija) => regija.naziv)

export const steviloVsehKrajev = regije.reduce((vsota, regija) => vsota + regija.kraji.length, 0)

// Vrne seznam krajev v izbrani regiji (prazen seznam, če regija ne obstaja).
export function krajiVRegiji(imeRegije) {
  return regije.find((regija) => regija.naziv === imeRegije)?.kraji ?? []
}

// Vrne ime regije, v kateri leži kraj (ali prazen niz).
export function regijaKraja(kraj) {
  return regije.find((regija) => regija.kraji.includes(kraj))?.naziv ?? ''
}
