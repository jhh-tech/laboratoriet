# Laboratoriet

Ett skräckspel i 3D för dator och mobil. Hitta nyckeln i ett övergivet laboratorium och ta dig till utgången innan något av de tre monstren tar dig.

Ren HTML, CSS och JavaScript med en egen WebGL2-motor. Inga beroenden och inget byggsteg.

## Kör lokalt

```
python -m http.server 8000
```

Öppna http://localhost:8000.

## Styrning

| | Dator | Mobil |
|---|---|---|
| Gå | WASD eller piltangenter | ▲ ▼ ⇐ ⇒ |
| Vrid | Q/E, dra med musen, dubbelklick för muslås | ◀ ▶ eller svep |
| Söv | Mellanslag | Söv |

## Testa

```
pip install playwright && playwright install chromium
python tests/test_game.py
```

## Publicera

- **GitHub Pages:** workflowen i `.github/workflows/pages.yml` publicerar spelet vid varje push till `main` (eller för hand under Actions > *Publicera spelet*). Kräver Settings > Pages > Source: *GitHub Actions*. Sidan går att installera som app (PWA).
- **En enda fil:** `node tools/build-single.mjs` skapar `dist/laboratoriet.html`.

## Gamla versioner

Varje version är en enda fil. Öppna den direkt i webbläsaren.

- `versions/1-2d-monster/index.html`: tecknade 2D-monster, ljud och musik, enklare bana. Återskapad i efterhand: ljudet kom egentligen samtidigt som 3D-monstren.
- `versions/2-3d-monster/index.html`: kantiga 3D-monster, slumpad utgång, blinkande lampor och återvändsgränder. Sista versionen före den nya grafikmotorn.

De är sparade som de var, med kända fel: monstren kan gå genom väggar och utgången är svår att hitta.
