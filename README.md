# מסר מהלב · מסרמהלב.com

Sito dei messaggi quotidiani di fede e avvicinamento alla Torà. Tutto in ebraico, pubblicato gratis con GitHub Pages sul dominio **מסרמהלב.com** (in forma tecnica: `xn--5dbfygar3c.com`).

## Come pubblicare il messaggio del giorno

**Dal telefono (consigliato):** apri **https://xn--5dbfygar3c.com/admin/**, incolla il testo e premi **פרסום באתר**. Il messaggio va online in circa 2 minuti, e subito dopo il pulsante **שליחה לקבוצה בוואטסאפ** apre WhatsApp con testo e link già pronti. Dalla stessa pagina si possono modificare o eliminare i messaggi recenti.

La prima volta la pagina chiede un **codice di accesso** (token GitHub), che resta salvato solo su quel telefono. Per crearlo:
1. https://github.com/settings/personal-access-tokens/new
2. Nome: `mesermehalev-admin`, Expiration: la più lunga disponibile
3. Repository access → **Only select repositories** → `mesermehalev-site`
4. Permissions → Repository permissions → **Contents: Read and write**
5. Generate token, copia il codice (`github_pat_...`) e incollalo nella pagina /admin/

Se il codice scade o il telefono viene perso: revocalo su https://github.com/settings/personal-access-tokens e creane uno nuovo.

**A mano:** i messaggi sono nel file `messages.json` (lista di `{id, date, title, text}`).

Nel testo funziona la formattazione di WhatsApp: `*grassetto*`, `_corsivo_`, `~barrato~`.

## Impostazioni (`config.js`)

- `whatsappGroup`: il link di invito al gruppo WhatsApp. Se è vuoto il pulsante non appare.

## File

- `admin/` – pagina privata per pubblicare i messaggi
- `messages.json` – tutti i messaggi
- `index.html` – home: ultimo messaggio, messaggi recenti, "chi siamo", invito al gruppo
- `messages.html` – archivio completo con ricerca
- `style.css`, `app.js` – grafica (rosa e verde del logo) e funzionamento
- `logo.webp`, `favicon.ico`, `heart-small.webp` – logo e favicon (solo il cuore)
- `CNAME` – il dominio per GitHub Pages
- `.github/workflows/deploy-pages.yml` – pubblicazione automatica a ogni modifica
