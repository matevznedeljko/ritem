// Preverjanje podatkov iz obrazcev. Vsaka funkcija vrne objekt napak,
// kjer je ključ id polja, vrednost pa besedilo napake.
// Prazen objekt pomeni, da so podatki veljavni.

const vzorecEposte = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function jeVeljavnaEposta(eposta) {
  return vzorecEposte.test(eposta.trim())
}

function jeVeljavenUrl(niz) {
  try {
    const url = new URL(niz)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function validirajDogodek(v) {
  const napake = {}

  if (v.naziv.trim().length < 3) napake.naziv = 'Naziv mora imeti vsaj 3 znake.'
  if (!v.vrsta) napake.vrsta = 'Izberi vrsto dogodka.'
  if (!v.zvrst) napake.zvrst = 'Izberi glasbeno zvrst.'
  if (!v.regija) napake.regija = 'Izberi regijo.'
  if (!v.kraj) napake.kraj = v.regija ? 'Izberi kraj v regiji.' : 'Najprej izberi regijo, nato kraj.'
  if (!v.prizorisce.trim()) napake.prizorisce = 'Vpiši prizorišče.'
  if (!v.datum) napake.datum = 'Izberi datum dogodka.'
  if (!v.ura) napake.ura = 'Vpiši uro začetka.'
  if (v.cena === '') {
    napake.cena = 'Vpiši ceno vstopnice (0 za brezplačen dogodek).'
  } else if (Number(v.cena) < 0) {
    napake.cena = 'Cena ne more biti negativna.'
  }
  if (v.slika.trim() && !jeVeljavenUrl(v.slika.trim())) {
    napake.slika = 'Vpiši veljaven spletni naslov slike (https://…).'
  }
  if (!v.izvajalci.trim()) napake.izvajalci = 'Vpiši vsaj enega izvajalca.'
  if (v.opis.trim().length < 20) napake.opis = 'Opis mora imeti vsaj 20 znakov.'

  return napake
}

export function validirajPrijavo(v) {
  const napake = {}

  if (!v.eposta.trim()) {
    napake.eposta = 'Vpiši e-poštni naslov.'
  } else if (!jeVeljavnaEposta(v.eposta)) {
    napake.eposta = 'E-poštni naslov ni pravilne oblike.'
  }
  if (!v.geslo) napake.geslo = 'Vpiši geslo.'

  return napake
}

export function validirajRegistracijo(v) {
  const napake = {}

  if (v.ime.trim().length < 2) napake.ime = 'Vpiši ime in priimek.'
  if (!v.eposta.trim()) {
    napake.eposta = 'Vpiši e-poštni naslov.'
  } else if (!jeVeljavnaEposta(v.eposta)) {
    napake.eposta = 'E-poštni naslov ni pravilne oblike.'
  }
  if (v.geslo.length < 8) napake.geslo = 'Geslo mora imeti vsaj 8 znakov.'
  if (v.ponovitevGesla !== v.geslo || !v.ponovitevGesla) napake.ponovitevGesla = 'Gesli se ne ujemata.'
  if (!v.pogoji) napake.pogoji = 'Za registracijo se moraš strinjati s pogoji uporabe.'

  return napake
}

// Premakne fokus na prvo polje z napako, da ga uporabnik tipkovnice takoj najde.
export function fokusirajPrvoNapako(napake) {
  const prviId = Object.keys(napake)[0]
  if (prviId) document.getElementById(prviId)?.focus()
}
