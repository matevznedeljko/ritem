# Novosti

Seznam sprememb aplikacije Ritem. Najnovejše spremembe so na vrhu.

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
