(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];
  var SKILLS = window.SKILLS || [];

  var CATEGORY_LABELS = {
    fullstack: "Full-stack",
    frontend: "Frontend",
    backend: "Backend",
    java: "Java",
  };

  // Small DOM helper: el("a", { href: "#", class: "x" }, [children or text])
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] === undefined || attrs[k] === null || attrs[k] === false) return;
        if (k === "class") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  var ICONS = {
    github:
      '<svg viewBox="0 0 24 24" aria-hidden="true" class="icon-fill"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    lock:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  };

  function iconLink(href, label, icon) {
    var a = el("a", { class: "icon-link", href: href, target: "_blank", rel: "noopener" });
    a.innerHTML = ICONS[icon];
    a.appendChild(document.createTextNode(label));
    return a;
  }

  /* ---------- Site text from config ---------- */
  document.querySelectorAll("[data-site]").forEach(function (node) {
    var v = SITE[node.getAttribute("data-site")];
    if (v) node.textContent = v;
  });
  if (SITE.github) {
    document.querySelectorAll('[data-link="github"]').forEach(function (a) {
      a.href = "https://github.com/" + SITE.github;
    });
  }
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Contact buttons ---------- */
  var contact = document.getElementById("contact-actions");
  if (SITE.email) {
    contact.prepend(el("a", { class: "btn btn-primary", href: "mailto:" + SITE.email, text: "Email me" }));
    contact.querySelector('[data-link="github"]').className = "btn btn-ghost";
  }
  if (SITE.linkedin) {
    contact.appendChild(
      el("a", { class: "btn btn-ghost", href: SITE.linkedin, target: "_blank", rel: "noopener", text: "LinkedIn" })
    );
  }

  /* ---------- Projects ---------- */
  var grid = document.getElementById("projects-grid");
  var empty = document.getElementById("projects-empty");

  function projectCard(p) {
    var links = el("div", { class: "card-links" });
    if (p.live) links.appendChild(iconLink(p.live, "Live demo", "external"));
    if (p.repo) links.appendChild(iconLink(p.repo, "Code", "github"));
    if (!p.repo) {
      var priv = el("span", { class: "icon-link is-muted" });
      priv.innerHTML = ICONS.lock;
      priv.appendChild(document.createTextNode("Private repository"));
      links.appendChild(priv);
    }

    return el("article", { class: "card project-card reveal" + (p.featured ? " is-featured" : ""), "data-category": p.category }, [
      el("div", { class: "card-top" }, [
        el("span", { class: "chip chip-cat", text: CATEGORY_LABELS[p.category] || p.category }),
        p.note ? el("span", { class: "card-note", text: p.note }) : null,
      ]),
      el("h3", { text: p.title }),
      el("p", { class: "card-summary", text: p.summary }),
      el("ul", { class: "tags", "aria-label": "Technologies" }, (p.tags || []).map(function (t) {
        return el("li", { text: t });
      })),
      links,
    ]);
  }

  // Featured first, then the rest in file order.
  PROJECTS.slice()
    .sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); })
    .forEach(function (p) { grid.appendChild(projectCard(p)); });

  document.getElementById("stat-projects").textContent = PROJECTS.length;
  var techCount = {};
  PROJECTS.forEach(function (p) { (p.tags || []).forEach(function (t) { techCount[t] = 1; }); });
  SKILLS.forEach(function (s) { s.items.forEach(function (t) { techCount[t] = 1; }); });
  document.getElementById("stat-tech").textContent = Object.keys(techCount).length + "+";

  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var shown = 0;
      grid.querySelectorAll(".project-card").forEach(function (card) {
        var match = f === "all" || card.getAttribute("data-category") === f;
        card.hidden = !match;
        if (match) { shown++; card.classList.add("is-visible"); }
      });
      empty.hidden = shown > 0;
    });
  });

  /* ---------- Skills ---------- */
  var skillsGrid = document.getElementById("skills-grid");
  SKILLS.forEach(function (s) {
    skillsGrid.appendChild(
      el("div", { class: "card skill-card reveal" }, [
        el("h3", { text: s.group }),
        el("ul", { class: "tags" }, s.items.map(function (t) { return el("li", { text: t }); })),
      ])
    );
  });

  /* ---------- Live GitHub repos ---------- */
  var repoGrid = document.getElementById("repo-grid");
  var CACHE_KEY = "gh-repos-" + SITE.github;
  var CACHE_MS = 60 * 60 * 1000;

  function timeAgo(iso) {
    var days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (days < 1) return "today";
    if (days < 30) return days + (days === 1 ? " day ago" : " days ago");
    var months = Math.floor(days / 30);
    if (months < 12) return months + (months === 1 ? " month ago" : " months ago");
    var years = Math.floor(months / 12);
    return years + (years === 1 ? " year ago" : " years ago");
  }

  function renderRepos(repos) {
    repoGrid.innerHTML = "";
    var list = repos
      .filter(function (r) { return !r.fork && r.name.toLowerCase() !== SITE.github.toLowerCase(); })
      .slice(0, 6);
    if (!list.length) {
      repoGrid.appendChild(el("p", { class: "muted", text: "No public repositories to show yet." }));
      return;
    }
    list.forEach(function (r) {
      var meta = el("div", { class: "repo-meta" }, [
        r.language ? el("span", { class: "lang" }, [el("i", { class: "lang-dot", "aria-hidden": "true" }), r.language]) : null,
        el("span", { text: "Updated " + timeAgo(r.pushed_at || r.updated_at) }),
      ]);
      if (r.stargazers_count) {
        var star = el("span", { class: "stars" });
        star.innerHTML = ICONS.star;
        star.appendChild(document.createTextNode(String(r.stargazers_count)));
        meta.appendChild(star);
      }
      repoGrid.appendChild(
        el("a", { class: "card repo-card", href: r.html_url, target: "_blank", rel: "noopener" }, [
          el("h3", { text: r.name.replace(/[-_]/g, " ") }),
          el("p", { class: "card-summary", text: r.description || "No description yet." }),
          meta,
        ])
      );
    });
    repoGrid.appendChild(
      el("a", { class: "btn btn-ghost repo-more", href: "https://github.com/" + SITE.github + "?tab=repositories", target: "_blank", rel: "noopener", text: "View all repositories →" })
    );
  }

  function repoError() {
    repoGrid.innerHTML = "";
    repoGrid.appendChild(
      el("p", { class: "muted" }, [
        "Couldn't load repositories right now. ",
        el("a", { href: "https://github.com/" + SITE.github, target: "_blank", rel: "noopener", text: "See them on GitHub" }),
        ".",
      ])
    );
  }

  function loadRepos() {
    if (!SITE.github) return repoError();
    try {
      var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.t < CACHE_MS) {
        renderRepos(cached.repos);
        document.getElementById("stat-repos").textContent = cached.count;
        return;
      }
    } catch (e) { /* ignore bad cache */ }

    fetch("https://api.github.com/users/" + encodeURIComponent(SITE.github) + "/repos?per_page=100&sort=pushed")
      .then(function (res) {
        if (!res.ok) throw new Error("GitHub " + res.status);
        return res.json();
      })
      .then(function (repos) {
        renderRepos(repos);
        document.getElementById("stat-repos").textContent = repos.length;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), repos: repos, count: repos.length }));
        } catch (e) { /* storage full or disabled */ }
      })
      .catch(repoError);
  }
  loadRepos();

  /* ---------- Theme toggle ---------- */
  document.querySelector(".theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("is-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  /* ---------- Active nav link + header shadow ---------- */
  var header = document.querySelector(".site-header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    var navMap = {};
    links.querySelectorAll('a[href^="#"]').forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && navMap[e.target.id]) {
          Object.keys(navMap).forEach(function (k) { navMap[k].classList.remove("is-current"); });
          navMap[e.target.id].classList.add("is-current");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { sectionObs.observe(s); });

    /* Reveal on scroll */
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (n) { revealObs.observe(n); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("is-visible"); });
  }
})();
