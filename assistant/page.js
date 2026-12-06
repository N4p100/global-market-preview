/* Global assistant as a page of the site (5 Dec 2026). The address keeps the search (?s=…&v=…), so a search
   opened from the corner panel continues here, and this page's link can be sent as it is. */
(function () {
  "use strict";
  var me = document.currentScript;
  var ORIGIN = ((me && me.dataset.origin) || "http://localhost:3200").replace(/\/$/, "");
  var page = document.querySelector(".agent-page"), frame = document.getElementById("agentFrame");
  // No photo under the header here: it is solid from the start, like every page without a hero.
  var head = document.getElementById("head"); if (head) head.classList.add("is-solid", "is-fixed-solid");
  var ka = (document.documentElement.lang || "ka").indexOf("ka") === 0;
  function src() {
    var here = new URLSearchParams(location.search);
    var q = new URLSearchParams({ layout: "page", lang: ka ? "ka" : "en", theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light" });
    q.set("site", new URL("./", location.href).href); // the chat links answers to this site's pages
    ["s", "v", "q", "budget", "year", "go"].forEach(function (k) { if (here.get(k)) q.set(k, here.get(k)); });
    return ORIGIN + "/assistant?" + q.toString();
  }
  function load() { page.classList.remove("is-ready"); frame.src = src(); }
  addEventListener("message", function (e) {
    if (e.origin !== ORIGIN || !e.data) return;
    if (e.data.type === "gma-ready") page.classList.add("is-ready");
    if (e.data.type === "gma-url") {
      var q = new URLSearchParams(String(e.data.search || "")), keep = new URLSearchParams();
      ["s", "v"].forEach(function (k) { if (q.get(k)) keep.set(k, q.get(k)); });
      var next = location.pathname + (keep.toString() ? "?" + keep.toString() : "");
      if (next !== location.pathname + location.search) history.replaceState(history.state, "", next);
    }
  });
  // If the agent does not answer, say so and offer it on its own address.
  frame.addEventListener("load", function () {
    setTimeout(function () {
      if (page.classList.contains("is-ready")) return;
      page.querySelector(".agent-wait").innerHTML = '<span>ასისტენტი ვერ ჩაიტვირთა. <a href="' + src() + '">გახსენით ცალკე</a></span>';
    }, 6000);
  });
  // The header's menu and light/dark switch were never wired on this page (6 Dec 2026: the switch did nothing,
  // so a dark site stayed dark here). The switch now repaints the agent in place: the conversation stays.
  if (window.V8 && V8.initChrome) V8.initChrome();
  new MutationObserver(function () {
    if (frame.contentWindow) frame.contentWindow.postMessage({ type: "gma-theme", theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light" }, ORIGIN);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  load();
})();
