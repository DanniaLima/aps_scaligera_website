+++
title = "Home"
description = "Una dimensione con uno spazio ed un tempo per trovarsi, incontrarsi, condividere e sperimentare. Divulgazione STEM a Verona e provincia."

# =====================================================================
# TESTI DELLA PAGINA PRINCIPALE
#
# Regole semplici:
# - cambiare solo il testo tra virgolette, mai il nome a sinistra dell'uguale;
# - **parola** = grassetto;
# - *parola* nei titoli = la parte colorata in corsivo;
# - le sezioni [[...]] (con due parentesi) sono elenchi: per aggiungere un
#   elemento si copia un blocco intero e si cambiano i testi.
# =====================================================================


# ---------------------------------------------------------------------
# 1. SEZIONE INIZIALE (in alto, sfondo blu)
# ---------------------------------------------------------------------
[extra.hero]
badge = "Associazione no profit · Verona, Italia"
titolo = "Dove nascono"
titolo_evidenza = "le idee"
testo = "Una dimensione con uno spazio ed un tempo per **trovarsi, incontrarsi, condividere e sperimentare**. Divulgazione STEM a Verona e provincia."
immagine = "assets/images/hero-makers.jpg"
immagine_alt = "Giovani makers"
bottone_primario = { testo = "Scopri i gruppi →", url = "/#gruppi" }
bottone_secondario = { testo = "Calendario attività", url = "/#calendario" }
made_in = "Verona"
# Il numero di gruppi e di workshop si calcola da solo dagli elenchi più sotto.


# ---------------------------------------------------------------------
# 2. COSA FACCIAMO
# ---------------------------------------------------------------------
[extra.cosa_facciamo]
etichetta = "Cosa facciamo"
titolo = "Un'*associazione no profit* che porta la cultura STEM a Verona."
testo = "Uno spazio dove idee, persone e tecnologia si incontrano per creare qualcosa di unico. Aperto a tutti: bambini, ragazzi, adulti, appassionati e professionisti."
invito = "Vuoi partecipare o saperne di più?"
invito_link = { testo = "Scopri come iscriverti →", url = "/#iscrizione" }

# I tre riquadri. colore: "giallo", "verde" o "rosso".
# icona: "lampadina", "persone" o "razzo".
[[extra.cosa_facciamo.pilastri]]
titolo = "Ispirare"
testo = "Diffondiamo la cultura STEM attraverso eventi, workshop e attività aperte alla città di Verona e provincia."
colore = "giallo"
icona = "lampadina"

[[extra.cosa_facciamo.pilastri]]
titolo = "Connettere"
testo = "Creiamo una community dove maker, studenti e curiosi si incontrano, collaborano e crescono insieme."
colore = "verde"
icona = "persone"

[[extra.cosa_facciamo.pilastri]]
titolo = "Sperimentare"
testo = "Stampa 3D, elettronica, software, riparazione: trasformiamo le idee in progetti reali con tecnologie all'avanguardia."
colore = "rosso"
icona = "razzo"


# ---------------------------------------------------------------------
# 3. GRUPPI DI LAVORO
# ---------------------------------------------------------------------
[extra.sezione_gruppi]
etichetta = "Gruppi di lavoro"
titolo = "Cinque mondi, *una sola community*."
testo = "Trova il gruppo che fa per te o partecipa a tutti. Le porte sono sempre aperte."
invito = "Vuoi unirti a uno dei nostri gruppi?"
bottone = { testo = "Iscriviti all'associazione →", url = "/#iscrizione" }

# Un blocco per gruppo. L'ordine qui è l'ordine sul sito (anche nel
# piè di pagina e nella sezione iniziale).
#   nome / nome_breve  = nome completo e nome corto
#   logo               = file dentro static/assets/images/logos/
#   colore_logo        = sfondo dietro al logo
#   colore_punto       = pallino colorato nella sezione iniziale
#   etichetta_sfondo / etichetta_testo / etichetta_punto = colori dell'etichetta sul logo
#   sito / instagram   = link (lasciare "" se non c'è)
[[extra.gruppi]]
nome = "Gruppo Nerd"
nome_breve = "Gruppo Nerd"
logo = "assets/images/logos/logo-gruppo-nerd.jpg"
colore_logo = "#1a3a3f"
colore_punto = "#4ec9b0"
etichetta_sfondo = "#FFC107"
etichetta_testo = "#0F172A"
etichetta_punto = "#FFC107"
frase = "Crea. Sperimenta. Condividi."
testo = "Appassionati di scienza e tecnologia che si ritrovano per sperimentare e collaborare. Elettronica, stampa 3D, software, IoT, meccanica…"
sito = "https://linktr.ee/scaligerafablab"
instagram = "https://www.instagram.com/aps_scaligera_fablab"

