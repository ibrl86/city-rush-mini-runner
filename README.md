# City Rush — Mini Runner

Un mic joc de tip endless-runner inspirat de genul „lane runner”. Schimbă pista pentru a evita obstacolele și colectează monede.

Fișiere:
- `index.html` — pagină principală (titlu și instrucțiuni)
- `style.css` — stiluri
- `script.js` — logica jocului (3 piste, salt, obstacole, monede)

Controale:
- `←` / `→` : schimbă pista stânga/dreapta
- `↑` sau `Space` : sari
 (pe ecran tactil: atinge partea de sus pentru salt, partea stângă/dreaptă pentru schimbare pistă)

Personaje:
- Alege între 3 personaje originale (Skater, Runner, Biker) din interfața de sub butoane.
- Selectarea schimbă culoarea și stilul jucătorului.

Cum rulezi:

1. Deschide folderul `minehantul` în Visual Studio Code.
2. Deschide `index.html` în browser (dublu-clic sau `Open with Live Server` dacă ai extensia).

Sau, dintr-un terminal (PowerShell) în directorul proiectului rulează:

```powershell
python -m http.server 8000;
# apoi deschide http://localhost:8000 în browser
```

Notă: Jocul este inspirat de jocuri de tip endless-runner, dar folosește un nume și elemente proprii. Poți modifica numele din `index.html` dacă dorești altă denumire.

Publicare (opțiuni)

- GitHub Pages (recomandat pentru proiecte statice):
  1. Creează un repository nou pe GitHub.
  2. În directorul proiectului local rulează:

```powershell
git init;
git add .;
git commit -m "Initial commit - City Rush";
git branch -M main;
git remote add origin https://github.com/<your-username>/<repo-name>.git;
git push -u origin main;
```
  3. Workflow-ul GitHub Actions `/.github/workflows/gh-pages.yml` va publica automat site-ul pe GitHub Pages (va crea branch `gh-pages`). Pagina va fi activată la `https://<your-username>.github.io/<repo-name>/` după prima rulare.

- Netlify (drag & drop sau conectare Git):
  - Poți face drag & drop folderul proiect în Netlify (site > Deploy > Deploy site) sau conecta repository-ul GitHub — Netlify detectează site-ul static.

- Vercel (conectare Git):
  - Conectează repository-ul la Vercel și deploy — rulează direct site-uri statice.

Limitări și nota mea:
- Eu nu pot încărca direct pe GitHub/Netlify/Vercel fără token/permisiuni. Pot însă pregăti tot ce-ți trebuie (workflow, instrucțiuni) — deja am adăugat workflow-ul GitHub Actions.
- Dacă vrei, îți pot genera și un fișier ZIP cu proiectul; spune și-l construiesc.

