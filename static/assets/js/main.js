// Menu per cellulare: apre e chiude, e si chiude da solo quando si tocca un link.
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!button || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("active", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? button.dataset.labelChiudi : button.dataset.labelApri);
    button.textContent = open ? "✕" : "☰";
    document.body.classList.toggle("menu-aperto", open);
  };

  button.addEventListener("click", () => {
    setOpen(!menu.classList.contains("active"));
  });

  // Si chiude anche toccando fuori dal menu o con il tasto Esc
  document.addEventListener("click", (evento) => {
    if (menu.classList.contains("active") && !menu.contains(evento.target) && !button.contains(evento.target)) setOpen(false);
  });
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("active")) { setOpen(false); button.focus(); }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
});

// Archivio workshop: filtro per categoria.
document.addEventListener("DOMContentLoaded", () => {
  const sezione = document.getElementById("workshops");
  if (!sezione) return;

  const bottoni = sezione.querySelectorAll(".filter-btn");
  const gruppiAnno = sezione.querySelectorAll(".year-group");
  // Sul telefono gli stessi filtri sono in un menu a tendina
  const tendina = sezione.querySelector("[data-filtro-select]");
  if (tendina) {
    tendina.addEventListener("change", () => {
      const bottone = sezione.querySelector('.filter-btn[data-filtro="' + tendina.value + '"]');
      if (bottone) bottone.click();
    });
  }

  bottoni.forEach((bottone) => {
    bottone.addEventListener("click", () => {
      const filtro = bottone.dataset.filtro;

      if (tendina) tendina.value = filtro;

      bottoni.forEach((b) => {
        const attivo = b === bottone;
        b.classList.toggle("is-active", attivo);
        b.setAttribute("aria-pressed", String(attivo));
      });

      // Con un filtro attivo si aprono anche gli anni precedenti
      const precedenti = sezione.querySelector(".anni-precedenti");
      if (precedenti && filtro !== "tutti") precedenti.open = true;

      gruppiAnno.forEach((gruppo) => {
        let visibili = 0;
        gruppo.querySelectorAll(".workshop-item").forEach((item) => {
          const mostra = filtro === "tutti" || item.dataset.categoria === filtro;
          item.hidden = !mostra;
          if (mostra) visibili++;
        });
        // Un anno senza workshop della categoria scelta sparisce del tutto
        gruppo.hidden = visibili === 0;
        const contatore = gruppo.querySelector(".year-count");
        if (contatore) contatore.textContent = visibili + " " + (visibili === 1 ? contatore.dataset.evento : contatore.dataset.eventi);
      });
    });
  });
});

// Galleria: foto ingrandita al clic, con frecce e tasti.
document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("lightbox");
  const link = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (!lightbox || link.length === 0) return;

  const immagine = lightbox.querySelector("img");
  let corrente = 0;

  const mostra = (indice) => {
    corrente = (indice + link.length) % link.length;
    immagine.src = link[corrente].href;
    immagine.alt = link[corrente].querySelector("img").alt;
  };

  link.forEach((a, indice) => {
    a.addEventListener("click", (evento) => {
      evento.preventDefault();
      mostra(indice);
      lightbox.showModal();
    });
  });

  lightbox.addEventListener("click", (evento) => {
    const azione = evento.target.dataset.azione;
    if (azione === "chiudi" || evento.target === lightbox) lightbox.close();
    if (azione === "prec") mostra(corrente - 1);
    if (azione === "succ") mostra(corrente + 1);
  });

  lightbox.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft") mostra(corrente - 1);
    if (evento.key === "ArrowRight") mostra(corrente + 1);
  });
});

// Avviso cookie: il calendario Google si carica solo dopo il consenso.
// La scelta resta salvata nel browser (localStorage), così l'avviso compare una volta sola.
document.addEventListener("DOMContentLoaded", () => {
  const CHIAVE = "consenso-calendario";
  const banner = document.getElementById("cookieBanner");
  const iframe = document.querySelector("iframe[data-src]");
  const bloccato = document.querySelector("[data-calendario-bloccato]");

  const leggi = () => {
    try { return localStorage.getItem(CHIAVE); } catch (e) { return null; }
  };
  const salva = (valore) => {
    try { localStorage.setItem(CHIAVE, valore); } catch (e) { /* browser senza memoria locale */ }
  };

  // Se in futuro si vuole una vista diversa sul telefono, basta aggiungere data-src-mobile all'iframe.
  // Se la larghezza cambia (telefono girato, finestra ridimensionata) il calendario si ricarica per adattarsi.
  const schermoPiccolo = window.matchMedia("(max-width: 640px)");
  const indirizzoCalendario = () =>
    (schermoPiccolo.matches && iframe.dataset.srcMobile) || iframe.dataset.src;


  const applica = (scelta) => {
    const ok = scelta === "si";
    if (iframe) {
      if (ok && iframe.getAttribute("src") !== indirizzoCalendario()) iframe.setAttribute("src", indirizzoCalendario());
      if (!ok) iframe.removeAttribute("src");
      iframe.hidden = !ok;
    }
    if (bloccato) bloccato.hidden = ok;
  };

  const mostraBanner = (mostra) => {
    if (banner) banner.hidden = !mostra;
  };

  const scegli = (valore) => {
    salva(valore);
    applica(valore);
    mostraBanner(false);
  };

  document.querySelectorAll("[data-accetta-cookie]").forEach((b) => b.addEventListener("click", () => scegli("si")));
  document.querySelectorAll("[data-rifiuta-cookie]").forEach((b) => b.addEventListener("click", () => scegli("no")));
  document.querySelectorAll("[data-preferenze-cookie]").forEach((b) => b.addEventListener("click", () => mostraBanner(true)));

  const scelta = leggi();
  applica(scelta);
  mostraBanner(scelta === null);
});

