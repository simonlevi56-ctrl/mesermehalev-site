(function () {
  var SITE = window.SITE || {};
  var all = [];

  var WA_ICON =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3z"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function idOf(m) {
    return "m-" + (m.id || m.date);
  }

  function parseDate(d) {
    var p = d.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2], 12);
  }

  function formatDate(d) {
    var dt = parseDate(d);
    var greg = "";
    var heb = "";
    try {
      greg = new Intl.DateTimeFormat("he-IL", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(dt);
      heb = new Intl.DateTimeFormat("he-IL-u-ca-hebrew", { day: "numeric", month: "long", year: "numeric" }).format(dt);
    } catch (e) {
      greg = d;
    }
    return heb ? heb + " · " + greg : greg;
  }

  // Formattazione stile WhatsApp: *grassetto*, _corsivo_, ~barrato~
  function waFormat(h) {
    return h
      .replace(/(^|[\s(])\*([^*\n]+)\*(?=$|[\s.,!?:;)])/g, "$1<strong>$2</strong>")
      .replace(/(^|[\s(])_([^_\n]+)_(?=$|[\s.,!?:;)])/g, "$1<em>$2</em>")
      .replace(/(^|[\s(])~([^~\n]+)~(?=$|[\s.,!?:;)])/g, "$1<s>$2</s>");
  }

  function paragraphs(text) {
    return String(text)
      .trim()
      .split(/\n\s*\n/)
      .map(function (p) {
        return "<p>" + waFormat(esc(p.trim())).replace(/\n/g, "<br>") + "</p>";
      })
      .join("");
  }

  function linkFor(m) {
    return location.origin + "/messages.html#" + idOf(m);
  }

  function shareText(m) {
    return (m.title ? "*" + m.title + "*\n\n" : "") + String(m.text).trim() + "\n\n" + linkFor(m);
  }

  function cardHTML(m, opts) {
    opts = opts || {};
    var t = opts.big ? "h2" : "h3";
    return (
      '<article class="card' + (opts.big ? " big" : "") + '" id="' + (opts.noId ? "" : idOf(m)) + '">' +
      (opts.label ? '<span class="label">' + esc(opts.label) + "</span>" : "") +
      '<div class="date">' + esc(formatDate(m.date)) + "</div>" +
      (m.title ? "<" + t + ">" + esc(m.title) + "</" + t + ">" : "") +
      '<div class="text">' + paragraphs(m.text) + "</div>" +
      '<div class="actions">' +
      '<a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=' +
      encodeURIComponent(shareText(m)) + '">' + WA_ICON + "שתפו בוואטסאפ</a>" +
      '<button class="btn" type="button" data-copy="' + esc(idOf(m)) + '">העתיקו קישור</button>' +
      "</div></article>"
    );
  }

  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (!b) return;
    var url = location.origin + "/messages.html#" + b.getAttribute("data-copy");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { toast("הקישור הועתק"); });
    } else {
      prompt("העתיקו את הקישור:", url);
    }
  });

  // WhatsApp group buttons
  document.querySelectorAll("[data-join]").forEach(function (el) {
    if (SITE.whatsappGroup) {
      el.href = SITE.whatsappGroup;
    } else {
      el.style.display = "none";
    }
  });
  if (!SITE.whatsappGroup) {
    var js = document.getElementById("join");
    if (js) js.querySelector(".no-link").hidden = false;
  }

  function renderAll() {
    // Home page
    var today = document.getElementById("today");
    if (today) {
      today.innerHTML = all.length
        ? cardHTML(all[0], { big: true, label: "המסר האחרון", noId: true })
        : '<div class="card"><p class="empty">בקרוב יעלו כאן המסרים.</p></div>';
    }
    var recent = document.getElementById("recent");
    if (recent) {
      var rest = all.slice(1, 4);
      if (rest.length) {
        recent.innerHTML = rest.map(function (m) { return cardHTML(m, { noId: true }); }).join("");
      } else {
        recent.closest("section").hidden = true;
      }
    }

    // Archive page
    var list = document.getElementById("archive");
    if (list) {
      var input = document.getElementById("search");
      var render = function () {
        var q = (input.value || "").trim();
        var items = q
          ? all.filter(function (m) { return (m.title + " " + m.text).indexOf(q) !== -1; })
          : all;
        list.innerHTML = items.length
          ? items.map(function (m) { return cardHTML(m); }).join("")
          : '<p class="empty">לא נמצאו מסרים.</p>';
      };
      input.addEventListener("input", render);
      render();
      if (location.hash) {
        var target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    }

    var count = document.getElementById("count");
    if (count) count.textContent = all.length;
  }

  fetch("/messages.json?v=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      all = (data || []).slice().sort(function (a, b) {
        if (a.date !== b.date) return a.date < b.date ? 1 : -1;
        return (a.id || "") < (b.id || "") ? 1 : -1;
      });
      renderAll();
    })
    .catch(function () { renderAll(); });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
