// Slovenske pokrajine (stare, tradicionalne regije) in kraji v njih – od mest
// do manjših krajev, kjer potekajo veselice. Ljubljana z okolico je zaradi lege
// na stiku Gorenjske, Notranjske in Dolenjske uvrščena v Osrednjo Slovenijo.
// Uporabljajo se pri filtriranju (najprej regija, nato kraj) in v obrazcu.

const seznamRegij = [
  {
    naziv: 'Bela krajina',
    kraji: ['Črnomelj', 'Metlika', 'Semič', 'Vinica'],
  },
  {
    naziv: 'Dolenjska',
    kraji: ['Dolenjske Toplice', 'Grosuplje', 'Kočevje', 'Kostanjevica na Krki', 'Krško', 'Litija', 'Mirna Peč', 'Novo mesto', 'Ribnica', 'Šentjernej', 'Trebnje', 'Velike Lašče', 'Žužemberk'],
  },
  {
    naziv: 'Gorenjska',
    kraji: ['Begunje na Gorenjskem', 'Bled', 'Bohinj', 'Cerklje na Gorenjskem', 'Domžale', 'Gorje', 'Jesenice', 'Kamnik', 'Kranj', 'Medvode', 'Moravče', 'Radovljica', 'Škofja Loka', 'Žiri'],
  },
  {
    naziv: 'Koroška',
    kraji: ['Črna na Koroškem', 'Dravograd', 'Mežica', 'Prevalje', 'Radlje ob Dravi', 'Ravne na Koroškem', 'Slovenj Gradec'],
  },
  {
    naziv: 'Notranjska',
    kraji: ['Cerknica', 'Ilirska Bistrica', 'Logatec', 'Nova vas (Bloke)', 'Pivka', 'Postojna', 'Stari trg pri Ložu', 'Vrhnika'],
  },
  {
    naziv: 'Osrednja Slovenija',
    kraji: ['Brezovica pri Ljubljani', 'Ig', 'Ljubljana', 'Škofljica'],
  },
  {
    naziv: 'Prekmurje',
    kraji: ['Beltinci', 'Cankova', 'Lendava', 'Moravske Toplice', 'Murska Sobota', 'Turnišče'],
  },
  {
    naziv: 'Primorska',
    kraji: ['Ajdovščina', 'Ankaran', 'Cerkno', 'Divača', 'Idrija', 'Izola', 'Kanal', 'Kobarid', 'Komen', 'Koper', 'Most na Soči', 'Nova Gorica', 'Piran', 'Portorož', 'Sežana', 'Tolmin'],
  },
  {
    naziv: 'Štajerska',
    kraji: [
      'Bizeljsko', 'Braslovče', 'Brežice', 'Celje', 'Cirkulane', 'Destrnik', 'Gornja Radgona', 'Hoče', 'Hrastnik',
      'Kidričevo', 'Laško', 'Lenart', 'Ljutomer', 'Maribor', 'Mozirje', 'Ormož', 'Polzela', 'Ptuj', 'Radenci',
      'Rogaška Slatina', 'Ruše', 'Sevnica', 'Slovenska Bistrica', 'Slovenske Konjice', 'Šentjur', 'Šoštanj',
      'Trbovlje', 'Velenje', 'Žalec',
    ],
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
