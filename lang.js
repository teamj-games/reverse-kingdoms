// 언어 고르기 (index.html, privacy.html 공통). 주소의 ?l= → 전에 고른 언어 → 브라우저 언어 순서
(function () {
  const LANGS = { ko: "한국어", en: "English", zh_CN: "简体中文", zh_TW: "繁體中文", ja: "日本語" };
  const nav = (navigator.language || "ko").toLowerCase();
  let saved = "";
  try { saved = localStorage.getItem("rk_lang") || ""; } catch (e) {}
  const asked = new URLSearchParams(location.search).get("l") || "";
  const auto = nav.startsWith("ko") ? "ko" : nav.startsWith("ja") ? "ja"
    : nav.startsWith("zh") ? (/(tw|hk|mo|hant)/.test(nav) ? "zh_TW" : "zh_CN") : "en";
  const has = (l) => Object.prototype.hasOwnProperty.call(LANGS, l);
  const bar = document.getElementById("langs");
  function show(l) {
    document.documentElement.lang = l.replace("_", "-");
    document.querySelectorAll("[data-l]").forEach((x) => { x.hidden = x.dataset.l !== l; });
    bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.to === l)));
    document.querySelectorAll("a[data-keep]").forEach((a) => { a.href = a.dataset.keep + "?l=" + l; });
    const t = document.querySelector('[data-l="' + l + '"][data-title]');
    if (t) document.title = t.dataset.title;
  }
  for (const l in LANGS) {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = LANGS[l]; b.lang = l.replace("_", "-"); b.dataset.to = l;
    b.onclick = () => {
      try { localStorage.setItem("rk_lang", l); } catch (e) {}
      history.replaceState(null, "", "?l=" + l);
      show(l);
    };
    bar.appendChild(b);
  }
  show(has(asked) ? asked : has(saved) ? saved : auto);
})();