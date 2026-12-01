(() => {
  const config = window.VG_CONFIG;
  const phone = config.contact.whatsapp;
  const defaultMessage = "Olá, Vini Goiano! Gostaria de solicitar um orçamento para uma apresentação musical. Seguem os detalhes do meu evento.";
  const whatsappUrl = (message) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  const setLink = (id, href) => {
    const element = document.getElementById(id);
    if (element) element.href = href;
  };
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setLink("booking-phone", whatsappUrl(defaultMessage));
  setLink("contact-whatsapp", whatsappUrl(defaultMessage));
  setLink("whatsapp-float", whatsappUrl(defaultMessage));
  setLink("contact-instagram", config.contact.instagram);
  setLink("contact-email", `mailto:${config.contact.email}`);
  setLink("vinix-link", config.vinixUrl);
  setText("booking-phone-label", config.contact.whatsappDisplay);
  setText("contact-phone-label", config.contact.whatsappDisplay);
  setText("contact-instagram-label", config.contact.instagramHandle);
  setText("contact-email-label", config.contact.email);
  setText("current-year", new Date().getFullYear());

  const whatsappFloat = document.getElementById("whatsapp-float");
  const hero = document.querySelector(".hero");
  const setFloatingContactVisible = (visible) => {
    whatsappFloat.classList.toggle("is-visible", visible);
    whatsappFloat.setAttribute("aria-hidden", String(!visible));
    whatsappFloat.tabIndex = visible ? 0 : -1;
  };
  if ("IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(([entry]) => {
      setFloatingContactVisible(!entry.isIntersecting);
    }, { threshold: 0 });
    heroObserver.observe(hero);
  } else {
    setFloatingContactVisible(true);
  }

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("main > section:not(.hero):not(.intro-strip)").forEach((section) => {
      section.classList.add("reveal");
      revealObserver.observe(section);
    });
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Abrir menu";
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.querySelector(".sr-only").textContent = isOpen ? "Abrir menu" : "Fechar menu";
    nav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const videoGrid = document.getElementById("video-grid");
  if (config.videos.length === 0) {
    videoGrid.innerHTML = '<div class="empty-state"><span class="empty-state__mark" aria-hidden="true">VG</span><h3>Vídeos em breve</h3><p>Novas apresentações serão publicadas aqui. Para adicionar um vídeo, edite a lista <code>videos</code> em <code>data.js</code>.</p></div>';
  } else {
    config.videos.forEach((video, index) => videoGrid.append(createVideoCard(video, index)));
  }

  const repertoireList = document.getElementById("repertoire-list");
  config.repertoire.forEach((item, index) => {
    const row = document.createElement("article");
    row.className = "repertoire-item";
    const number = document.createElement("span");
    number.className = "repertoire-item__number";
    number.textContent = String(index + 1).padStart(2, "0");
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = item.title;
    const description = document.createElement("p");
    description.textContent = item.description;
    details.append(title, description);
    const arrow = document.createElement("span");
    arrow.className = "repertoire-item__arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    row.append(number, details, arrow);
    repertoireList.append(row);
  });

  document.getElementById("booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const details = [
      ["Nome", formData.get("name")],
      ["Cidade", formData.get("city")],
      ["Data", formatDate(formData.get("date"))],
      ["Tipo de evento", formData.get("eventType")]
    ].filter(([, value]) => String(value || "").trim());
    const message = details.length
      ? `${defaultMessage}\n\n${details.map(([label, value]) => `${label}: ${value}`).join("\n")}`
      : defaultMessage;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  });

  function formatDate(value) {
    if (!value) return "";
    const [year, month, day] = value.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR").format(new Date(year, month - 1, day));
  }

  function createVideoCard(video, index) {
    const card = document.createElement("article");
    card.className = "video-card";
    const stage = document.createElement("div");
    stage.className = "video-card__stage";
    const videoId = getYouTubeId(video.url);
    const posterUrl = video.thumbnail || (videoId ? `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg` : "");
    if (posterUrl) {
      const poster = document.createElement("img");
      poster.className = "video-card__poster";
      poster.src = posterUrl;
      poster.alt = "";
      poster.loading = "lazy";
      poster.decoding = "async";
      poster.addEventListener("error", () => poster.remove());
      stage.append(poster);
    }
    const playButton = document.createElement("button");
    playButton.className = "video-card__play";
    playButton.type = "button";
    playButton.setAttribute("aria-label", `Reproduzir ${video.title}`);
    playButton.textContent = "▶";
    playButton.addEventListener("click", () => {
      const media = document.createElement(videoId ? "iframe" : "video");
      media.className = "video-card__player";
      if (videoId) {
        media.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
        media.title = video.title;
        media.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        media.allowFullscreen = true;
        media.referrerPolicy = "strict-origin-when-cross-origin";
      } else if (/\.(mp4|webm|ogg)(?:$|[?#])/i.test(video.url)) {
        media.src = video.url;
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;
        media.setAttribute("aria-label", video.title);
      } else {
        window.open(video.url, "_blank", "noopener,noreferrer");
        return;
      }
      stage.replaceChildren(media);
    });
    stage.append(playButton);
    const meta = document.createElement("div");
    meta.className = "video-card__meta";
    const text = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = video.title;
    text.append(title);
    if (video.description) {
      const description = document.createElement("p");
      description.textContent = video.description;
      text.append(description);
    }
    const kind = document.createElement("span");
    kind.className = "video-card__kind";
    kind.textContent = video.category || "Apresentação";
    meta.append(text, kind);
    card.append(stage, meta);
    return card;
  }

  function getYouTubeId(url) {
    const parsed = new URL(url, window.location.href);
    if (parsed.hostname === "youtu.be") return parsed.pathname.slice(1).split("/")[0];
    if (parsed.hostname === "youtube.com" || parsed.hostname.endsWith(".youtube.com")) {
      if (parsed.pathname === "/watch") return parsed.searchParams.get("v");
      const match = parsed.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/);
      return match ? match[1] : null;
    }
    return null;
  }
})();
