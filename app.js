/* Команд-борд: поиск, фильтры, копирование команд из commands.js */
(function () {
  "use strict";

  var DATA = window.COMMANDS_BOARD_DATA || { commands: [], recipes: [], categories: [], meta: {} };
  var CATS = DATA.categories || [];
  var CMDS = DATA.commands || [];
  var RECIPES = DATA.recipes || [];

  var LS_FAV = "cb-favorites";
  var LS_THEME = "cb-theme";

  var state = {
    query: "",
    category: "all",
    module: "all",
    shell: "all",
    favOnly: false,
    hideChat: false
  };

  var favorites = loadFavorites();

  /* ---------- helpers ---------- */

  function loadFavorites() {
    try {
      var raw = localStorage.getItem(LS_FAV);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(LS_FAV, JSON.stringify(favorites));
    } catch (e) { /* приватный режим — просто не сохраняем */ }
  }

  function isFavorite(id) {
    return favorites.indexOf(id) !== -1;
  }

  function toggleFavorite(id) {
    var i = favorites.indexOf(id);
    if (i === -1) favorites.push(id);
    else favorites.splice(i, 1);
    saveFavorites();
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Экранирует HTML и подсвечивает плейсхолдеры вида <ТОКЕН>. */
  function renderCmd(text) {
    var safe = esc(text);
    return safe.replace(/&lt;([^&<>]{1,60}?)&gt;/g, '<span class="ph" title="Замените на своё значение">&lt;$1&gt;</span>');
  }

  function copyText(text) {
    return new Promise(function (resolve, reject) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(resolve, function () {
          legacyCopy(text) ? resolve() : reject();
        });
      } else {
        legacyCopy(text) ? resolve() : reject();
      }
    });
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 1600);
  }

  function catById(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
    return null;
  }

  var SHELL_LABELS = { powershell: "PowerShell", cmd: "CMD", gitbash: "Git Bash" };

  /* ---------- filtering ---------- */

  function matchesQuery(c, q) {
    if (!q) return true;
    var hay = [c.cmd, c.purpose, c.context, c.module, c.lesson, (c.tags || []).join(" ")]
      .join(" ").toLowerCase();
    return q.split(/\s+/).every(function (word) { return hay.indexOf(word) !== -1; });
  }

  function visibleCommands() {
    var q = state.query.trim().toLowerCase();
    return CMDS.filter(function (c) {
      if (state.hideChat && c.notTerminal) return false;
      if (state.favOnly && !isFavorite(c.id)) return false;
      if (state.category !== "all" && c.category !== state.category) return false;
      if (state.module !== "all" && c.module !== state.module) return false;
      if (state.shell !== "all") {
        var shells = c.shells || [];
        if (shells.length === 0) return false;
        if (shells.indexOf(state.shell) === -1) return false;
      }
      return matchesQuery(c, q);
    });
  }

  /* ---------- rendering ---------- */

  function renderSidebar() {
    var catList = document.getElementById("catList");
    var html = '<li data-cat="all" class="' + (state.category === "all" ? "active" : "") + '">' +
      '<span>📋</span><span>Все</span><span class="cat-count">' + CMDS.length + "</span></li>";
    CATS.forEach(function (cat) {
      var n = CMDS.filter(function (c) { return c.category === cat.id; }).length;
      html += '<li data-cat="' + esc(cat.id) + '" class="' + (state.category === cat.id ? "active" : "") + '" title="' + esc(cat.description || "") + '">' +
        "<span>" + esc(cat.icon || "•") + "</span><span>" + esc(cat.title) + '</span><span class="cat-count">' + n + "</span></li>";
    });
    catList.innerHTML = html;

    var modules = [];
    CMDS.forEach(function (c) { if (c.module && modules.indexOf(c.module) === -1) modules.push(c.module); });
    modules.sort();
    var mHtml = '<span class="chip ' + (state.module === "all" ? "active" : "") + '" data-module="all">Все</span>';
    modules.forEach(function (m) {
      mHtml += '<span class="chip ' + (state.module === m ? "active" : "") + '" data-module="' + esc(m) + '">' + esc(m) + "</span>";
    });
    document.getElementById("moduleList").innerHTML = mHtml;

    var sHtml = '<span class="chip ' + (state.shell === "all" ? "active" : "") + '" data-shell="all">Любая</span>';
    ["powershell", "cmd", "gitbash"].forEach(function (s) {
      sHtml += '<span class="chip ' + (state.shell === s ? "active" : "") + '" data-shell="' + s + '">' + SHELL_LABELS[s] + "</span>";
    });
    document.getElementById("shellList").innerHTML = sHtml;

    document.getElementById("metaNote").textContent =
      "Обновлено: " + (DATA.meta.updated || "—") + ". Источник: " + (DATA.meta.source || "конспекты курса") + ".";
  }

  function commandCard(c) {
    var cat = catById(c.category);
    var badges = [];
    if (c.module) badges.push('<span class="badge module">' + esc(c.module) + "</span>");
    if (c.lesson) badges.push('<span class="badge">' + esc(c.lesson) + "</span>");
    (c.shells || []).forEach(function (s) {
      if (SHELL_LABELS[s]) badges.push('<span class="badge">' + SHELL_LABELS[s] + "</span>");
    });
    if (c.notTerminal) badges.push('<span class="badge warn">не терминал — чат/настройки</span>');

    var warnings = (c.warnings || []).map(function (w) {
      return '<span class="badge warn" title="' + esc(w) + '">⚠ ' + esc(w.length > 70 ? w.slice(0, 70) + "…" : w) + "</span>";
    }).join("");

    var cmdHtml = c.keys
      ? '<span class="key-badge">' + esc(c.cmd) + "</span>"
      : '<code class="cmd-text" data-copy-text="' + esc(c.cmd) + '" title="Клик — скопировать">' + renderCmd(c.cmd) + "</code>";

    return '<article class="cmd-card" data-id="' + esc(c.id) + '">' +
      '<div class="cmd-row">' + cmdHtml +
      (c.keys ? "" : '<button class="copy-btn" data-copy-id="' + esc(c.id) + '">Копировать</button>') +
      '<button class="fav-btn ' + (isFavorite(c.id) ? "active" : "") + '" data-fav="' + esc(c.id) + '" title="В избранное">' + (isFavorite(c.id) ? "★" : "☆") + "</button>" +
      "</div>" +
      '<p class="purpose">' + esc(c.purpose || "") + "</p>" +
      '<div class="meta">' + badges.join("") + warnings +
      (cat ? '<span class="badge">' + esc(cat.icon) + " " + esc(cat.title) + "</span>" : "") +
      "</div>" +
      "</article>";
  }

  function recipeCard(r) {
    var steps = (r.steps || []).map(function (s, i) {
      return '<li><span class="step-num">' + (i + 1) + '</span><div class="step-body">' +
        '<code class="step-cmd" data-copy-text="' + esc(s.cmd) + '" title="Клик — скопировать">' + renderCmd(s.cmd) + "</code>" +
        (s.note ? '<div class="step-note">' + esc(s.note) + "</div>" : "") +
        "</div></li>";
    }).join("");

    var warnings = (r.warnings || []).map(function (w) {
      return '<div class="step-note">⚠ ' + esc(w) + "</div>";
    }).join("");

    var allText = (r.steps || []).map(function (s) { return s.cmd; }).join("\n");

    return '<article class="recipe-card" data-id="' + esc(r.id) + '">' +
      "<h3>" + esc(r.title) + "</h3>" +
      '<p class="recipe-purpose">' + esc(r.purpose || "") + "</p>" +
      '<ol class="recipe-steps">' + steps + "</ol>" +
      warnings +
      '<div class="recipe-actions">' +
      '<button class="btn btn-primary" data-copy-all="' + esc(allText) + '">Копировать всё</button>' +
      '<span class="badge">' + esc(r.module || "") + "</span>" +
      '<span class="badge">' + esc(r.lesson || "") + "</span>" +
      "</div></article>";
  }

  function render() {
    var list = document.getElementById("cmdList");
    var items = visibleCommands();
    list.innerHTML = items.map(commandCard).join("");
    document.getElementById("emptyState").hidden = items.length > 0;
    document.getElementById("counter").textContent = "найдено: " + items.length;
    document.getElementById("cmdHint").textContent = items.length + " из " + CMDS.length;

    var recipes = RECIPES.filter(function (r) {
      if (state.hideChat) return true;
      return matchesQuery(r, state.query.trim().toLowerCase()) ||
        (r.steps || []).some(function (s) { return matchesQuery({ cmd: s.cmd, purpose: s.note || "", context: "", tags: [] }, state.query.trim().toLowerCase()); });
    });
    var rSection = document.getElementById("recipesSection");
    rSection.hidden = recipes.length === 0;
    document.getElementById("recipeList").innerHTML = recipes.map(recipeCard).join("");
  }

  /* ---------- events ---------- */

  function onClick(e) {
    var t = e.target;

    var catLi = t.closest ? t.closest("li[data-cat]") : null;
    if (catLi) {
      state.category = catLi.getAttribute("data-cat");
      renderSidebar();
      render();
      return;
    }

    var chip = t.closest ? t.closest(".chip[data-module], .chip[data-shell]") : null;
    if (chip) {
      if (chip.hasAttribute("data-module")) state.module = chip.getAttribute("data-module");
      else state.shell = chip.getAttribute("data-shell");
      renderSidebar();
      render();
      return;
    }

    var favBtn = t.closest ? t.closest("[data-fav]") : null;
    if (favBtn) {
      toggleFavorite(favBtn.getAttribute("data-fav"));
      render();
      return;
    }

    var copyEl = t.closest ? t.closest("[data-copy-text], [data-copy-id], [data-copy-all]") : null;
    if (copyEl) {
      var text = "";
      if (copyEl.hasAttribute("data-copy-text")) {
        text = copyEl.getAttribute("data-copy-text");
      } else if (copyEl.hasAttribute("data-copy-id")) {
        var id = copyEl.getAttribute("data-copy-id");
        var cmd = CMDS.filter(function (c) { return c.id === id; })[0];
        text = cmd ? cmd.cmd : "";
      } else {
        text = copyEl.getAttribute("data-copy-all");
      }
      if (!text) return;
      copyText(text).then(function () {
        toast("Скопировано: " + (text.length > 48 ? text.slice(0, 48) + "…" : text));
        if (copyEl.classList.contains("copy-btn")) {
          copyEl.classList.add("copied");
          copyEl.textContent = "Скопировано ✓";
          setTimeout(function () {
            copyEl.classList.remove("copied");
            copyEl.textContent = "Копировать";
          }, 1200);
        }
      }, function () {
        toast("Не удалось скопировать — выделите текст вручную");
      });
    }
  }

  function onKeydown(e) {
    var search = document.getElementById("search");
    if (e.key === "/" && document.activeElement !== search) {
      e.preventDefault();
      search.focus();
      search.select();
      return;
    }
    if (e.key === "Escape" && document.activeElement === search) {
      search.value = "";
      state.query = "";
      render();
      search.blur();
      return;
    }
    if (e.key === "Enter" && document.activeElement === search) {
      var items = visibleCommands();
      if (items.length) {
        copyText(items[0].cmd).then(function () {
          toast("Скопировано: " + items[0].cmd);
        });
      }
    }
  }

  function onSearchInput(e) {
    state.query = e.target.value;
    render();
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(LS_THEME); } catch (e) {}
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved || (prefersDark ? "dark" : "light");
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem(LS_THEME, theme); } catch (e) {}
  }

  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  /* ---------- init ---------- */

  function init() {
    document.getElementById("appTitle").textContent = DATA.meta.title || "Команд-борд";
    document.getElementById("appSubtitle").textContent = DATA.meta.subtitle || "";
    document.title = (DATA.meta.title || "Команд-борд") + " — команды Windows";

    initTheme();
    renderSidebar();
    render();

    document.getElementById("search").addEventListener("input", onSearchInput);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeydown);
    document.getElementById("themeBtn").addEventListener("click", toggleTheme);

    document.getElementById("favOnly").addEventListener("change", function (e) {
      state.favOnly = e.target.checked;
      render();
    });
    document.getElementById("hideChat").addEventListener("change", function (e) {
      state.hideChat = e.target.checked;
      render();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
