# מסר מהלב · מסרמהלב.com

Sito dei messaggi quotidiani di fede e avvicinamento alla Torà. Tutto in ebraico, pubblicato gratis con GitHub Pages sul dominio **מסרמהלב.com** (in forma tecnica: `xn--5dbfygar3c.com`).

## Come aggiungere il messaggio del giorno

1. Apri il file **`messages.js`** su GitHub e clicca la matita (Edit).
2. Copia un blocco come questo e incollalo subito sotto `window.MESSAGES = [`:

   ```js
   {
     date: "2026-12-20",
     title: "titolo breve",
     text: `testo del messaggio

   un altro paragrafo`
   },
   ```
3. Clicca **Commit changes**. Dopo 1-2 minuti il messaggio è online.

Il sito ordina i messaggi per data da solo, mostra la data ebraica e gregoriana, e ogni messaggio ha i pulsanti per condividerlo su WhatsApp e copiarne il link.

## Impostazioni (in cima a `messages.js`)

- `whatsappGroup`: il link di invito al gruppo WhatsApp. Se è vuoto il pulsante non appare.

## File

- `index.html` – home: ultimo messaggio, messaggi recenti, "chi siamo", invito al gruppo
- `messages.html` – archivio completo con ricerca
- `style.css`, `app.js` – grafica (rosa e verde del logo) e funzionamento
- `logo.webp`, `favicon.ico`, `heart-small.webp` – logo e favicon (solo il cuore)
- `CNAME` – il dominio per GitHub Pages
- `.github/workflows/deploy-pages.yml` – pubblicazione automatica a ogni modifica
