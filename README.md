# Ritem – festivali in koncerti po Sloveniji

**Ritem** je spletna aplikacija, ki na enem mestu zbira glasbene festivale in koncerte po Sloveniji. Obiskovalci lahko brskajo po dogodkih, jih iščejo po nazivu ali izvajalcu ter filtrirajo po glasbeni zvrsti in kraju. Organizatorji lahko po registraciji dodajajo in urejajo svoje dogodke.

Projekt je nastal pri predmetu Spletne aplikacije (Vaja 7 – frontend spletne aplikacije). Trenutno je izdelan samo uporabniški vmesnik; podatki so testni in se še ne shranjujejo v bazo. Izvajalci v testnih podatkih so resnični slovenski glasbeniki in ansambli (npr. Siddharta, Joker Out, Laibach, Perpetuum Jazzile, Vlado Kreslin, Modrijani, Ansambel Saša Avsenika), dogodki sami (datumi, cene, prizorišča) pa so izmišljeni. Aplikacija zajema 7 glasbenih zvrsti, od rocka do narodno-zabavne glasbe, ter dogodke v mestih in manjših krajih vseh 12 slovenskih regij (Gorenjska, Podravje, Pomurje, Zasavje …).

Kaj je novega v posamezni različici, je zapisano v [CHANGELOG.md](CHANGELOG.md).

## Ciljni uporabniki

- **Obiskovalci koncertov in festivalov**, ki iščejo glasbene dogodke v svoji okolici ali po vsej Sloveniji.
- **Organizatorji dogodkov** (klubi, kulturni domovi, društva, glasbene skupine), ki želijo svoje dogodke predstaviti širši javnosti.

## Načrtovane funkcionalnosti

- [x] Pregled vseh dogodkov v mreži kartic, razvrščenih po datumu
- [x] Iskanje po nazivu dogodka in izvajalcih
- [x] Filtriranje najprej po regiji, nato po kraju v tej regiji, ter po glasbeni zvrsti (filtri se shranijo v URL)
- [x] Pregled dogodkov po 12 slovenskih regijah
- [x] Stran s podrobnostmi dogodka (datum, ura, prizorišče, cena, izvajalci, podobni dogodki)
- [x] Obrazec za dodajanje in urejanje dogodka s preverjanjem podatkov
- [x] Obrazca za prijavo in registracijo
- [ ] Shranjevanje dogodkov v bazo podatkov (backend)
- [ ] Prava prijava in registracija uporabnikov
- [ ] Brisanje dogodkov in nalaganje lastnih fotografij
- [ ] Seznam priljubljenih dogodkov za prijavljene uporabnike

## Strani

| Pot                  | Stran                | Opis                                                 |
| -------------------- | -------------------- | ---------------------------------------------------- |
| `/`                  | Domača stran         | Uvod, prihajajoči dogodki, regije, zvrsti, poziv organizatorjem |
| `/dogodki`           | Seznam dogodkov      | Mreža kartic z iskanjem ter filtri regija → kraj in zvrst |
| `/dogodki/:id`       | Podrobnosti dogodka  | Dinamična pot – prikaže dogodek glede na `id`        |
| `/dogodki/:id/uredi` | Urejanje dogodka     | Obrazec, izpolnjen s podatki izbranega dogodka       |
| `/dodaj-dogodek`     | Dodajanje dogodka    | Prazen obrazec za nov dogodek                        |
| `/prijava`           | Prijava              | Obrazec za prijavo                                   |
| `/registracija`      | Registracija         | Obrazec za registracijo                              |
| `*`                  | 404                  | Stran za neobstoječe naslove                         |

## Tehnologije

- [React](https://react.dev/) (Vite, predloga React)
- [React Router](https://reactrouter.com/) – usmerjanje med stranmi
- CSS s spremenljivkami (brez dodatnih knjižnic), pristop mobile-first
- [Oxlint](https://oxc.rs/) – preverjanje kode (`npm run lint`)

## Fotografije

Fotografije dogodkov so z [Wikimedia Commons](https://commons.wikimedia.org/) in so obrezane na enotno velikost. Avtor, licenca in povezava do izvirnika so zapisani v `src/data/dogodki.js` (polje `slikaVir`) in prikazani pod sliko na strani s podrobnostmi dogodka. Kjer proste fotografije izvajalca ni bilo, je uporabljena tematska fotografija (npr. harmonikar, vinogradi, občinstvo).

## Struktura projekta

```
src/
├── assets/       fotografije dogodkov (dogodki/)
├── components/   ponovno uporabne komponente (Gumb, KarticaDogodka, VnosnoPolje …)
├── data/         testni podatki (dogodki.js) in regije s kraji (regije.js)
├── layouts/      skupna postavitev (Layout z glavo, nogo in Outlet)
├── pages/        strani aplikacije
├── utils/        pomožne funkcije (oblikovanje datumov, preverjanje obrazcev)
├── App.jsx       definicija poti
├── main.jsx      vstopna točka (BrowserRouter)
└── index.css     globalni slog in CSS spremenljivke
```

## Namestitev in zagon

Potrebuješ [Node.js](https://nodejs.org/) (različica 20 ali novejša) in npm.

```bash
git clone https://github.com/matevznedeljko/ritem.git
cd ritem
npm install
npm run dev
```

Aplikacija se nato odpre na naslovu, ki ga izpiše Vite (običajno http://localhost:5173).

Ostali ukazi:

```bash
npm run lint      # preverjanje kode
npm run build     # izdelava produkcijske različice v mapo dist
npm run preview   # predogled produkcijske različice
```
