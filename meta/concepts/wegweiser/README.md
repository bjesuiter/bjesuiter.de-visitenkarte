# Konzept: Wegweiser

Status: vorgemerkt am 23.12.2026, nicht umgesetzt. Benjamin hat den Entwurf als
Konzept für bjesuiter.de aufgehoben. Die Live-Seite bleibt davon unberührt.

[Klickbarer Entwurf](wegweiser.html) (lokal im Browser öffnen) ·
[Desktop](desktop.jpg) · [Mobil](mobil.jpg)

## Idee

Der Einstieg zeigt links das Porträt und rechts Name, Tagline
„Agentic Engineering, done right!“, eine kurze Vorstellung und die Frage
„Wer bist du?“ mit fünf Sprungzielen. Danach folgt pro Facette ein Kapitel, je
zur Hälfte Bild und Inhalt, abwechselnd links und rechts. Farbige Streifen
trennen die Kapitel. Auf dem Handy stehen beide Hälften untereinander.

| Kapitel         | Farbe     | Bildhälfte                              | Inhalt                     |
| --------------- | --------- | --------------------------------------- | -------------------------- |
| Dev             | `#a3e6dc` | Funktionsskizze des macOS File Summoner | Gepinnte Repos und Profile |
| CodeMonument    | `#e4bcf6` | Amethyst aus dem Banner                 | Profile und Blogartikel    |
| Freelance       | `#e9d39a` | Gekippte Vorschau der Consulting-Seite  | Claim und Beratungslink    |
| XING & LinkedIn | `#c7d7fa` | Schriftzüge als Kontur                  | Profile und Antworttempo   |
| Privat          | `#ffc8ad` | Handy mit Platzhalter                   | Drei Instagram-Profile     |

Lebenslauf und Support bilden zusammen den Abschluss. Der Grundton ist Grafit
(`#1b1d1d`). Die Bildhälften bewegen sich beim Scrollen leicht, das Handy kippt.
Bei `prefers-reduced-motion` entfällt die Bewegung.

## Offen bei einer Umsetzung

- Privates Handyfoto anstelle des Platzhalters einsetzen.
- Englische Fassung ergänzen. Der Entwurf ist nur auf Deutsch.
- Als Astro-Komponenten mit den gemeinsamen Profildaten umsetzen. Repos und
  Blogartikel sind im Entwurf feste Momentaufnahmen.
- Verhältnis zum Smaragd-Design in [design.md](../../design.md) klären.
