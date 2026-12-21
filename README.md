# APS Scaligera FabLab — sito web

Sito ufficiale di **APS Scaligera FabLab**, associazione no profit di Verona che dal 2020 si occupa di divulgazione STEM: workshop, gruppi di lavoro, maker space e community.

**Sito online:** https://scaligerafablab.github.io/aps_scaligera_website/ (indirizzo provvisorio, in attesa del dominio www.scaligerafablab.it)

È un sito statico generato con [Zola](https://www.getzola.org/), un generatore di siti statici scritto in Rust, e pubblicato automaticamente su GitHub Pages, sullo stesso modello del sito di [CoderDojo Verona](https://github.com/NexxonTech/coderdojovr_website). Tutti i testi stanno in file di testo: per aggiornare il sito non serve saper programmare.

## Voglio solo modificare un testo

Non serve installare nulla: basta un account GitHub con accesso a questo repository.

1. Aprire la cartella **`content`** qui sopra.
2. Scegliere il file della pagina da cambiare:
   - `_index.md` → pagina principale (gruppi, workshop, sedi, quote)
   - `galleria.md` → Galleria
   - `privacy-policy.md` → Privacy Policy
3. Cliccare sull'icona della **matita** (in alto a destra, "Edit this file").
4. Cercare la frase con **Ctrl+F** e cambiare solo le parole **tra virgolette**. Non toccare quello che c'è a sinistra del segno `=`.
5. Cliccare **Commit changes…**, scrivere in breve cosa è stato cambiato (ad esempio `content: corretto l'orario del CoderDojo`) e confermare.

Dopo circa un minuto il sito online è aggiornato. Se si vede ancora la versione vecchia, aprire il sito in una finestra in incognito. Se qualcosa va storto, nella scheda **Actions** compare una croce rossa e il sito resta com'era: basta correggere il file e salvare di nuovo.

Contatti, social e menu non stanno in `content`, ma nel file `config.toml`: si modificano allo stesso modo.

Tutto quello che segue è per chi vuole fare modifiche più grandi o provare il sito sul proprio computer.

## Indice

- [Cosa modificare e dove](#cosa-modificare-e-dove)
- [Operazioni frequenti](#operazioni-frequenti)
- [Provare il sito sul proprio computer](#provare-il-sito-sul-proprio-computer)
- [Struttura del progetto](#struttura-del-progetto)
- [Pubblicazione](#pubblicazione)
- [Privacy e cookie](#privacy-e-cookie)
- [Regole per i commit](#regole-per-i-commit)
- [Segnalare un problema](#segnalare-un-problema)
- [Licenze](#licenze)

## Cosa modificare e dove

| Cosa cambiare | File |
| --- | --- |
| Testi della pagina principale: gruppi, workshop, sedi, calendario, quote, 5x1000 | `content/_index.md` |
| Foto e descrizioni della Galleria | `content/galleria.md` e `static/assets/images/galleria/` |
| Privacy Policy | `content/privacy-policy.md` |
| Menu, piè di pagina, contatti, social, avviso cookie, indirizzo del sito | `config.toml` |
| Documenti PDF (statuto, rendiconto, locandina 5x1000) | `static/assets/docs/` |
| Aspetto grafico | `templates/` e `static/assets/styles/site.css` |

I testi sono in [Markdown](https://www.markdownguide.org/) e le impostazioni in TOML. I modelli HTML usano il linguaggio [Tera](https://keats.github.io/tera/). La grafica è scritta a mano in CSS, senza modelli già pronti; in futuro potrà passare a Tailwind, una sezione alla volta.

Ogni campo dei file di contenuto ha un commento in italiano (le righe che iniziano con `#`) che spiega a cosa serve.

Regole generali:

1. Cambiare solo il testo tra virgolette, lasciando com'è il nome a sinistra dell'uguale.
2. Le parole tra `**due asterischi**` diventano grassetto; quelle tra `*un asterisco*` nei titoli vengono evidenziate.
3. Salvare e controllare il risultato in locale prima del commit.

## Operazioni frequenti

### Aggiungere un workshop all'archivio

In `content/_index.md`, sezione `[[extra.workshops]]`, aggiungere un blocco **in cima alla lista** (i più recenti per primi):

```toml
[[extra.workshops]]
data = "2027-01-14"
titolo = "Titolo del workshop"
categoria = "Elettronica"
```

La data va scritta come `anno-mese-giorno`. La categoria deve essere una di quelle elencate in `[[extra.categorie]]`, altrimenti il filtro non la trova. Il contatore "Oltre N workshop" si aggiorna da solo.

### Aggiungere una foto alla Galleria

1. Copiare la foto in `static/assets/images/galleria/`. Vanno bene anche foto grandi: Zola crea da solo le copie leggere.
2. In `content/galleria.md` aggiungere un blocco `[[extra.foto]]` con `file`, `grande` e una `descrizione` breve per chi non vede l'immagine.
3. Per le foto con minori serve l'autorizzazione dei genitori.

### Aggiornare un documento PDF

Sostituire il file in `static/assets/docs/` mantenendo lo stesso nome. Con un nome nuovo, aggiornare anche il percorso in `content/_index.md` (sezione `[[extra.sostieni.documenti]]`).

### Cambiare contatti o social

In `config.toml`, nelle liste dei contatti e dei profili social. Le voci con `principale = true` compaiono anche nel piè di pagina su telefono.

## Provare il sito sul proprio computer

Serve solo [Zola](https://www.getzola.org/documentation/getting-started/installation/).

**Windows (PowerShell)**

```powershell
winget install getzola.zola
git clone https://github.com/scaligerafablab/aps_scaligera_website.git
cd aps_scaligera_website
zola serve
```

**Linux o macOS con [Nix](https://nixos.org/download/)** (stessa versione di Zola usata da GitHub)

```sh
git clone https://github.com/scaligerafablab/aps_scaligera_website.git
cd aps_scaligera_website
nix develop
zola serve
```

Con [direnv](https://direnv.net/) installato, il file `.envrc` attiva da solo l'ambiente Nix quando si entra nella cartella, senza bisogno di `nix develop`.

Poi aprire http://127.0.0.1:1111. Ogni modifica salvata si vede subito.

| Comando | A cosa serve |
| --- | --- |
| `zola serve` | Anteprima locale con aggiornamento automatico |
| `zola serve --interface 0.0.0.0` | Anteprima anche dal telefono, sulla stessa rete Wi-Fi, all'indirizzo IP del computer con la porta 1111 |
| `zola check --skip-external-links` | Controlla link interni ed errori nei modelli |
| `zola build` | Crea il sito finale nella cartella `public/` |
| `nix build` | Crea il sito esattamente come GitHub Actions, nella cartella `result/`: è anche la copia da installare su un proprio server |

## Struttura del progetto

```
├── config.toml            impostazioni, menu, piè di pagina, testi dell'avviso cookie
├── content/               testi delle pagine (Markdown + TOML)
│   ├── _index.md          pagina principale
│   ├── galleria.md
│   └── privacy-policy.md
├── templates/             modelli HTML (linguaggio Tera)
│   ├── common/            menu, piè di pagina, avviso cookie
│   └── sezioni/           una sezione della pagina principale per file
├── static/assets/
│   ├── styles/            fogli di stile
│   ├── js/main.js         menu, filtri, galleria, cookie, calendario
│   ├── fonts/             caratteri Fraunces e Inter
│   ├── images/            immagini
│   └── docs/              documenti PDF
├── flake.nix, flake.lock  ambiente Nix con la versione di Zola
└── .github/workflows/     costruzione e pubblicazione automatiche
```

## Pubblicazione

A ogni push sul branch `main`, GitHub Actions (`.github/workflows/main.yml`) costruisce il sito con Nix e Zola e lo pubblica su GitHub Pages in circa un minuto. L'avanzamento si vede nella scheda **Actions** del repository.

Il browser può mostrare la versione precedente per circa 10 minuti: per controllare subito, aprire il sito in una finestra in incognito.

Per ospitare il sito su un altro indirizzo (un server proprio, un altro dominio) basta aggiornare `base_url` in `config.toml`: tutti i link interni si adattano da soli.

### Passare al dominio definitivo

1. In `config.toml` impostare `base_url = "https://www.scaligerafablab.it"`.
2. In GitHub, **Settings → Pages → Custom domain**: inserire `www.scaligerafablab.it` e attivare **Enforce HTTPS**.
3. Nel pannello del dominio creare un record DNS di tipo `CNAME`: `www` → `scaligerafablab.github.io`.
4. Nella Privacy Policy indicare il nome del fornitore di hosting.

## Privacy e cookie

- Il sito usa solo cookie tecnici e non raccoglie statistiche.
- Il calendario Google si carica solo dopo il consenso ("Accetta"); la scelta si cambia dal link **Preferenze cookie** in fondo alla pagina.
- I caratteri sono ospitati sul sito stesso, senza Google Fonts.
- Le mappe delle sedi usano OpenStreetMap.

Chi aggiunge un servizio esterno (video, moduli, statistiche) deve aggiornare anche la Privacy Policy e, se usa cookie, l'avviso cookie.

## Regole per i commit

Messaggi in italiano, nella forma `tipo: descrizione`, con una riga vuota e poi il motivo della modifica.

| Tipo | Quando |
| --- | --- |
| `feat` | nuova sezione o funzione |
| `fix` | correzione di un errore |
| `content` | testi, workshop, foto, documenti |
| `style` | aspetto grafico |
| `docs` | documentazione |
| `config` | impostazioni |
| `ci` | costruzione e pubblicazione |

Esempio:

```
content: aggiunto il workshop di gennaio

Nuovo evento "Titolo del workshop" del 14 gennaio 2027 nella categoria Elettronica.
```

## Segnalare un problema

Errori nei testi, link che non funzionano o proposte si segnalano nella scheda **Issues** del repository, con una breve descrizione e, se possibile, uno screenshot.

## Licenze

Copyright © 2026 APS Scaligera FabLab.

Il codice del sito (modelli, fogli di stile, script e configurazione) è software libero, distribuito con licenza [GNU GPL v3](https://www.gnu.org/licenses/gpl-3.0.html) o successiva: il testo completo è nel file `LICENSE`.

I caratteri [Fraunces](https://github.com/undercasetype/Fraunces) e [Inter](https://github.com/rsms/inter) sono distribuiti con licenza SIL Open Font License 1.1: i testi sono in `static/assets/fonts/OFL-Fraunces.txt` e `static/assets/fonts/OFL-Inter.txt`.

Testi, foto, logo e documenti sono di APS Scaligera FabLab: tutti i diritti riservati.

## Contatti

APS Scaligera FabLab · Verona · [info@scaligerafablab.it](mailto:info@scaligerafablab.it)
