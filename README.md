# APS Scaligera FabLab

Sorgenti del sito web di APS Scaligera FabLab, associazione no profit di Verona per la divulgazione STEM.

Il codice è organizzato come il sito di [CoderDojo Verona](https://github.com/NexxonTech/coderdojovr_website):
un sito statico generato con [Zola](https://www.getzola.org/) e pubblicato su GitHub Pages.

## Struttura

- `content/`: i testi del sito, in file Markdown (`.md`). È l'unica cartella da toccare per cambiare i contenuti.
- `templates/`: i modelli HTML (linguaggio [Tera](https://keats.github.io/tera/)) che impaginano i contenuti.
- `static/`: immagini, CSS e JavaScript.
- `config.toml`: impostazioni generali, voci del menu, dati del piè di pagina (contatti, social, link), testi dell'avviso cookie, piccole scritte del sito (`[extra.etichette]`) e pagina 404.

## Come modificare i contenuti

1. Aprire il file in `content/` (per la pagina principale: `content/_index.md`).
2. Cambiare solo il testo tra virgolette, lasciando com'è il nome a sinistra dell'uguale.
3. Salvare. Le parole tra `**due asterischi**` diventano grassetto.

Le immagini nuove vanno in `static/assets/images/` e si indicano con il percorso, per esempio
`assets/images/hero-makers.jpg`. Si possono caricare foto grandi: durante la costruzione del sito
Zola crea da solo copie più leggere (in `static/processed_images/`, cartella che non va salvata su Git).

## Provare il sito in locale

1. Installare [Zola](https://www.getzola.org/documentation/getting-started/installation/).
   Su Windows basta aprire PowerShell ed eseguire `winget install getzola.zola`.
2. Dalla cartella del progetto eseguire `zola serve`.
3. Aprire http://127.0.0.1:1111 nel browser. Ogni modifica salvata si vede subito.

Con [Nix](https://nixos.org/download.html) installato basta `nix build`: il sito finito va nella cartella `./result/`.

## Pubblicazione

A ogni push sul branch `main`, GitHub Actions (`.github/workflows/main.yml`) costruisce il sito e lo pubblica su GitHub Pages.
Se il sito viene ospitato su un indirizzo diverso, aggiornare `base_url` in `config.toml`.

## Licenze

I caratteri [Fraunces](https://github.com/undercasetype/Fraunces) e [Inter](https://github.com/rsms/inter)
sono ospitati direttamente sul sito (`static/assets/fonts/`) e sono distribuiti con licenza
SIL Open Font License 1.1: i testi delle licenze sono in `OFL-Fraunces.txt` e `OFL-Inter.txt`.
