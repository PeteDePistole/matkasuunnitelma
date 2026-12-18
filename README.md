# Matkasuunnitelma

Esteettinen, skandinaavinen matkasuunnittelija selaimessa. Ei build-vaihetta, ei palvelinta – pelkkä HTML, CSS ja JavaScript.

## Ominaisuudet

**Etusivu** – perusta uusi matka, näe tulevat ja menneet matkat (lähtölaskenta, pakkausaste). Matkakortin yläosaan haetaan automaattisesti kohdekaupungin kuva Wikimedia Commonsista (Wikivoyagen matkailubanneri → Wikidatan kohdekuva → Wikipedian artikkelikuva); oman kuvan voi valita laitteelta tai antaa kuvan osoitteena matkan *Muokkaa*-lomakkeessa. Laitteelta valittu kuva pienennetään selaimessa (enintään 1400 px, JPEG) ja tallennetaan matkan tietoihin, joten se kulkee mukana myös varmuuskopioissa. Selaimen tallennustila on noin 5 Mt, joten kovin monta omaa kuvaa ei mahdu.

**Matkanäkymä** – kaikki yhdessä näkymässä:

- **Päiväohjelma** – aikajana rakentuu automaattisesti varauksista ja tekemisestä
- **Seuraavaksi** – nostaa esiin seuraavan tapahtuman
- **Lennot & laivat** (myös junat ja bussit)
- **Majoitus** – öiden määrä, check-in/-out-ajat
- **Tekeminen**
- **Liikkuminen** – kenttäjunat, taksit, vuokra-autot (mistä → mihin)
- **Ravintolat** – pöytävaraukset ja vinkit (henkilömäärä, osoite)
- **Muistilista** ja **Matkatavarat** – valmiit pohjalistat, ryhmittely, edistymispalkki
- **Budjetti & kulut** – hinnat lasketaan varauksista automaattisesti yhteen
- **Ohjeet**
- **Yhteystiedot & hätänumerot**

Kortteja voi siirtää raahaamalla otsikon oikean reunan kahvasta (hiiri tai kosketus) tai valitsemalla kahvan ja käyttämällä nuolinäppäimiä. Järjestys tallentuu selaimeen ja koskee kaikkia matkoja. Matkanäkymässä on kaksi välilehteä: **Ohjelma & budjetti** (päiväohjelma ja budjetti vierekkäin, kapealla puhelimella allekkain) ja **Varaukset & listat** (kaikki muut, siirrettävät kortit). Valittu välilehti muistetaan; tulosteessa ovat molemmat.

Lisäksi tulostus, matkan vienti/tuonti JSON-tiedostona ja koko datan varmuuskopio.

## Varausten automaattinen täyttö

- **Lennon haku numerolla** – lennon lomakkeessa *Hae lennon tiedot*: lennon numero + päivä → kentät, ajat, terminaali ja kone täyttyvät. Vaatii [AeroDataBox](https://rapidapi.com/aedbx-aedbx/api/aerodatabox)-avaimen (RapidAPI).
- **Liitä vahvistus** – matkan otsikossa. Liitä vahvistussähköpostin teksti, tarkista löydökset ja lisää valitut.
  - Ilman avaimia: tunnistaa lennot numerosta, päivästä, kellonajoista ja kenttäkoodeista; AeroDataBox-avaimella ajat täydennetään palvelusta.
  - Claude API -avaimella: tunnistaa myös laivat, junat, hotellit, ravintolat, kyydit ja liput (malli `claude-opus-5-5`, rakenteinen JSON-vastaus).

API-avaimet syötetään asetuksiin (rataskuvake) ja ne tallentuvat vain kyseiseen selaimeen – ei varmuuskopioihin. Koska sovelluksella ei ole palvelinta, avain on selaimen käytettävissä: käytä omaa avainta vain omalla laitteellasi. Jos sovellus jaetaan muille, avaimet kannattaa siirtää pieneen välipalvelimeen (esim. Cloudflare Worker).

## Matka-apuri (kokeilu)

Välilehtien vieressä oleva ✦-painike avaa apurin, joka vastaa kysymyksiin avoimesta matkasta ja antaa ehdotuksia. Se käyttää avointa kielimallia **gpt-oss-120b** (Apache-2.0) [Groq](https://groq.com)-palvelussa; jos malli poistuu palvelusta, apuri vaihtaa varamalliin (Llama 3.3 70B).

- Käyttöönotto kerran: ilmainen tili ja avain osoitteessa [console.groq.com/keys](https://console.groq.com/keys) (ei maksukorttia). Avain liitetään apuriin tai asetuksiin, ja se tallentuu vain kyseiseen selaimeen.
- Ilmaisella käytöllä on minuutti- ja päiväkohtaiset rajat; rajan täyttyessä apuri pyytää odottamaan hetken.
- Kysymyksen mukana palveluun lähtevät matkan ohjelma, majoitus, budjetti, listat ja ohjeet – ei varaustunnuksia eikä puhelinnumeroita. Keskustelut ovat vain muistissa, kunnes sivu suljetaan.
- Aiemmin kokeiltu laitteella toimiva malli (WebLLM) poistettiin: iPhonen Safari ei anna verkkosivulle tarpeeksi näytönohjaimen muistia.

## Tietojen tallennus

Tiedot tallentuvat selaimen `localStorage`en (avain `matkasuunnitelma.v1`). Ne eivät siirry laitteelta toiselle – käytä *Vie varmuuskopio* / *Tuo varmuuskopio* -toimintoja.

## Käynnistys paikallisesti

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Avaa http://127.0.0.1:5173/

## Julkaisu GitHub Pagesiin

Repo → Settings → Pages → *Deploy from a branch* → `main` / root.

**Päivitykset:** kun muutat CSS:ää tai JS:ää, nosta `index.html`:ssä versionumeroa (`style.css?v=N` ja `app.js?v=N`). Sovellus tarkistaa avattaessa ja näkyviin palattaessa (enintään kerran minuutissa) palvelimen `index.html`:n ohi välimuistin; jos siellä on uudempi `app.js?v=N`, uusi versio ladataan heti ja käyttäjä näkee ilmoituksen. Näin myös iPhonen kotivalikkoon lisätty sovellus päivittyy, vaikka GitHub Pages antaa selaimen pitää sivua välimuistissa 10 minuuttia. Kesken olevaa lomaketta tai raahausta ei keskeytetä.
