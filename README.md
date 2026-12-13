# NoQueue

**Seara întreagă la Beach, Please!, fără cozi.** NoQueue e un tab nou în aplicația festivalului Beach, Please!, gândit pentru NIBIRU, Costinești. Te ajută de la parcare până acasă. Organizatorul vede pe un singur ecran tot festivalul, live.

Prototip făcut la **Hackstage** (București, 12–13 decembrie 2026), categoria Live & Festivaluri, de echipa NoQueue: Răzvan-Ciprian Pălimariu, Maria Onofrei și Alin Daniel Pălimariu.

**Demo live:** https://noqueue.playmiyuki.com
Pe laptop se deschide pagina de prezentare, cu telefonul și panoul organizatorului unul lângă altul. Pe telefon se deschide aplicația.

## Ce face

- **Cozile, live:** vezi cât stai acum la fiecare bar și la fiecare loc cu mâncare, și cât vei sta când ajungi acolo.
- **Comanda din telefon:** alegi, vezi unde și când e gata, plătești cu brățara și primești notificare. Stai la concert, nu la coadă.
- **Parcarea:** locul ți se dă la barieră și vine pe bilet. Cele 16 camere ale parcării numără singure locurile libere. Le poți vedea pe toate pe un perete de camere, iar fiecare mașină care intră sau iese apare pe imagine.
- **Gașca fără semnal:** prietenii rămân pe hartă la ultima poziție cunoscută. Punctul comun e salvat pe fiecare telefon, iar mesajele pleacă singure când revine semnalul.
- **Obiecte pierdute, cu verificare:** anunțul spune doar ce e („Am găsit un telefon”). Poza și locul le vede doar cine răspunde corect la întrebări despre obiect.
- **Ce se cântă acum:** titlul piesei apare la 3 secunde după ce începe. Piesa următoare nu se arată niciodată.
- **Transport:** autobuzul, trenul și drumul spre casă.
- **SOS** și alerte de la organizator care ajung pe telefoane în aceeași secundă.
- **Pentru organizator:** NIBIRU în 3D, așezat 1:1 după harta oficială. Arată oamenii, cozile și zonele fără semnal, oră cu oră, plus panoul „Zone și semnal”. Personajul tău merge pe alei, pe drumul cel mai scurt, până la locul ales.
- Aplicația merge și în **engleză** și **offline**, ca aplicație web instalabilă (PWA).

## Cum îl pornești local

Aplicația e statică: HTML, CSS și JavaScript, fără server propriu. Ai nevoie doar de un server local, pentru că service worker-ul nu merge din `file://`:

```
npx serve .
# sau
python -m http.server 8000
```

Apoi deschizi http://localhost:3000 (sau :8000). Pe ecran îngust se deschide aplicația, pe ecran lat se deschide pagina de prezentare.

Ca să reconstruiești 3D-ul: `python tools/mapfeat.py harta.webp src/nq3d-map.json`, apoi `npm i three@0.187 esbuild` și `npx esbuild src/nq3d.js --bundle --minify --format=iife --outfile=nq3d.js`.

## Ce e în repository

| Fișier | Ce conține |
|---|---|
| `index.html` | toată aplicația și pagina de prezentare (HTML, CSS, JavaScript) |
| `nq3d.js` | NIBIRU 3D (three.js), construit și minificat din `src/nq3d.js` |
| `src/nq3d.js`, `src/nq3d-map.json` | codul 3D-ului și ce a găsit scriptul pe harta oficială: copacii, standurile, semnele, planetele, marea și aleile |
| `tools/mapfeat.py` | scriptul care citește harta oficială (OpenCV) și scrie `src/nq3d-map.json` |
| `sat.js` | vederea din satelit |
| `sw.js`, `manifest.webmanifest` | modul offline și instalarea ca aplicație |
| `fonts/`, `icons/` | fonturile și iconițele |
| `logos/` | loc pentru logourile oficiale ale barurilor (gol: mărcile se folosesc doar cu acord) |
| `*.webp`, `bp-logo.png` | hărțile și imaginile paginii |

## Ce am folosit (regulamentul Hackstage, art. 5.2)

**Unelte AI:** codul (aplicația, harta 3D, scripturile de build și testele) e scris cu ajutorul lui Claude (Anthropic). Echipa a ales funcțiile, a verificat și a testat. Clipul de prezentare e generat cu AI: imaginile cu Dreamina (Seedance), vocea cu ElevenLabs. La prompturi ne-a ajutat Gemini. Personajele din aplicație sunt desenate din cod.

**Conținut generat cu AI (art. 9.2):** clipul de prezentare, cu imagini și voce, plus textele scrise cu ajutorul AI. Clipul are eticheta „Generat cu AI”.

**Biblioteci:** three.js r187 (MIT), qrcode-generator (MIT), fonturile Anton, Geist și Anybody (SIL Open Font License). Doar la construire și la teste: esbuild (MIT), Playwright (Apache-2.0), iar pentru scriptul care citește harta OpenCV (Apache-2.0) și NumPy (BSD).

**Date și servicii:**
- harta oficială NIBIRU și programul Beach, Please! 2026, publicate de festival;
- vremea de la Open-Meteo (CC BY 4.0);
- imaginea din satelit de la Esri World Imagery;
- străzile și parcările din OpenStreetMap (© colaboratorii OpenStreetMap, ODbL);
- legătura dintre telefoane prin brokeri MQTT publici (HiveMQ, EMQX);
- găzduirea pe Cloudflare Pages.

**Simulat în demo:** cozile, mulțimea, plățile, soldul brățării, prietenii, obiectele pierdute, camerele din parcare și zonele de semnal. La festival, datele ar veni din plățile cu brățara, scanările de la intrări, telefoanele cu aplicația și antene. Singurul echipament nou ar fi camerele din parcare.

**Muzică și artiști (art. 9.1):** aplicația nu redă muzică și nu folosește imagini sau voci ale artiștilor. Butonul „Ascultă” deschide piesa în Spotify, Apple Music sau YouTube.