[[extra.gruppi]]
nome = "Game Dev Arena"
nome_breve = "Game Dev Arena"
logo = "assets/images/logos/logo-game-dev-arena.png"
colore_logo = "#ffffff"
colore_punto = "#ffffff"
etichetta_sfondo = "#0F172A"
etichetta_testo = "#ffffff"
etichetta_punto = "#10B981"
frase = "Crea il tuo videogioco."
testo = "Una community per sviluppatori e appassionati di videogiochi. Connessioni, condivisione e crescita per l'ecosistema del game development veronese."
sito = "https://gamedevarena.it"
instagram = "https://www.instagram.com/gda.gamedevarena/"

[[extra.gruppi]]
nome = "CoderDojo Verona"
nome_breve = "CoderDojo"
logo = "assets/images/logos/logo-coderdojo.png"
colore_logo = "#e85d2c"
colore_punto = "#10B981"
etichetta_sfondo = "#ffffff"
etichetta_testo = "#c2410c"
etichetta_punto = "#EF4444"
frase = "Imparare divertendosi."
testo = "Uno spazio dedicato a bambini e ragazzi. Imparano a programmare divertendosi, sviluppando giochi, app e siti web con il supporto di mentor volontari."
sito = "https://www.coderdojovr.it"
instagram = "https://www.instagram.com/coderdojo_vr/"

[[extra.gruppi]]
nome = "Verona Maker Space"
nome_breve = "Maker Space"
logo = "assets/images/logos/logo-maker-space.png"
colore_logo = "#a64530"
colore_punto = "#EF4444"
etichetta_sfondo = "#ffffff"
etichetta_testo = "#a64530"
etichetta_punto = "#FFC107"
frase = "Connect. Create. Share."
testo = "Lo spazio fisico dove le idee prendono forma: macchinari, attrezzi e competenze condivise per realizzare i tuoi progetti maker dal prototipo al prodotto finito."
sito = "https://linktr.ee/scaligerafablab"
instagram = "https://www.instagram.com/aps_scaligera_fablab"

[[extra.gruppi]]
nome = "Fab Repair Café"
nome_breve = "Repair Café"
logo = "assets/images/logos/logo-repair-cafe.png"
colore_logo = "#3d3d3d"
colore_punto = "#FFC107"
etichetta_sfondo = "#FFC107"
etichetta_testo = "#0F172A"
etichetta_punto = "#10B981"
frase = "Ripara. Reinventa. Dai nuova vita."
testo = "Dona una seconda possibilità agli oggetti rotti. Volontari ti aiutano a riparare elettronica, piccoli elettrodomestici e altro: meno rifiuti, più conoscenza condivisa."
sito = ""
instagram = "https://www.instagram.com/fab.repair.cafe"


# ---------------------------------------------------------------------
# 4. CALENDARIO
# ---------------------------------------------------------------------
[extra.calendario]
etichetta = "Calendario attività"
titolo = "I prossimi *appuntamenti*."
testo = "Resta aggiornato su tutti i nostri workshop, incontri e serate a tema."
bottone = { testo = "Iscriviti su Eventbrite", url = "https://www.eventbrite.com/o/aps-scaligera-fablab-120792598496" }
# Indirizzo del calendario Google incorporato (da Google Calendar > Impostazioni > Integra calendario).
google_calendar = "https://calendar.google.com/calendar/embed?src=apsveronafablab%40gmail.com&ctz=Europe%2FRome&mode=MONTH&showTitle=0&showPrint=0&showCalendars=0&showTz=0&wkst=2&bgcolor=%23ffffff&hl=it"
nota = "Il calendario mostra automaticamente il mese corrente. Per partecipare a un evento, scrivici a [info@scaligerafablab.it](mailto:info@scaligerafablab.it)."


# ---------------------------------------------------------------------
# 5. ARCHIVIO WORKSHOP
# ---------------------------------------------------------------------
[extra.archivio]
etichetta = "Archivio attività"
titolo = "Tutti i *talk & workshop* realizzati."
# {numero} viene sostituito dal numero di workshop dell'elenco qui sotto
testo = "Oltre **{numero} appuntamenti** tra coding, elettronica, making e cultura digitale."
bottone = { testo = "Prossimi eventi su Eventbrite", url = "https://www.eventbrite.com/o/aps-scaligera-fablab-120792598496" }

# Le categorie e il loro colore: "verde", "blu", "giallo" o "rosso".
# I bottoni del filtro compaiono in quest'ordine.
[[extra.categorie]]
nome = "Arduino"
colore = "verde"

[[extra.categorie]]
nome = "CoderDojo"
colore = "verde"

[[extra.categorie]]
nome = "Coding"
colore = "blu"

[[extra.categorie]]
nome = "Community"
colore = "rosso"

[[extra.categorie]]
nome = "Database"
colore = "giallo"

