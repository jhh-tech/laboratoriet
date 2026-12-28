# Laboratoriet

Skräckspel i förstapersonsperspektiv. Statisk webbplats utan byggsteg eller beroenden. Speltexter och kommentarer är på svenska.

## Kommandon

- Kör: `python -m http.server 8000`
- Testa: `python tests/test_game.py` (Playwright, kör alltid efter ändringar i spellogik)
- Bygg en fil: `node tools/build-single.mjs` ger `dist/laboratoriet.html`

## Kodens uppbyggnad

Vanliga skript, inte moduler. De delar globala namn och laddas i ordningen i `index.html`.

- `js/world.js`: karta (27x27), `LEVELS`, tillstånd, utplacering, `placeExit()`
- `js/game.js`: `start()`, `end()`, `update(dt)`, vägsökning (`nextStep`), väggkollision (`pushOut`), `sees()`
- `js/audio.js`: musik, ljud, lampflimmer, nyckelns klirr (`KEYR` = avstånd per nivå)
- `js/input.js`: tangentbord, mus, touch
- `js/gfx/`: WebGL2-motorn. `level.js` bygger labbet, `monsters.js` monstren, `render.js` ritar
- `js/main.js`: minikarta, loop, uppstart
- `sw.js`: offline. Nya filer måste läggas till både i `index.html` och i `FILES`

Kartans x/y blir x/z i 3D, y är uppåt. En ruta är 1 enhet. Koden är tätt skriven; formatera gärna en fil innan större ändringar i den.

## Regler för spelet

- Ska fungera på både dator och mobil.
- Fyra nivåer: Lätt, Medel, Svår, Mega svår. Högre nivå ger snabbare monster och mer mörker.
- Nyckeln och utgången byter plats varje runda. Utgången ska inte alltid ligga i ytterkanten, men gå att hitta: skyltar visar vägen.
- Nyckeln ska vara ganska lätt att hitta: gyllene sken, klirr och prick på minikartan på nära håll.
- Monster får aldrig gå, sticka ut eller nå genom väggar.
- Tre monster: jättestor köttätande växt, lång smal brun gubbe utan ansikte med blod i ansiktet (snabbast), blint långsamt jätteöga som reagerar på ljud. Alla i 3D.
- Mörkt och skuggigt med ficklampa. Lamporna flimrar till sporadiskt. Byt inte ljus snabbare än ungefär 3 gånger per sekund, och behåll varningen på startskärmen.
- Rum med återvändsgränder. Skräp på golvet får inte hindra spelaren.
- Spelaren ser sina händer: ficklampa i vänster, sövpistol eller fartdryck i höger.
- Läskig musik och läskiga ljud.

## Gamla versioner

`versions/` är ett arkiv. Ändra inte filerna där om inte användaren ber om det.

## Status

- Inte testat på en riktig telefon: prestanda, touchstyrning och installation som app.
- Ljudet är aldrig kontrollyssnat: volymen på musik, monster och nyckelns klirr kan behöva justeras.
- Svårighetsgraden kan behöva justeras, eftersom monstren numera hittar fram genom hela labbet. Farten styrs av LEVELS i js/world.js och speedMul per monster.
- GitHub Pages-flödet är inte testkört.
- Den publika Claude-länken uppdateras inte från repot.