// Le sezioni compaiono dolcemente mentre si scorre la pagina.
// Il primo schermo (hero) resta subito visibile.
document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  if (!html.classList.contains("anima")) return;
  window.animazioniPronte = true;

  const selettori = [
    ".cosa-label", ".cosa-title", ".cosa-desc", ".pillar-card",
    ".gruppi-header", ".gruppo-card",
    ".calendario-header", ".calendario-bottone", ".calendar-iframe-wrapper",
    ".workshops-label", ".workshops-header", ".year-group",
    ".dove-siamo-label", ".dove-siamo-title", ".dove-siamo-desc", ".sede-card",
    ".sostieni-header", ".card-quota", ".card-donazione", ".card-5x1000", ".card-doc",
    ".invito-galleria", ".gal-item", ".privacy-container > *"
  ];
  const elementi = document.querySelectorAll(selettori.join(","));

  const osservatore = new IntersectionObserver((voci) => {
    voci.forEach((voce) => {
      if (!voce.isIntersecting) return;
      const el = voce.target;
      el.classList.add("visibile");
      osservatore.unobserve(el);
      // finita l'animazione si tolgono le classi, così gli effetti al passaggio del mouse tornano normali
      el.addEventListener("transitionend", () => {
        el.classList.remove("rivela", "visibile");
        el.style.removeProperty("--ritardo");
      }, { once: true });
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  elementi.forEach((el) => {
    // piccolo ritardo tra schede vicine (massimo 3 passi)
    const fratelli = Array.from(el.parentElement ? el.parentElement.children : []);
    const posto = Math.min(fratelli.indexOf(el), 3);
    if (posto > 0) el.style.setProperty("--ritardo", posto * 90 + "ms");
    el.classList.add("rivela");
    osservatore.observe(el);
  });
});

// I numeri del primo schermo salgono da zero (solo con le animazioni attive).
document.addEventListener("DOMContentLoaded", () => {
  if (!document.documentElement.classList.contains("anima")) return;
  document.querySelectorAll(".float-card-groups .num, .float-card-workshop .num").forEach((el, i) => {
    const testo = el.textContent.trim();
    const fine = parseInt(testo, 10);
    if (!fine) return;
    const resto = testo.slice(String(fine).length);
    const durata = 1400;
    const inizio = performance.now() + i * 200;
    el.textContent = "0" + resto;
    const passo = (ora) => {
      const t = Math.min(Math.max((ora - inizio) / durata, 0), 1);
      const curva = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(fine * curva) + resto;
      if (t < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  });
});

// Mappe e calendario sono pagine esterne dentro la nostra: se la larghezza dello schermo
// cambia molto (telefono girato, finestra ridimensionata, modalità telefono del browser)
// si ricaricano, così si ridisegnano alla misura giusta invece di restare piccole in un angolo.
document.addEventListener("DOMContentLoaded", () => {
  let larghezza = window.innerWidth;
  let attesa;
  window.addEventListener("resize", () => {
    clearTimeout(attesa);
    attesa = setTimeout(() => {
      if (Math.abs(window.innerWidth - larghezza) < 60) return;
      larghezza = window.innerWidth;
      document.querySelectorAll("iframe.sede-mapa, iframe[data-src]").forEach((f) => {
        const indirizzo = f.getAttribute("src");
        if (indirizzo) f.setAttribute("src", indirizzo);
      });
    }, 400);
  });
});

// Calendario su schermi molto stretti: la griglia del mese di Google ha bisogno di almeno
// 340px; sotto questa misura la si disegna a 340px e la si rimpicciolisce per farla stare
// tutta nel riquadro, senza barra di scorrimento e senza spazio vuoto sotto.
document.addEventListener("DOMContentLoaded", () => {
  const iframe = document.querySelector(".calendar-iframe-wrapper iframe[data-src]");
  if (!iframe) return;
  const MINIMO = 340;
  const adatta = () => {
    iframe.style.removeProperty("width");
    iframe.style.removeProperty("max-width");
    iframe.style.removeProperty("transform");
    iframe.style.removeProperty("margin-bottom");
    const disponibile = iframe.parentElement.clientWidth - parseFloat(getComputedStyle(iframe.parentElement).paddingLeft) * 2;
    if (!disponibile || disponibile >= MINIMO) return;
    const scala = disponibile / MINIMO;
    const altezza = iframe.offsetHeight;
    iframe.style.width = MINIMO + "px";
    // la regola generale "iframe { max-width: 100% }" altrimenti riporterebbe la larghezza a quella dello schermo
    iframe.style.maxWidth = "none";
    iframe.style.transform = "scale(" + scala + ")";
    iframe.style.transformOrigin = "0 0";
    iframe.style.marginBottom = -Math.round(altezza * (1 - scala)) + "px";
  };
  adatta();
  new MutationObserver(adatta).observe(iframe, { attributes: true, attributeFilter: ["hidden"] });
  let attesa;
  window.addEventListener("resize", () => { clearTimeout(attesa); attesa = setTimeout(adatta, 200); });
});
