/* АВИЛОН · Сервис Geely — static build of the Genesis landing (no framework). */
(function () {
  "use strict";

  // ───────────────────────── Data ─────────────────────────
  var PHONES = {
    main: { label: "+7 (495) 145-64-11", tel: "+74951456411" },
    second: { label: "+7 (495) 266-81-88", tel: "+74952668188" },
  };
  var EMAIL = "info@avilon.ru";
  var ADDRESS = "Москва, Волгоградский проспект, 41, стр. 2";
  var ADDRESS2 = "Второй сервис: Москва, 15 км МКАД, внешняя сторона, Белая Дача.";
  var MAP_LAT = 55.7154023;
  var MAP_LON = 37.7145551;

  var nav = [
    { href: "#akcii", label: "Акции" },
    { href: "#uslugi", label: "Услуги" },
    { href: "#foto", label: "Фото" },
    { href: "#pochemu", label: "Преимущества" },
    { href: "#otzyvy", label: "Отзывы" },
    { href: "#zapis", label: "Контакты" },
  ];

  var UP = "https://avilongeely.ru/wp-content/uploads/";
  // `image` is the full-size original, `fallback` the 600px thumbnail the dealer site shows.
  var offers = [
    { title: "Новый год — новые привилегии для вашего автомобиля", file: "2026/11/ng-servis-geely_900x480", size: "600x320", ext: "jpg" },
    { title: "Подготовьте автомобиль к зиме за один визит", file: "2026/11/d6666929-5672-4bee-a8a4-9f7765a2483a", size: "600x338", ext: "png" },
    { title: "Промывка топливной системы от 3 700 ₽*", file: "2026/11/servis-oktjabr_geely-3700_900x480", size: "600x320", ext: "jpg" },
    { title: "Выгода 50 % на первый визит для вашего автомобиля в АВИЛОН", file: "2026/07/1920x700_pervyj-vizit-na-servis_geely-1", size: "600x219", ext: "jpg", pos: "38% 50%" },
    { title: "«Дыши легко» — свежий воздух в салоне вашего Geely", file: "2026/05/dyshi-legko_1920h700", size: "600x219", ext: "jpg", pos: "35% 50%" },
    { title: "Программа помощи на дорогах", file: "2026/04/pomoshh-na-dorogah-geely_720x400", size: "600x333", ext: "jpg" },
    { title: "Пора на масляный сервис в АВИЛОН", file: "2025/02/masljanyj-servis_geely_900h480", size: "600x320", ext: "jpg" },
    { title: "Сезонный сервис", file: "2024/11/servis_nojabr_900h480", size: "600x320", ext: "jpg" },
    { title: "В День Рождения визит на сервис GEELY ещё выгоднее", file: "2025/02/2048x1152_avilon-vw_jan25", size: "600x338", ext: "jpg" },
  ].map(function (o) {
    return {
      title: o.title,
      image: UP + o.file + "." + o.ext,
      fallback: UP + o.file + "-" + o.size + "." + o.ext,
      service: "Акция: " + o.title,
      pos: o.pos,
    };
  });

  var FLUENT = "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets";
  function fl(name) {
    return FLUENT + "/" + encodeURIComponent(name) + "/3D/" + name.toLowerCase().replace(/ /g, "_") + "_3d.png";
  }

  var services = [
    ["Диагностика", "icons/obd-cut.png"],
    ["Замена амортизаторов", fl("Nut and bolt")],
    ["Замена головки блока цилиндров", fl("Toolbox")],
    ["Замена колодок", fl("Stop sign")],
    ["Замена масла", fl("Oil drum")],
    ["Замена подшипника генератора", fl("Screwdriver")],
    ["Замена помпы", fl("Droplet")],
    ["Замена ремня генератора", fl("Link")],
    ["Замена стёкол", fl("Window")],
    ["Замена сцепления", fl("Gear")],
    ["Замена тормозных дисков", fl("Stop sign")],
    ["Замена щёток генератора", fl("Electric plug")],
    ["Ремонт ГБЦ", fl("Hammer and wrench")],
    ["Ремонт генератора", fl("High voltage")],
    ["Ремонт ГРМ", fl("Wrench")],
    ["Ремонт двигателя", fl("Hammer and wrench")],
    ["Ремонт и замена генераторов", fl("Battery")],
    ["Ремонт коробки передач", fl("Gear")],
    ["Ремонт подвески", fl("Nut and bolt")],
    ["Ремонт рулевого управления", fl("Automobile")],
    ["Ремонт тормозной системы", fl("Stop sign")],
    ["Ремонт трансмиссии", fl("Gear")],
    ["Ремонт турбины", fl("Cyclone")],
    ["Ремонт электрики", fl("High voltage")],
    ["Шиномонтаж", "icons/tire.svg"],
  ].map(function (s) {
    return { title: s[0], icon: s[1] };
  });

  var advantages = [
    {
      icon: fl("Shield"),
      title: "Официальный дилер Geely",
      text: "АВИЛОН — официальный сервис Geely в Москве. Работы с оригинальными запчастями и отметкой в сервисной истории сохраняют заводскую гарантию.",
    },
    {
      icon: fl("Magnifying glass tilted right"),
      title: "Дилерская диагностика",
      text: "Оборудование и программы производителя читают блоки управления Geely точнее «универсального» сканера. Ищем причину, а не меняем узлы наугад.",
    },
    {
      icon: fl("Gear"),
      title: "Оригинальные запчасти",
      text: "Подбор по VIN через официальный канал дилера: совместимость и ресурс, которые заложил завод, без аналогов «на удачу».",
    },
    {
      icon: fl("Wrapped gift"),
      title: "Акции круглый год",
      text: "Выгода 50 % на первый визит, сезонные предложения и подарки в День Рождения. Актуальную цену фиксируем в заявке.",
    },
    {
      icon: fl("Sos button"),
      title: "Помощь на дорогах",
      text: "Пройдите ТО в АВИЛОН — и программа помощи на дорогах для вашего Geely продлевается бесплатно.",
    },
    {
      icon: fl("Round pushpin"),
      title: "Два сервисных центра",
      text: "Волгоградский проспект и 15 км МКАД (Белая Дача). Приёмка ежедневно с 8:00 до 21:40 — выбирайте, куда удобнее.",
    },
  ];

  // Reviews from Yandex Maps (client's screenshots). Text kept as written; cut where the card was truncated.
  var reviews = [
    {
      name: "Александр",
      date: "29 июня",
      stars: 5,
      text: "Обслуживаюсь здесь несколько лет. Все отлично, скидки, специалисты (мастер приемщик Тимур), сотрудники гарантийного отдела (Александр). Все всегда решается и в кратчайшие сроки. Хотя не сказал бы что были гарантийные проблемы. Обслуживаю здесь уже второй Geely.",
    },
    {
      name: "kirillmsk7272",
      date: "14 июля",
      stars: 4,
      text: "Вежливый персонал, удобный салон. Долго ожидал поставку зап.частей для кузовного ремонта. Но сами работы выполнили в объявленный срок и качественно. Рекомендую.",
    },
    {
      name: "Юлия",
      date: "21 января",
      stars: 5,
      text: "Хорошие специалисты. Быстро и качественно сделали ТО. Салон тоже отличный, представлены все основные модели в разных комплектациях.",
    },
    {
      name: "Денис",
      date: "30 мая 2025",
      stars: 5,
      text: "Отличный автосалон, сотрудники внимательны к клиентам и готовы конструктивно общаться для наилучшего результата. Огромное спасибо менеджеру Анне Кулаковой, которая превращает визит в автосалон в праздник! Рекомендую обращаться к ней при посещении салона, она…",
    },
    {
      name: "Марина",
      date: "21 марта 2024",
      stars: 5,
      text: "Автосервис Авилон просто потрясающий! Ее команда была профессиональной и дружной. Услуга была оказана быстро и качественно. Я получил свой Geely в организованном и чистом состоянии. Я чувствовал себя комфортно на каждом этапе процесса обслуживания…",
    },
  ];

  var faqs = [
    {
      q: "Какие документы нужны для визита?",
      a: "Паспорт или водительское удостоверение и СТС. Для гарантийного случая — документы на автомобиль и сервисная книжка, если она на руках. Мастер-консультант подскажет по вашей ситуации ещё по телефону.",
    },
    {
      q: "Как часто проходить ТО?",
      a: "По регламенту производителя для вашей модели — по пробегу или по времени, что наступит раньше. Точный интервал для Coolray, Monjaro, Atlas, Tugella, Okavango и других моделей назовёт мастер-консультант при записи.",
    },
    {
      q: "Сохранится ли заводская гарантия?",
      a: "Да. Обслуживание у официального дилера с оригинальными запчастями и отметкой в сервисной истории гарантию Geely сохраняет.",
    },
    {
      q: "Как получить выгоду 50 % на первый визит?",
      a: "Это действующая акция для тех, кто впервые обслуживает автомобиль в АВИЛОН. Оставьте заявку — условия и перечень работ, на которые действует выгода, подтвердят при записи.",
    },
    {
      q: "Что за продление помощи на дорогах?",
      a: "При прохождении ТО Geely в АВИЛОН программа помощи на дорогах продлевается бесплатно. Подробности уточняйте у мастера-консультанта.",
    },
    {
      q: "Ремонт начнут без моего согласия?",
      a: "Нет. Сначала диагностика и смета, работы начинаются только после того, как вы подтвердили перечень и стоимость.",
    },
    {
      q: "Где вы находитесь и до которого часа работаете?",
      a: "Москва, Волгоградский проспект, 41, стр. 2 и 15 км МКАД (внешняя сторона, Белая Дача). Сервис — ежедневно с 8:00 до 21:40, автосалон — с 9:00 до 21:40.",
    },
  ];

  var photoSpreads = [
    { label: "Geely Atlas Pro в цехе", image: "images/geely-1.webp" },
    { label: "Подготовка Geely Coolray", image: "images/geely-2.webp" },
    { label: "Geely Tugella на подъёмнике", image: "images/geely-3.webp", imagePosition: "50% 60%" },
    { label: "Сервисная зона Geely", image: "images/geely-4.webp" },
    { label: "Geely Atlas Pro на посту", image: "images/geely-5.webp" },
    { label: "Шиномонтаж и балансировка", image: "images/service-1.webp" },
    { label: "Слесарный ремонт", image: "images/service-2.webp" },
    { label: "Клиентская зона", image: "images/service-3.webp" },
  ];

  // ───────────────────────── Helpers ─────────────────────────
  var ICONS = {
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mapPin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    star:
      '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  };

  function icon(name, cls) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="' +
      (cls || "") +
      '">' +
      ICONS[name] +
      "</svg>"
    );
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /** Arrow fill button markup (see .afb in site.css). */
  function afb(label, opts) {
    opts = opts || {};
    var cls = "afb afb-" + (opts.size || "md") + (opts.noArrow ? " afb-no-arrow" : "") + (opts.full ? " afb-full" : "") + " " + (opts.className || "");
    var inner =
      '<span class="afb-label">' + esc(label) + "</span>" +
      '<span class="afb-fill" aria-hidden="true"></span>' +
      '<span class="afb-label-fill" aria-hidden="true"><span>' + esc(label) + "</span></span>" +
      (opts.noArrow
        ? ""
        : '<span class="afb-circle" aria-hidden="true">' + icon("arrowRight", "afb-arrow afb-arrow-in") + icon("arrowRight", "afb-arrow afb-arrow-out") + "</span>");
    if (opts.href) return '<a href="' + esc(opts.href) + '" class="' + cls + '">' + inner + "</a>";
    return '<button type="' + (opts.type || "button") + '" class="' + cls + '">' + inner + "</button>";
  }

  // ───────────────────────── Booking state ─────────────────────────
  var state = { service: "Диагностика", menuOpen: false };

  function goBook(service) {
    if (service) setService(service);
    setMenu(false);
    requestAnimationFrame(function () {
      var z = document.getElementById("zapis");
      if (z) z.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function setService(s) {
    state.service = s;
    var sel = document.getElementById("service-select");
    if (!sel) return;
    if (!$$("option", sel).some(function (o) { return o.value === s; })) {
      var opt = document.createElement("option");
      opt.value = opt.textContent = s;
      sel.insertBefore(opt, sel.firstChild);
    }
    sel.value = s;
  }

  // ───────────────────────── Static bits ─────────────────────────
  function fillStatic() {
    $$("[data-afb]").forEach(function (el) {
      var html = afb(el.getAttribute("data-afb"), {
        size: el.getAttribute("data-size") || "md",
        noArrow: el.hasAttribute("data-noarrow"),
        full: el.hasAttribute("data-full"),
        className: el.getAttribute("data-class") || "",
        type: el.getAttribute("data-type") || "button",
      });
      var tmp = document.createElement("div");
      tmp.innerHTML = html;
      var btn = tmp.firstChild;
      if (el.hasAttribute("data-book")) {
        var svc = el.getAttribute("data-book");
        btn.addEventListener("click", function () { goBook(svc || null); });
      }
      el.replaceWith(btn);
    });

    $$("button[data-book]").forEach(function (b) {
      var svc = b.getAttribute("data-book");
      b.addEventListener("click", function () { goBook(svc || null); });
    });

    $$("[data-icon]").forEach(function (el) {
      el.outerHTML = icon(el.getAttribute("data-icon"), el.getAttribute("data-cls"));
    });
    $$("[data-check]").forEach(function (el) {
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    });
    $$("[data-icon-inner]").forEach(function (el) {
      el.innerHTML = icon(el.getAttribute("data-icon-inner"), "size-5");
    });

    $$("[data-tel]").forEach(function (a) {
      a.href = "tel:" + PHONES[a.getAttribute("data-tel")].tel;
    });
    $$("[data-phone]").forEach(function (s) {
      s.textContent = PHONES[s.getAttribute("data-phone")].label;
    });
    $$('[data-text="address"]').forEach(function (s) { s.textContent = ADDRESS; });
    $$('[data-text="address2"]').forEach(function (s) { s.textContent = ADDRESS2; });

    var mail = document.getElementById("footer-mail");
    mail.href = "mailto:" + EMAIL;
    mail.textContent = EMAIL;

    var bbox = MAP_LON - 0.012 + "," + (MAP_LAT - 0.008) + "," + (MAP_LON + 0.012) + "," + (MAP_LAT + 0.008);
    $("#map").src =
      "https://www.openstreetmap.org/export/embed.html?bbox=" + encodeURIComponent(bbox) + "&layer=mapnik&marker=" + MAP_LAT + "%2C" + MAP_LON;
    var q = encodeURIComponent("Авилон Geely, Волгоградский проспект 41 стр 2");
    $("#yandex-link").href = "https://yandex.ru/maps/?ll=" + MAP_LON + "%2C" + MAP_LAT + "&z=16&pt=" + MAP_LON + "," + MAP_LAT + "&text=" + q;
    $("#reviews-link").href = "https://yandex.ru/maps/?text=" + encodeURIComponent("Авилон Geely Волгоградский проспект");

    var navHtml = nav.map(function (n) {
      return '<a href="' + n.href + '" class="text-sm whitespace-nowrap text-muted transition-colors hover:text-fg">' + esc(n.label) + "</a>";
    }).join("");
    $("#nav-desktop").innerHTML = navHtml;
    $("#nav-mobile").innerHTML = nav.map(function (n) {
      return '<a href="' + n.href + '" class="border-b border-line py-3.5 font-display text-lg" data-close-menu>' + esc(n.label) + "</a>";
    }).join("");
    $("#footer-nav").innerHTML = nav.map(function (n) {
      return '<a href="' + n.href + '" class="footer-link">' + esc(n.label) + "</a>";
    }).join("");
    var fs = $("#footer-services");
    ["Диагностика", "Замена масла", "Ремонт двигателя", "Ремонт подвески", "Шиномонтаж"].forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "footer-link text-left";
      b.textContent = t;
      b.addEventListener("click", function () { goBook(t); });
      fs.appendChild(b);
    });
  }

  // ───────────────────────── Header / menu ─────────────────────────
  function setMenu(open) {
    state.menuOpen = open;
    var menu = $("#mobile-menu");
    var btn = $("#menu-btn");
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    btn.innerHTML = icon(open ? "x" : "menu", "size-5");
    document.body.style.overflow = open ? "hidden" : "";
    paintHeader();
  }

  function paintHeader() {
    var h = $("#site-header");
    var solid = window.scrollY > 8 || state.menuOpen;
    h.classList.toggle("border-line", solid);
    h.classList.toggle("bg-bg/90", solid);
    h.classList.toggle("backdrop-blur-md", solid);
    h.classList.toggle("border-transparent", !solid);
    h.classList.toggle("bg-transparent", !solid);
  }

  function initHeader() {
    $("#menu-btn").addEventListener("click", function () { setMenu(!state.menuOpen); });
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-close-menu]")) setMenu(false);
    });
    window.addEventListener("scroll", paintHeader, { passive: true });
    setMenu(false);
  }

  // ───────────────────────── Aurora lean ─────────────────────────
  function initAurora() {
    var el = $(".aurora");
    var host = el && el.parentElement;
    if (!el || !host) return;
    new IntersectionObserver(function (entries) {
      el.dataset.paused = entries[0].isIntersecting ? "false" : "true";
    }).observe(host);
    var fine = matchMedia("(pointer: fine)").matches;
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    var raf = 0;
    host.addEventListener("pointermove", function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = host.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--lean-x", (x * 40).toFixed(1) + "px");
        el.style.setProperty("--lean-y", (y * 30).toFixed(1) + "px");
      });
    });
  }

  // ───────────────────────── Offers carousel ─────────────────────────
  function initOffers() {
    var track = $("#offers-track");
    track.innerHTML = offers.map(function (o, i) {
      return (
        '<button type="button" data-i="' + i + '" class="offer-card panel panel-hover group flex snap-start flex-col overflow-hidden text-left">' +
        '<span class="offer-media">' +
        '<img src="' + o.image + '" alt="' + esc(o.title) + '" loading="lazy" referrerpolicy="no-referrer" style="object-position:' + (o.pos || "50% 50%") + '" />' +
        "</span>" +
        '<span class="block p-4 font-display text-sm leading-snug md:text-[0.95rem]">' + esc(o.title) + "</span>" +
        "</button>"
      );
    }).join("");

    $$("img", track).forEach(function (img) {
      img.addEventListener("error", function onErr() {
        img.removeEventListener("error", onErr);
        var i = Number(img.closest("[data-i]").getAttribute("data-i"));
        img.src = offers[i].fallback;
      });
    });
    $$("[data-i]", track).forEach(function (b) {
      b.addEventListener("click", function () { goBook(offers[Number(b.getAttribute("data-i"))].service); });
    });

    var prev = $("#offers-prev");
    var next = $("#offers-next");
    function edges() {
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    }
    function page(dir) {
      var items = Array.prototype.slice.call(track.children);
      var lefts = Array.from(new Set(items.map(function (c) { return c.offsetLeft; }))).sort(function (a, b) { return a - b; });
      if (lefts.length < 2) return;
      var origin = lefts[0];
      var view = track.clientWidth;
      var target;
      if (dir === 1) {
        var nx = lefts.find(function (l) { return l - origin + 1 > track.scrollLeft + view - (lefts[1] - lefts[0]) / 2; });
        target = nx !== undefined ? nx - origin : track.scrollWidth;
      } else {
        var goal = track.scrollLeft - view;
        var pv = lefts.filter(function (l) { return l - origin <= Math.max(0, goal) + 1; }).pop();
        target = pv !== undefined ? pv - origin : 0;
      }
      track.scrollTo({ left: target, behavior: "smooth" });
    }
    track.addEventListener("scroll", edges, { passive: true });
    window.addEventListener("resize", edges);
    prev.addEventListener("click", function () { page(-1); });
    next.addEventListener("click", function () { page(1); });
    edges();
  }

  // ───────────────────────── Services ─────────────────────────
  function initServices() {
    var grid = $("#services-grid");
    services.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "svc-row";
      b.innerHTML =
        '<span class="svc-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>' +
        '<span class="svc-name">' + esc(s.title) + "</span>";
      b.addEventListener("click", function () { goBook(s.title); });
      grid.appendChild(b);
    });

    var sel = $("#service-select");
    ["Плановое ТО"].concat(services.map(function (s) { return s.title; }), ["Гарантийный случай", "Другое"]).forEach(function (t) {
      var o = document.createElement("option");
      o.value = o.textContent = t;
      sel.appendChild(o);
    });
    setService(state.service);
    sel.addEventListener("change", function () { state.service = sel.value; });
  }

  // ───────────────────────── Advantages ─────────────────────────
  function initAdvantages() {
    var looks = [
      { tag: "Официально", tone: "peach" },
      { tag: "Точно", tone: "slate" },
      { tag: "Оригинал", tone: "lavender" },
      { tag: "Выгода до 50 %", tone: "mint" },
      { tag: "При каждом ТО", tone: "sky" },
      { tag: "2 адреса", tone: "rose" },
    ];
    var box = $("#advantages");
    advantages.forEach(function (a, i) {
      var look = looks[i % looks.length];
      var card = document.createElement("article");
      card.className = "adv-card adv-" + look.tone;
      card.innerHTML =
        '<h3 class="adv-title">' + esc(a.title) + "</h3>" +
        '<p class="adv-text">' + esc(a.text) + "</p>" +
        '<button type="button" class="adv-link">Записаться ' + icon("arrowRight", "adv-arrow") + "</button>" +
        '<img src="' + a.icon + '" alt="" aria-hidden="true" loading="lazy" class="adv-icon" />';
      $(".adv-link", card).addEventListener("click", function () { goBook(); });
      box.appendChild(card);
    });
  }

  // ───────────────────────── Reviews marquee ─────────────────────────
  function initials(name) {
    return name.split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }

  function initReviews() {
    var cards = reviews.map(function (r) {
      var stars = "";
      for (var i = 0; i < 5; i++) stars += icon("star", i < r.stars ? "size-4 fill-copper text-copper" : "size-4 star-off");
      return (
        '<div data-slot="card" style="backdrop-filter:url(&quot;#container-glass&quot;) blur(2px)" class="flex flex-col gap-6 border border-white/60 bg-white/35 py-6 text-ink transition-all shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)] h-full w-[18rem] rounded-3xl sm:w-80">' +
        '<div data-slot="card-content" class="px-6 flex h-full flex-col">' +
        '<div class="mb-4 flex items-center gap-3">' +
        '<span class="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-display text-xs text-ivory">' + esc(initials(r.name)) + "</span>" +
        '<div class="min-w-0"><p class="truncate font-semibold">' + esc(r.name) + '</p><p class="text-sm text-ink-soft">' + esc(r.date) + "</p></div>" +
        "</div>" +
        '<p class="mb-4 flex-1 text-sm leading-relaxed">' + esc(r.text) + "</p>" +
        '<div class="flex gap-1" aria-label="Оценка ' + r.stars + ' из 5">' + stars + "</div>" +
        "</div></div>"
      );
    }).join("");
    var track = "marquee-track flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]";
    var html = "";
    for (var k = 0; k < 4; k++) html += '<div class="' + track + '"' + (k > 0 ? ' aria-hidden="true"' : "") + ">" + cards + "</div>";
    $("#reviews").innerHTML = html;
  }

  // ───────────────────────── FAQ ─────────────────────────
  function initFaq() {
    var list = $("#faq-list");
    var open = 0;
    function render() {
      list.innerHTML = faqs.map(function (f, i) {
        var ex = open === i;
        return (
          '<div class="rounded-3xl bg-paper">' +
          '<button type="button" data-q="' + i + '" class="flex w-full items-center gap-4 px-5 py-4 text-left" aria-expanded="' + ex + '">' +
          '<span class="w-8 shrink-0 font-display text-sm text-copper">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<span class="flex-1 font-display text-sm leading-snug md:text-base">' + esc(f.q) + "</span>" +
          '<span class="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-ivory">' + icon(ex ? "minus" : "plus", "size-4") + "</span>" +
          "</button>" +
          (ex ? '<p class="px-5 pb-5 text-sm text-ink-soft sm:pl-16">' + esc(f.a) + "</p>" : "") +
          "</div>"
        );
      }).join("");
    }
    list.addEventListener("click", function (e) {
      var b = e.target.closest("[data-q]");
      if (!b) return;
      var i = Number(b.getAttribute("data-q"));
      open = open === i ? -1 : i;
      render();
    });
    render();
  }

  // ───────────────────────── Form ─────────────────────────
  function initForm() {
    var form = $("#book-form");
    var done = $("#form-done");
    function err(name, msg) {
      var el = $('[data-err="' + name + '"]', form);
      el.textContent = msg || "";
      el.hidden = !msg;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var consent = form.elements.consent.checked;
      var bad = false;
      err("name", name.length < 2 ? ((bad = true), "Как к вам обращаться?") : "");
      err("phone", phone.replace(/\D/g, "").length < 10 ? ((bad = true), "Нужен телефон, чтобы перезвонить") : "");
      err("consent", !consent ? ((bad = true), "Нужно согласие, чтобы отправить заявку") : "");
      if (bad) return;
      var svc = form.elements.service.value;
      var body = ["Имя: " + name, "Телефон: " + phone, "Интересует: " + svc].join("\n");
      var href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Запись на сервис Geely") + "&body=" + encodeURIComponent(body);
      $("#mail-btn-slot").innerHTML = afb("Открыть письмо", { href: href, className: "w-full sm:w-auto" });
      $$('[data-text="service"]', done).forEach(function (s) { s.textContent = svc; });
      form.hidden = true;
      done.hidden = false;
    });
    $("#form-edit").addEventListener("click", function () {
      form.hidden = false;
      done.hidden = true;
    });
  }

  // ───────────────────────── Journal spread gallery ─────────────────────────
  // Vanilla port of src/components/ui/journal-spread-carousel.tsx.
  var OPEN = 5, SIDE = 80, FOLD = 174;
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function spreadAspect(w, h) { return w < 640 && h > w ? 0.86 : 1.25; }
  function spreadWidth(w, h) {
    if (w <= 0 || h <= 0) return 0;
    var narrow = w < 640;
    return Math.round(Math.min(w * (narrow ? 0.84 : 0.54), h * 0.9 * spreadAspect(w, h), 980));
  }
  function poseFor(p, w) {
    var d = Math.abs(p), a = d < 1 ? d : 1, s = p < 0 ? -1 : 1, out = d > 1 ? d - 1 : 0;
    var x = s * (a * (w * 0.5 + w * 0.03) + out * w * 0.055);
    var z = -(a * w * 0.42 + out * w * 0.06);
    var fold = a * a;
    var left = p > 0 ? OPEN + (FOLD - OPEN) * fold : OPEN + (SIDE - OPEN) * a;
    var right = p < 0 ? -(OPEN + (FOLD - OPEN) * fold) : -(OPEN + (SIDE - OPEN) * a);
    var shade = function (deg) { return clamp((Math.abs(deg) - OPEN) / 95, 0, 0.62); };
    return { x: x, z: z, left: left, right: right, shadeLeft: shade(left), shadeRight: shade(right), opacity: clamp(7.2 - d, 0, 1), hidden: d > 7.2 };
  }
  function settle(pos, v, n) { return clamp(Math.round(pos + clamp(v * 0.18, -1.5, 1.5)), 0, Math.max(0, n - 1)); }
  function durationFor(steps) { return steps <= 0 ? 0 : Math.round(560 * Math.sqrt(Math.min(steps, 12))); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  var JSC_CSS =
    ".jsc-root{position:relative;width:100%;display:grid;grid-template-rows:minmax(0,1fr) auto;overflow:hidden;color:var(--color-fg);outline:none;user-select:none;-webkit-user-select:none;" +
    "border-radius:1.5rem;background:radial-gradient(90% 70% at 50% 45%,color-mix(in oklab,var(--color-copper) 14%,#16161a) 0%,#111114 60%,#0c0c0e 100%)}" +
    ".jsc-root:focus-visible{box-shadow:inset 0 0 0 2px color-mix(in oklab,var(--color-copper) 70%,transparent)}" +
    ".jsc-stage{position:relative;touch-action:pan-y;cursor:grab}.jsc-stage[data-drag]{cursor:grabbing}" +
    ".jsc-floor{position:absolute;left:50%;top:50%;width:calc(var(--jsc-w) * 1.55);height:calc(var(--jsc-h) * .62);transform:translate(-50%,calc(var(--jsc-h) * .2));background:#000;opacity:.55;filter:blur(calc(var(--jsc-w) * .035));border-radius:calc(var(--jsc-w) * .04);pointer-events:none}" +
    ".jsc-view{position:absolute;inset:0;perspective:calc(var(--jsc-w) * 2.3);perspective-origin:50% 46%}" +
    ".jsc-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}" +
    ".jsc-item{position:absolute;left:0;top:0;transform-style:preserve-3d;visibility:hidden}" +
    ".jsc-page{position:absolute;top:calc(var(--jsc-h) * -.5);width:calc(var(--jsc-w) * .5);height:var(--jsc-h);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#1c1c20;box-shadow:0 1px 0 rgba(255,255,255,.12) inset}" +
    ".jsc-page[data-side=l]{left:calc(var(--jsc-w) * -.5);transform-origin:100% 50%;border-radius:calc(var(--jsc-w) * .03) 0 0 calc(var(--jsc-w) * .03)}" +
    ".jsc-page[data-side=r]{left:0;transform-origin:0 50%;border-radius:0 calc(var(--jsc-w) * .03) calc(var(--jsc-w) * .03) 0}" +
    ".jsc-sheet{position:absolute;top:0;width:var(--jsc-w);height:var(--jsc-h);pointer-events:none}" +
    ".jsc-page[data-side=l]>.jsc-sheet{left:0}.jsc-page[data-side=r]>.jsc-sheet{left:calc(var(--jsc-w) * -.5)}" +
    ".jsc-bg{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block}" +
    ".jsc-gutter{position:absolute;inset:0}" +
    ".jsc-page[data-side=l] .jsc-gutter{background:linear-gradient(90deg,rgba(0,0,0,0) 82%,rgba(0,0,0,.12) 93%,rgba(0,0,0,.38))}" +
    ".jsc-page[data-side=r] .jsc-gutter{background:linear-gradient(270deg,rgba(0,0,0,0) 82%,rgba(0,0,0,.12) 93%,rgba(0,0,0,.38))}" +
    ".jsc-shade{position:absolute;inset:0;background:#08080a;opacity:var(--jsc-s,0)}" +
    ".jsc-bar{display:flex;justify-content:center;align-items:center;gap:clamp(12px,2vw,20px);padding:clamp(10px,2vw,20px) 0 clamp(18px,3vw,32px);position:relative;z-index:2}" +
    ".jsc-btn{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;padding:0;cursor:pointer;color:var(--color-fg);border:1px solid var(--color-line);background:rgba(12,12,14,.6);transition:border-color .2s,transform .2s}" +
    ".jsc-btn:hover:not(:disabled){border-color:color-mix(in oklab,var(--color-copper) 60%,var(--color-line));transform:translateY(-1px)}" +
    ".jsc-btn:disabled{opacity:.3;cursor:default}.jsc-btn svg{width:20px;height:20px}" +
    ".jsc-count{min-width:4.5em;text-align:center;font-size:.875rem;font-variant-numeric:tabular-nums;color:var(--color-muted)}.jsc-count b{color:var(--color-fg);font-weight:600}" +
    ".jsc-btn:focus-visible{outline:2px solid var(--color-copper);outline-offset:3px}" +
    ".jsc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}";

  function initGallery(host, spreads, opts) {
    var n = spreads.length;
    var start = clamp(opts.initialIndex || 0, 0, n - 1);
    var autoPlay = opts.autoPlay === undefined ? 3500 : opts.autoPlay;
    var style = document.createElement("style");
    style.textContent = JSC_CSS;
    document.head.appendChild(style);

    var root = document.createElement("div");
    root.className = "jsc-root";
    root.style.height = opts.height;
    root.tabIndex = 0;
    root.setAttribute("role", "region");
    root.setAttribute("aria-roledescription", "карусель");
    root.setAttribute("aria-label", opts.label);

    function sheet(s) {
      return '<div class="jsc-sheet"><img class="jsc-bg" src="' + s.image + '" alt="" draggable="false" decoding="async" style="max-width:none' + (s.imagePosition ? ";object-position:" + s.imagePosition : "") + '" /></div>';
    }
    var scene = spreads.map(function (s, i) {
      return (
        '<div class="jsc-item" data-i="' + i + '" role="group" aria-roledescription="разворот" aria-label="' + esc(s.label + ", " + (i + 1) + " из " + n) + '">' +
        ["l", "r"].map(function (side) {
          return '<div class="jsc-page" data-side="' + side + '">' + sheet(s) + '<div class="jsc-gutter"></div><div class="jsc-shade"></div></div>';
        }).join("") +
        "</div>"
      );
    }).join("");
    root.innerHTML =
      '<div class="jsc-stage"><div class="jsc-floor" aria-hidden="true"></div><div class="jsc-view"><div class="jsc-scene">' + scene + "</div></div></div>" +
      '<div class="jsc-bar">' +
      '<button type="button" class="jsc-btn" data-dir="-1" aria-label="Предыдущее фото">' + icon("chevronLeft") + "</button>" +
      '<span class="jsc-count" aria-hidden="true"><b>1</b> / ' + n + "</span>" +
      '<button type="button" class="jsc-btn" data-dir="1" aria-label="Следующее фото">' + icon("chevronRight") + "</button>" +
      "</div>" +
      '<p class="jsc-sr" aria-live="polite"></p>';
    host.appendChild(root);

    var stage = $(".jsc-stage", root);
    var items = $$(".jsc-item", root);
    var pages = $$(".jsc-page", root);
    var prevBtn = $('[data-dir="-1"]', root);
    var nextBtn = $('[data-dir="1"]', root);
    var countB = $(".jsc-count b", root);
    var live = $("p.jsc-sr", root);

    var width = 0, pos = start, target = start, tween = null, raf = 0, drag = null, touched = false;
    var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Ring: positions are unbounded numbers, each spread sits at its shortest signed distance.
    function mod(x) { return ((x % n) + n) % n; }
    function wrap(x) { var m = mod(x); return m > n / 2 ? m - n : m; }

    function paint() {
      if (!width) return;
      for (var i = 0; i < items.length; i++) {
        var el = items[i];
        var d = wrap(i - pos);
        var q = poseFor(d, width);
        // Fade the spread that is crossing from one stack to the other at the back of the ring.
        var fade = n > 2 ? clamp((n / 2 - Math.abs(d)) * 1.5, 0, 1) : 1;
        var op = Math.min(q.opacity, fade);
        if (q.hidden || op <= 0) { el.style.visibility = "hidden"; continue; }
        el.style.visibility = "visible";
        el.style.opacity = String(op);
        el.style.transform = "translate3d(" + q.x.toFixed(2) + "px,0," + q.z.toFixed(2) + "px)";
        var l = pages[i * 2], r = pages[i * 2 + 1];
        l.style.transform = "rotateY(" + q.left.toFixed(2) + "deg)";
        l.style.setProperty("--jsc-s", q.shadeLeft.toFixed(3));
        r.style.transform = "rotateY(" + q.right.toFixed(2) + "deg)";
        r.style.setProperty("--jsc-s", q.shadeRight.toFixed(3));
      }
    }
    function frame(t) {
      raf = 0;
      if (tween) {
        var k = tween.dur > 0 ? clamp((t - tween.t0) / tween.dur, 0, 1) : 1;
        pos = tween.from + (tween.to - tween.from) * tween.ease(k);
        if (k >= 1) tween = null;
      }
      paint();
      if (tween) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    function setIndex(i) {
      target = i;
      var k = mod(i);
      countB.textContent = String(k + 1);
      items.forEach(function (el, j) { el.setAttribute("aria-hidden", String(j !== k)); });
      live.textContent = spreads[k].label + ", " + (k + 1) + " из " + n;
    }
    function go(to, ease) {
      var next = Math.round(to);
      if (next !== target) setIndex(next);
      var dur = reduced ? 0 : durationFor(Math.abs(next - pos));
      tween = { from: pos, to: next, t0: performance.now(), dur: dur, ease: ease || easeInOut };
      kick();
    }
    setIndex(start);

    new ResizeObserver(function (entries) {
      var cr = entries[0].contentRect;
      width = spreadWidth(cr.width, cr.height);
      root.style.setProperty("--jsc-w", width + "px");
      root.style.setProperty("--jsc-h", Math.round(width / spreadAspect(cr.width, cr.height)) + "px");
      paint();
    }).observe(stage);

    if (autoPlay && !reduced && n > 1) {
      var visible = true;
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(root);
      setInterval(function () {
        if (touched || !visible || document.hidden || drag) return;
        go(target + 1);
      }, autoPlay);
    }

    prevBtn.addEventListener("click", function () { touched = true; go(target - 1); });
    nextBtn.addEventListener("click", function () { touched = true; go(target + 1); });

    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      touched = true;
      tween = null;
      drag = { id: e.pointerId, x: e.clientX, from: pos, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: false };
    });
    stage.addEventListener("pointermove", function (e) {
      var d = drag;
      if (!d || d.id !== e.pointerId || !width) return;
      var dx = e.clientX - d.x;
      if (!d.moved && Math.abs(dx) > 6) {
        d.moved = true;
        stage.setAttribute("data-drag", "");
        stage.setPointerCapture(e.pointerId);
      }
      if (!d.moved) return;
      var dt = Math.max(1, e.timeStamp - d.lastT);
      d.v = d.v * 0.6 + (-(e.clientX - d.lastX) / (width * 0.42) / (dt / 1000)) * 0.4;
      d.lastX = e.clientX;
      d.lastT = e.timeStamp;
      pos = d.from - dx / (width * 0.42);
      kick();
    });
    function up(e) {
      var d = drag;
      if (!d || d.id !== e.pointerId) return;
      drag = null;
      stage.removeAttribute("data-drag");
      if (d.moved) { go(Math.round(pos + clamp(d.v * 0.18, -1.5, 1.5)), easeOut); return; }
      var hit = e.target.closest && e.target.closest("[data-i]");
      go(hit ? target + wrap(Number(hit.getAttribute("data-i")) - target) : target);
    }
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);

    root.addEventListener("keydown", function (e) {
      if (e.target !== root) return;
      var map = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 };
      if (e.key in map) go(target + map[e.key]);
      else if (e.key === "Home") go(target + wrap(0 - target));
      else if (e.key === "End") go(target + wrap(n - 1 - target));
      else return;
      e.preventDefault();
      touched = true;
    });

    var wacc = 0, wat = 0;
    stage.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      wacc += e.deltaX;
      if (Math.abs(wacc) < 40 || e.timeStamp - wat < 320) return;
      touched = true;
      wat = e.timeStamp;
      go(target + (wacc > 0 ? 1 : -1));
      wacc = 0;
    }, { passive: true });
  }

  // ───────────────────────── Boot ─────────────────────────
  fillStatic();
  initHeader();
  initAurora();
  initOffers();
  initServices();
  initAdvantages();
  initReviews();
  initForm();
  initGallery($("#gallery"), photoSpreads, { label: "Фотографии сервиса", height: "clamp(380px, 68vh, 680px)", initialIndex: 1 });
})();
