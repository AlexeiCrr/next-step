# NEXT STEP: export HTML standalone

`index.html` este landing page-ul NEXT STEP într-un **singur fișier autonom** (~480 KB):
CSS și JavaScript sunt incluse inline, iar toate imaginile (logo, fotografia din Hero, portretul
din „Despre mine" și fotografiile BEFORE/AFTER din „Rezultate") sunt încorporate ca `data:` URI.
Nu are nevoie de server sau de conexiune (fonturile Google se încarcă online, cu fallback la
fonturile sistemului dacă ești offline).

## Cum îl folosești
- **Deschidere locală:** dublu-click pe `index.html` (se deschide în browser).
- **Publicare:** urcă `index.html` și `og-image.png` pe orice hosting static (cPanel, Netlify,
  GitHub Pages, Cloudflare Pages, un simplu server web). Pagina funcționează și fără `og-image.png`,
  dar atunci linkul distribuit nu are imagine de previzualizare. După publicare fă hard refresh (Ctrl+F5).
- **Site live:** https://nextstep.md/ (GitHub Pages, repo `AlexeiCrr/next-step`; DNS la Cloudflare,
  domeniul înregistrat la nic.md). Fișierul `CNAME` leagă domeniul de GitHub Pages: nu-l șterge.
  Actualizare: build, apoi `git add -A`, `git commit`, `git push` din folderul `export`.

## Ce funcționează
- Navbar sticky (alb, logo negru) cu derulare pe ancore și stare activă la scroll
- Meniu mobil (drawer) cu buton hamburger
- **Trei limbi: Română / English / Русский**: comutator RO · EN · RU în navbar (pe ecrane sub
  480 px, în meniul mobil). Alegerea se memorează în browser; la prima vizită se ia limba
  browserului (ru/en), altfel română. Link direct pe o limbă: `index.html?lang=en` sau `?lang=ru`.
- Secțiuni: Hero, Despre mine, Servicii + Antrenamente individuale, De ce NEXT STEP, Proces,
  Rezultate (2 × 2, cu fotografii BEFORE/AFTER), FAQ (acordeon), Contacte
- Cardurile Running / Hybrid / Strength au fiecare un selector de durată (4 săptămâni / 6 luni /
  12 luni) care actualizează prețul și economia doar în cardul respectiv; funcționează și din
  tastatură (Tab, săgeți, Home/End, Enter/Space)
- Contacte: 6 carduri: Telefon (`tel:`), Email (deschide **Gmail Compose** într-o filă nouă,
  nu `mailto:`), Instagram, Facebook, Telegram, TikTok. Nu există formular.

## Editare (recomandat: sursa + build)
Fișierele sursă sunt în `src/`:
- `src/index.src.html`: pagina, cu imaginile ca token-uri `{{img:nume-fisier}}`
- `src/images/`: imaginile optimizate (WebP/PNG)

După orice modificare, regenerează `index.html` din rădăcina proiectului:

```
node export/build.mjs
```

Unde găsești ce:
- **Traduceri:** româna este limba sursă. Textele statice se editează direct în HTML (elementele
  cu `data-i18n`), iar cele din carduri în obiectele de mai jos. Traducerile EN/RU sunt în obiectul
  `STR` (texte statice, aceleași chei ca `data-i18n`) și `DATA` (aceeași ordine/structură ca
  `programs`, `results`, `faqs` etc.). Când schimbi un text în română, actualizează-l și în `STR`/`DATA`.
- Textele, programele (inclusiv prețurile din `plans`), ședințele individuale, rezultatele și
  FAQ sunt în obiectele JavaScript de la finalul fișierului: `programs`, `premium`, `trust`,
  `steps`, `results`, `faqs`.
- Datele de contact sunt direct în HTML, în secțiunea Contacte și în footer (caută `tel:`,
  `mail.google.com`, `instagram.com`, `facebook.com`, `t.me`, `tiktok.com`).
- Pentru o imagine nouă: pune fișierul în `src/images/`, folosește `{{img:nume.webp}}` în sursă și
  rulează build-ul.

## Imaginea de previzualizare (link share)
`og-image.png` (1200 × 630) apare când linkul e trimis pe Facebook, Instagram, Telegram,
Viber, WhatsApp etc. Linkurile din `<head>` (`og:image`, `og:url`) sunt adrese absolute către
site-ul live: **dacă site-ul trece pe un domeniu propriu, actualizează-le.** Previzualizarea e
mereu în română, pentru că rețelele sociale nu rulează JavaScript-ul de limbă.

Sursa imaginii este `src/og/og-image.html`. Pentru a o regenera după o modificare, rulează în PowerShell, din folderul `export`
(Chrome cere căi absolute, de aceea `$PWD`):

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=8000 "--screenshot=$PWD\og-image.png" "$PWD\src\og\og-image.html"
```

Facebook și Telegram țin previzualizarea în cache: după o schimbare, folosește
https://developers.facebook.com/tools/debug/ (Scrape Again) și @WebpageBot în Telegram.

Nu edita direct `index.html`, pentru că e generat și va fi suprascris la următorul build.
