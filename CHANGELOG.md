# Novosti

Seznam sprememb aplikacije Ritem. Najnovejše spremembe so na vrhu.

## 23. 12. 2026 – prave fotografije dogodkov

- Vseh 36 dogodkov ima namesto risanih plakatov **svojo pravo fotografijo**, večinoma izvajalcev na odru (Joker Out, Laibach, Magnifico, Siddharta, Modrijani, Čuki …).
- Fotografije so z Wikimedia Commons; pod sliko na strani dogodka so navedeni **avtor, licenca in povezava do izvirnika**.
- Vsaka fotografija ima svoj opis za bralnike zaslona (`alt`).
- Risani plakati zvrsti so odstranjeni.
- Naslov na domači strani ima v ozadju **fotografijo koncertnega občinstva** s festivala v Tolminu.

## 2. 12. 2026 – bolj umirjen videz

- Namesto temne teme z roza in oranžnimi poudarki ima stran zdaj **svetlo podlago** in **eno samo poudarjeno barvo** (modro).
- Odstranjeni so vsi barvni prelivi (ozadje, naslov na domači strani, stran 404, poziv za organizatorje).
- Plakati vseh zvrsti in favicon so prerisani v enotni, umirjeni barvni paleti.
- Logotip je enobarven, naslovi so v sistemski pisavi.

## 2. 12. 2026 – prost vstop na veselice

- Vse veselice imajo zdaj **prost vstop** (Mozirje, Šentjernej, Radenci, Hoče, Prevalje, Komen in Bloke).
- Plačljiva ostaneta le koncert Večer Avsenikovih melodij in Martinovanje na Bizeljskem, ki nista veselici.

## 2. 12. 2026 – 12 slovenskih regij

- Aplikacija zdaj uporablja **12 regij**: Gorenjska, Goriška, Jugovzhodna Slovenija, Koroška, Obalno-kraška, Osrednjeslovenska, Podravje, Pomurje, Posavje, Primorsko-notranjska, Savinjska in Zasavje.
- Vsi dodani kraji so ostali in so razporejeni v nove regije (skupaj 105 krajev).

## 2. 12. 2026 – stare slovenske pokrajine

- Namesto 12 statističnih regij aplikacija zdaj uporablja **9 starih pokrajin**: Bela krajina, Dolenjska, Gorenjska, Koroška, Notranjska, Osrednja Slovenija, Prekmurje, Primorska in Štajerska.
- Ljubljana z okolico je v **Osrednji Sloveniji**, ker leži na stiku Gorenjske, Notranjske in Dolenjske.
- Kraji so razporejeni po zgodovinskih mejah: npr. Radenci, Ljutomer in Gornja Radgona (Prlekija) ter Brežice in Bizeljsko spadajo na Štajersko, Krško in Kostanjevica na Krki pa na Dolenjsko.
- Novi kraji: Vinica, Ribnica, Trebnje, Žužemberk, Logatec, Ig, Škofljica in Brezovica pri Ljubljani (skupaj 101 kraj).
- Dogodek »Elektronska noč« je premaknjen z Izlak v Hrastnik.

## 2. 12. 2026 – narodno-zabavna glasba in veselice

- Nova glasbena zvrst **Narodno-zabavna** s svojim plakatom (harmonika).
- **10 veselic** z resničnimi ansambli: Modrijani, Ansambel Saša Avsenika, Ansambel Roka Žlindre, Ansambel Nemir, Veseli Svatje, Ansambel Slovenski zvoki, Alpski kvintet, Atomik Harmonik, Ansambel Petra Finka in Čuki.
- **Manjši kraji, kjer so veselice:** skupaj 98 krajev (prej 55), npr. Begunje na Gorenjskem, Mozirje, Šentjernej, Bizeljsko, Radenci, Prevalje, Komen in Bloke.
- **6 novih dogodkov drugih zvrsti** v manjših krajih: Žiri, Kostanjevica na Krki, Divača, Litija, Izlake in Cerkno.
- Skupaj zdaj **36 dogodkov** v 35 krajih.

## 2. 12. 2026 – regije in kraji

- Dodanih vseh **12 slovenskih statističnih regij** s 55 kraji (`src/data/regije.js`).
- Na seznamu dogodkov se **najprej izbere regija, nato kraj** v tej regiji. Pri vsaki regiji in kraju je prikazano število dogodkov.
- Tudi v obrazcu za dodajanje in urejanje dogodka se najprej izbere regija, nato kraj.
- **8 novih dogodkov** (skupaj 20), tako da ima vsaka regija vsaj enega: Murska Sobota, Slovenj Gradec, Trbovlje, Brežice, Postojna, Tolmin, Kranj in Velenje.
- Novi izvajalci: Big Foot Mama, Mi2, Omar Naber, Manca Špik, Orkester Slovenske filharmonije, Pankrti, Nika Zorjan, Hamo & Tribute 2 Love.
- Na domači strani nov razdelek **Brskaj po regijah**.
- Kartice in podrobnosti dogodka prikazujejo tudi regijo.

## 2. 12. 2026 – resnični izvajalci

- Izmišljene izvajalce v testnih podatkih so zamenjali resnični slovenski glasbeniki:
  - **Rock:** Siddharta, Joker Out, Dan D, Elvis Jackson, Zablujena generacija
  - **Pop:** Magnifico, Raiven, Nina Pušlar, Jan Plestenjak, Tabu
  - **Elektronska:** Laibach, Umek, Valentino Kanzyani
  - **Jazz:** Perpetuum Jazzile, Big Band RTV Slovenija, Jure Pukl
  - **Klasična:** Simfonični orkester RTV Slovenija, Akademski pevski zbor Tone Tomšič
  - **Etno:** Katalena, Terrafolk, Vlado Kreslin, Beltinška banda
- Dogodki sami (datumi, cene, prizorišča) ostajajo izmišljeni testni podatki.
- Posodobljeni opisi dogodkov, primeri v iskalnem polju in obrazcu ter besedilo v nogi.

## 2. 12. 2026 – prva različica uporabniškega vmesnika

- Projekt ustvarjen z Vite (predloga React), dodan React Router.
- Skupna postavitev z glavo, nogo in hamburger menijem za telefon.
- Strani: domača stran, seznam dogodkov z iskanjem in filtri, podrobnosti dogodka (`/dogodki/:id`), dodajanje in urejanje dogodka, prijava, registracija in stran 404.
- Ponovno uporabne komponente (Gumb, KarticaDogodka, VnosnoPolje, IzbirnoPolje, Obvestilo …).
- 12 testnih dogodkov s plakati za vsako glasbeno zvrst.
- Enoten slog s CSS spremenljivkami, odziven (mobile-first) in dostopen vmesnik.