[[extra.categorie]]
nome = "Elettronica"
colore = "rosso"

[[extra.categorie]]
nome = "Esplorazione"
colore = "verde"

[[extra.categorie]]
nome = "Gruppo Nerd"
colore = "blu"

[[extra.categorie]]
nome = "Maker"
colore = "giallo"

# I workshop, dal più recente al più vecchio.
#   data      = anno-mese-giorno (es. 2026-05-21)
#   categoria = uno dei nomi delle categorie qui sopra
#   nota      = facoltativa (es. "5 incontri")
[[extra.workshops]]
data = "2026-12-17"
titolo = "Intelligenza Artificiale"
categoria = "Gruppo Nerd"

[[extra.workshops]]
data = "2026-12-03"
titolo = "Saldiamo il Natale — Parte 2"
categoria = "Elettronica"

[[extra.workshops]]
data = "2026-11-26"
titolo = "Saldiamo il Natale — Parte 1"
categoria = "Elettronica"

[[extra.workshops]]
data = "2026-11-19"
titolo = "Crittografia"
categoria = "Gruppo Nerd"

[[extra.workshops]]
data = "2026-11-19"
titolo = "Game Dev Arena"
categoria = "Community"

[[extra.workshops]]
data = "2026-11-05"
titolo = "Modellazione CAD per la stampa 3D"
categoria = "Maker"

[[extra.workshops]]
data = "2026-05-21"
titolo = "Geocaching: la più grande caccia al tesoro del mondo"
categoria = "Esplorazione"

[[extra.workshops]]
data = "2026-04-23"
titolo = "Finanza personale vista attraverso il codice"
categoria = "Coding"

[[extra.workshops]]
data = "2026-03-19"
titolo = "Godot: sviluppare videogiochi"
categoria = "Coding"

[[extra.workshops]]
data = "2026-01-15"
titolo = "Un elefante per amico — PostgreSQL"
categoria = "Database"
nota = "5 incontri"

[[extra.workshops]]
data = "2025-11-13"
titolo = "L'elettricità si vede! Workshop per curiosi e maker"
categoria = "Elettronica"

[[extra.workshops]]
data = "2025-10-23"
titolo = "Linux: malati terminali"
categoria = "Gruppo Nerd"

[[extra.workshops]]
data = "2025-10-09"
titolo = "Proxmox VE: virtualizzazione e gestione IT"
categoria = "Gruppo Nerd"

[[extra.workshops]]
data = "2025-10-02"
titolo = "Kubernetes"
categoria = "Gruppo Nerd"

[[extra.workshops]]
data = "2025-09-25"
titolo = "Stampanti 3D — Parte 2"
categoria = "Maker"

[[extra.workshops]]
data = "2025-05-29"
titolo = "Stampanti 3D — Parte 1"
categoria = "Maker"

[[extra.workshops]]
data = "2025-05-22"
titolo = "CAD Elettronico — Progettazione di Circuiti con KiCad"
categoria = "Elettronica"

[[extra.workshops]]
data = "2025-05-15"
titolo = "Arduino: Display, 7 Segmenti e LED"
categoria = "Arduino"

[[extra.workshops]]
data = "2025-05-08"
titolo = "Workshop Base di Arduino — da zero"
categoria = "Arduino"

[[extra.workshops]]
data = "2025-04-17"
titolo = "Crea il tuo HomeLab!"
categoria = "Gruppo Nerd"

[[extra.workshops]]
data = "2025-03-20"
titolo = "Esplora il mondo della programmazione con Scratch"
categoria = "CoderDojo"

[[extra.workshops]]
data = "2025-02-20"
titolo = "ABC… Raspberry — Sessione 1"
categoria = "Maker"

[[extra.workshops]]
data = "2025-01-23"
titolo = "Saldatura a stagno per hobbisti — 2° appuntamento"
categoria = "Elettronica"

[[extra.workshops]]
data = "2024-12-12"
titolo = "Serata introduttiva al linguaggio Java"
categoria = "Coding"

[[extra.workshops]]
data = "2024-11-28"
titolo = "Workshop 3M — Adesivi per makers e fai da te"
categoria = "Maker"

[[extra.workshops]]
data = "2024-11-14"
titolo = "Saldatura a stagno per hobbisti — 1ª parte"
categoria = "Elettronica"

[[extra.workshops]]
data = "2024-10-14"
titolo = "HalloweenLab — il techno-party del FabLab"
categoria = "Community"

[[extra.workshops]]
data = "2024-06-27"
titolo = "ElettroLab — elettronica pratica di base"
categoria = "Elettronica"

[[extra.workshops]]
data = "2024-05-27"
titolo = "Anche i Nerd fanno Ohm! Concetti base di elettronica"
categoria = "Gruppo Nerd"


# ---------------------------------------------------------------------
# 6. DOVE SIAMO
# ---------------------------------------------------------------------
[extra.dove_siamo]
etichetta = "Dove siamo"
titolo = "Le nostre *due sedi* a Verona."
testo = "Due spazi, una sola comunità di maker. Vieni a trovarci per un workshop, una serata talk o semplicemente per curiosare."
sede_etichetta = "Sede"
bottone_testo = "Indicazioni stradali"

# Ogni blocco [[extra.dove_siamo.sedi]] è una sede: compare come scheda con mappa.
# Per aggiungere una sede, copia un blocco intero e cambia i dati.
# Per toglierla, cancella il blocco intero.
# colore: "blu" oppure "giallo" (colore della parte bassa della scheda)
# mappa: openstreetmap.org > Condividi > HTML, copia solo l'indirizzo dentro src="..."
# indicazioni: link di Google Maps che si apre con il bottone "Indicazioni stradali"

[[extra.dove_siamo.sedi]]
nome = "311 Verona"
indirizzo = "Lungadige Galtarossa, 21"
citta = "37133 Verona (VR)"
colore = "blu"
mappa = "https://www.openstreetmap.org/export/embed.html?bbox=11.0085%2C45.4360%2C11.0185%2C45.4420&layer=mapnik&marker=45.4390%2C11.0135"
indicazioni = "https://www.google.com/maps/search/?api=1&query=Lungadige+Galtarossa+21,+37133+Verona"

[[extra.dove_siamo.sedi]]
nome = "37100Lab"
indirizzo = "Via Marchi, 12"
citta = "37135 Verona (VR)"
colore = "giallo"
mappa = "https://www.openstreetmap.org/export/embed.html?bbox=10.9870%2C45.4140%2C10.9970%2C45.4200&layer=mapnik&marker=45.4170%2C10.9920"
indicazioni = "https://www.google.com/maps/search/?api=1&query=Via+Marchi+12,+37135+Verona"


# ---------------------------------------------------------------------
# 7. ISCRIZIONE E DONAZIONE
# ---------------------------------------------------------------------
[extra.sostieni]
etichetta = "Iscrizione & Donazione"
titolo = "Sostieni la *cultura STEM* a Verona."
testo = "Scegli come vuoi supportare la nostra associazione. Ogni contributo è fondamentale per far crescere i nostri progetti."
runts = "Iscritta al RUNTS (Registro Unico Nazionale del Terzo Settore)"
immagine_sfondo = "assets/images/repair-cafe.jpg"
email = "info@scaligerafablab.it"
nota_bene = "**NB.** L'accesso all'utilizzo delle attrezzature è subordinato a una breve formazione e alla verifica delle capacità d'uso."

[extra.sostieni.quota]
etichetta = "Quota Associativa"
prezzo = "10€"
periodo = "all'anno · gennaio → dicembre"
testo = "Diventa socio per partecipare alle attività, avere diritto di voto in assemblea e accedere alle attrezzature dell'associazione."
bottone = "Invia richiesta via Email"
oggetto_email = "Richiesta Modulo Iscrizione APS Scaligera FabLab"

[extra.sostieni.donazione]
titolo = "Donazione Libera"
testo = "Siamo un'associazione no profit. Se desideri fare una donazione libera, ti invitiamo a **contattarci prima via email**. Ti forniremo le coordinate bancarie corrette e le indicazioni per ottenere la ricevuta per la deducibilità fiscale."
bottone = "Contattaci per donare"
oggetto_email = "Richiesta informazioni per Donazione Libera"

[extra.sostieni.cinque_per_mille]
titolo = "Dona il tuo 5×1000 · CF"
codice_fiscale = "93303400236"
testo = "Senza alcun costo per te. Basta inserire il nostro Codice Fiscale nella tua dichiarazione dei redditi. Scarica la locandina per maggiori dettagli."
bottone = "Scarica la locandina"
anteprima = "Visualizza PDF"
file = "assets/docs/locandina-5x1000.pdf"

# Documenti scaricabili (file dentro static/assets/docs/)
[[extra.sostieni.documenti]]
titolo = "Statuto"
testo = "Statuto dell'associazione — revisione 2025 vidimata."
file = "assets/docs/statuto-2025.pdf"

[[extra.sostieni.documenti]]
titolo = "Bilancio 2025"
testo = "Rendiconto dell'esercizio — trasparenza totale."
file = "assets/docs/rendiconto-2025.pdf"


# ---------------------------------------------------------------------
# 8. INVITO ALLA GALLERIA (prima del piè di pagina)
# ---------------------------------------------------------------------
[extra.invito_galleria]
titolo = "Vuoi vedere i nostri momenti?"
bottone = { testo = "Scopri la Galleria", url = "/galleria/" }
+++
