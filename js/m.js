/* Global Auto family — phone tab bar: Main · Market · Agent · Auction · Menu (26 Nov 2026).
   Not on pages with their own bottom action bar (a car, a lot). */
(function () {
  "use strict";
  if (document.querySelector(".mbar, .lotbar")) return;
  var base = window.GM_BASE || window.V8_BASE || "";
  var path = location.pathname;
  var MARK = (document.querySelector(".logo svg path:last-child") || {}).getAttribute ? document.querySelector(".logo svg path:last-child").getAttribute("d") : "";
  var ic = function (d) { return '<svg viewBox="0 0 24 24" class="ic" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>"; };
  /* One family, one tab bar (26 Nov): Main (import) · Market · Agent · Auction · Menu, the same on every page. */
  var SEC = /\/glob\//.test(path) ? "import" : /\/auction\//.test(path) ? "auction" : /\/assistant\.html$/.test(path) ? "agent" : "market";
  var tabs = [
    { href: base + "glob/index.html", label: "მთავარი", on: SEC === "import", icon: ic('<path d="M3 17.5c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0"/><path d="M5 14.5 4 9.5h16l-1 5"/><path d="M8 9.5V6h8v3.5"/>') },
    { href: base + "index.html", label: "მარკეტი", on: SEC === "market", icon: ic('<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>') },
    { agent: true, label: "Global AI" },
    { href: base + "auction/index.html", label: "აუქციონი", on: SEC === "auction", icon: ic('<path d="m14 4 6 6"/><path d="m11.5 6.5 6 6"/><path d="M12.8 5.2 7.2 10.8M16.8 9.2l-5.6 5.6"/><path d="m9 13-6 6"/><path d="M13 21h8"/>') },
    { menu: true, label: "მენიუ", icon: ic('<path d="M4 7h16M4 12h16M4 17h16"/>') },
  ];
  var bar = document.createElement("nav"); bar.className = "tabbar"; bar.setAttribute("aria-label", "მთავარი ნავიგაცია");
  bar.innerHTML = tabs.map(function (t) {
    if (t.agent) return '<button type="button" class="tab-agent" aria-label="Global ასისტენტი"><span class="tab-disc"><svg class="mk mk-bubble" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="gmtab" x1="20" y1="8" x2="80" y2="94" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#EC1C35"/><stop offset="1" stop-color="#B70B22"/></linearGradient><clipPath id="gmtabc"><path d="M52 6a42 42 0 1 1-22.7 77.3L9.5 91.5a1.6 1.6 0 0 1-2-2l6.8-17.7A42 42 0 0 1 52 6z"/></clipPath></defs><path d="M52 6a42 42 0 1 1-22.7 77.3L9.5 91.5a1.6 1.6 0 0 1-2-2l6.8-17.7A42 42 0 0 1 52 6z" fill="url(#gmtab)"/><g clip-path="url(#gmtabc)"><g transform="translate(82 15) scale(.36) translate(-1236 -445)"><path fill="#fff" fill-rule="evenodd" d="M 1140.8125 535.421875 C 1127.289062 537.550781 1115.449219 539.242188 1105.28125 540.5 C 1128.140625 522.742188 1186.152344 483.246094 1213.246094 514.363281 C 1217.851562 519.65625 1223.363281 529.941406 1225.871094 536.375 C 1229.578125 545.882812 1232.246094 557.609375 1233.941406 571.542969 C 1236.46875 592.308594 1235.484375 612.515625 1235.222656 633.386719 C 1230.824219 634.0625 1228.625 634.402344 1228.625 634.402344 C 1230.390625 591.15625 1227.839844 560.042969 1220.976562 541.066406 C 1217.941406 532.671875 1212.84375 525.339844 1206.511719 519.085938 C 1202.148438 514.777344 1198.761719 513.914062 1196.355469 516.488281 C 1194.59375 518.375 1191.359375 528.230469 1189.539062 531.871094 C 1178.378906 525.457031 1162.136719 526.640625 1140.8125 535.421875 M 1183.078125 587.609375 L 806.464844 585.933594 C 958.570312 590.707031 1144.285156 593.101562 1191.464844 592.65625 C 1195.101562 592.621094 1196.132812 592.246094 1198.582031 595.570312 C 1204.777344 603.976562 1196.039062 618.875 1189.515625 622 C 1182.027344 625.585938 1165.160156 628.15625 1138.921875 629.703125 C 1138.921875 629.703125 1155.671875 629.027344 1189.171875 627.675781 C 1205.101562 629.328125 1217.703125 602.921875 1206.914062 590.894531 C 1202.125 585.554688 1197.207031 587.394531 1190.4375 587.496094 Z M 1004.160156 544.898438 C 1047.285156 544.554688 1100.101562 549.148438 1153.597656 539.410156 C 1160.40625 538.167969 1166.957031 536.703125 1173.367188 535.652344 C 1183.597656 533.976562 1185.9375 532.796875 1194.265625 540.625 C 1207.054688 552.644531 1216.910156 579.605469 1189.929688 577.167969 C 1161.976562 576.949219 1143.113281 576.800781 1133.34375 576.726562 C 1125.335938 576.664062 1126.292969 577.808594 1120.15625 572.785156 C 1114.753906 568.359375 1111.277344 563.730469 1109.730469 558.898438 C 1113.382812 563.085938 1116.410156 566.214844 1118.8125 568.289062 C 1123.761719 572.554688 1126.882812 571.171875 1133.101562 571.339844 C 1153.367188 571.886719 1172.308594 571.628906 1189.929688 570.570312 C 1190.609375 562.882812 1189.59375 557.300781 1186.882812 553.820312 C 1181.832031 544.601562 1171.847656 541.554688 1156.9375 544.683594 C 1111.109375 553.980469 1043.5 545.433594 1004.160156 544.898438 M 938.535156 448.4375 C 1011.125 443.894531 1068.796875 444.804688 1111.550781 451.171875 C 1124.371094 453.082031 1126.183594 452.878906 1136.242188 461.664062 C 1143.015625 467.582031 1148.851562 474.507812 1153.746094 482.445312 C 1148.5 483.796875 1153.746094 482.445312 1169.480469 478.382812 C 1184.074219 475.476562 1197.101562 475.648438 1208.5625 478.890625 C 1215.199219 480.59375 1218.179688 483.21875 1217.5 486.765625 C 1216.667969 491.144531 1212.621094 490.039062 1208.5 490.515625 C 1199.238281 491.589844 1189.359375 493.464844 1178.871094 496.148438 C 1187.820312 488.671875 1192.304688 490.542969 1201.683594 487.917969 C 1224.59375 481.5 1194.65625 479.582031 1188.261719 479.609375 C 1175.167969 479.667969 1166.621094 483.234375 1162.628906 490.3125 C 1165.394531 493.007812 1166.324219 495.039062 1165.421875 496.402344 C 1160.761719 496.972656 1156.277344 498.917969 1151.96875 502.238281 C 1106.171875 498.003906 1030.628906 496.398438 925.335938 497.417969 C 980.121094 490.269531 1054.394531 490.605469 1148.164062 498.433594 C 1140.292969 485.289062 1133.605469 475.636719 1128.105469 469.480469 C 1118.863281 459.132812 1103.75 456.84375 1090.585938 454.597656 C 1045.691406 446.945312 970.113281 448.273438 938.535156 448.4375"/></g></g></svg></span>' + t.label + "</button>";
    if (t.menu) return '<button type="button" class="tab-menu" aria-controls="menu">' + t.icon + t.label + "</button>";
    return '<a href="' + t.href + '"' + (t.on ? ' aria-current="page"' : "") + ">" + t.icon + t.label + "</a>";
  }).join("");
  document.body.appendChild(bar);
  document.documentElement.classList.add("has-tabbar");
  var onAgentPage = /\/assistant\.html$/.test(path);
  if (onAgentPage) bar.querySelector(".tab-agent").setAttribute("aria-current", "page");
  bar.querySelector(".tab-agent").addEventListener("click", function () { if (onAgentPage) return; if (window.GMA) window.GMA.open(); else location.href = base + "assistant.html"; });
  bar.querySelector(".tab-menu").addEventListener("click", function () { openSheet(); });

  /* The phone menu: a short list in a sheet (premium pattern), Market and Auction open in place. */
  var here = location.pathname;
  var chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var on = function (h) { return here.slice(-h.length) === h ? ' class="on"' : ""; };
  var url = function (h) { return /^(https?:|tel:|mailto:|#)/.test(h) ? h : base + h; };
  var groups = [
    { href: "assistant.html", label: "Global AI", ai: "დაწერეთ, რა მანქანა გინდათ: შეგირჩევთ ფასით საქართველოში" },
    { label: "იმპორტი ამერიკიდან", links: [["glob/index.html", "მთავარი"], ["glob/transport.html", "ტრანსპორტირების კალკულატორი"], ["glob/customs.html", "განბაჟების კალკულატორი"], ["glob/tracking.html", "კონტეინერის ძიება"], ["glob/documents.html", "საბუთის შემოწმება"], ["https://aiexpert.glob.ge/", "AI ექსპერტი"]] },
    { label: "მარკეტი", links: [["index.html", "მარკეტის მთავარი"], ["cars.html", "ყველა ავტომობილი"], ["cars.html?loc=transit", "გზაში საქართველოსკენ"], ["cars.html?loc=restore", "აღსადგენი"], ["sold.html", "გაყიდული"], ["leasing.html", "ლიზინგი"], ["sell.html", "ავტომობილის გაყიდვა"], ["favorites.html", "რჩეულები"]] },
    { label: "აუქციონი", links: [["auction/index.html", "მიმდინარე ლოტები"], ["auction/rules.html", "წესები"]] },
    { href: "glob/partner.html", label: "პარტნიორობა დილერებისთვის" },
    { href: "glob/about.html", label: "ჩვენ შესახებ" },
    { href: "glob/career.html", label: "კარიერა" },
    { href: "glob/contact.html", label: "კონტაქტი და ოფისები" }
  ];
  var CONTACT = ["tel:+995322424288", "032 2 42 42 88", "tel:+995551119942", "მარკეტი 551 11 99 42", "იმპორტი ორშ–პარ 10:00–02:00 · მარკეტი ორშ–შაბ 10:00–19:00"];
  var bg = document.createElement("div"); bg.className = "msh-bg";
  var sh = document.createElement("div"); sh.className = "msh"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-label", "მენიუ");
  sh.innerHTML = '<div class="msh-grab"></div><div class="msh-top"><b>მენიუ</b><button class="msh-x" type="button" aria-label="დახურვა"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><ul class="msh-list">' +
    groups.map(function (g, i) {
      if (g.ai) return '<li><a class="msh-row msh-ai" href="' + url(g.href) + '"><svg class="msh-ai-mk" viewBox="0 0 100 100" aria-hidden="true"><path d="M52 6a42 42 0 1 1-22.7 77.3L9.5 91.5a1.6 1.6 0 0 1-2-2l6.8-17.7A42 42 0 0 1 52 6z"/></svg><span><b>' + g.label + "</b><small>" + g.ai + "</small></span>" + chev + "</a></li>";
      if (g.href) return '<li><a class="msh-row" href="' + url(g.href) + '">' + g.label + chev + "</a></li>";
      return '<li><button class="msh-row" type="button" aria-expanded="false" aria-controls="msh-' + i + '">' + g.label + chev + '</button><div class="msh-sub" id="msh-' + i + '"><div>' + g.links.map(function (l) { return '<a href="' + url(l[0]) + '"' + on(l[0].split("?")[0]) + ">" + l[1] + "</a>"; }).join("") + "</div></div></li>";
    }).join("") + '</ul><div class="msh-contact"><a href="' + CONTACT[0] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>' + CONTACT[1] + '</a><a href="' + CONTACT[2] + '">' + CONTACT[3] + '</a></div><div class="msh-hours">' + CONTACT[4] + '</div>';
  document.body.appendChild(bg); document.body.appendChild(sh);
  var root = document.documentElement, opener = null;
  function openSheet() { opener = document.activeElement; root.classList.add("msh-open"); document.body.style.overflow = "hidden"; setTimeout(function () { sh.querySelector(".msh-x").focus({ preventScroll: true }); }, 300); }
  function closeSheet() { root.classList.remove("msh-open"); document.body.style.overflow = ""; if (opener && opener.focus) opener.focus({ preventScroll: true }); }
  bg.addEventListener("click", closeSheet); sh.querySelector(".msh-x").addEventListener("click", closeSheet);
  addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("msh-open")) closeSheet(); });
  sh.querySelectorAll("button.msh-row").forEach(function (b) { b.addEventListener("click", function () { var open = b.getAttribute("aria-expanded") === "true"; b.setAttribute("aria-expanded", String(!open)); }); });
  var y0 = null; sh.addEventListener("touchstart", function (e) { if (sh.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  sh.addEventListener("touchend", function (e) { if (y0 !== null && e.changedTouches[0].clientY - y0 > 90) closeSheet(); y0 = null; }, { passive: true });
})();
/* Phone: once the page moves, the header turns solid so its icons never sit on top of the hero text. */
(function () {
  if (!matchMedia("(max-width: 760px)").matches) return;
  var h = document.querySelector(".head"); if (!h) return;
  var on = function () { document.documentElement.classList.toggle("m-scrolled", window.scrollY > 24); };
  window.addEventListener("scroll", on, { passive: true }); on();
})();
/* Phone car page: dots under the photo that follow the swipe. */
(function () {
  if (!matchMedia("(max-width: 760px)").matches) return;
  var tries = 0, t = setInterval(function () {
    var row = document.getElementById("stripRow"); tries++;
    if (!row || tries > 40) return clearInterval(t);
    var n = row.querySelectorAll("button:not(.skel)").length; if (n < 2) return;
    clearInterval(t);
    var dots = document.createElement("div"); dots.className = "m-dots"; dots.setAttribute("aria-hidden", "true");
    dots.innerHTML = new Array(Math.min(n, 12) + 1).join("<i></i>");
    row.parentNode.appendChild(dots);
    var paint = function () { var i = Math.round(row.scrollLeft / row.clientWidth); dots.querySelectorAll("i").forEach(function (d, k) { d.classList.toggle("on", k === Math.min(i, 11)); }); };
    row.addEventListener("scroll", paint, { passive: true }); paint();
  }, 250);
})();
/* Phone hero (26 Nov): each tall photo is placed so its WHOLE car sits between the header and the headline, on
   any phone. CAR = where the car is in each photo (fractions of width/height, measured on the 1520×2688 files).
   For the current screen it tries the largest zoom (up to 1.8× "cover") at which the car, centred, still fits
   that space with a margin, while the photo still covers the whole hero; smaller screens get less zoom. */
(function () {
  var mq = matchMedia("(max-width: 860px)");
  var hero = document.querySelector("[data-hero]"); if (!hero) return;
  var CAR = { taycan: [.367, .529, .878, .683], etron: [.397, .521, .934, .669], x5: [.278, .404, .932, .600], port: [.66, .478, .90, .578], road: [.29, .46, .885, .635] };
  var head = document.querySelector(".head"), body = hero.querySelector(".hero__body");
  function fitOne(img) {
    var m = (img.currentSrc || img.src).match(/hero-([a-z0-9]+)(?:-m)?\.jpg/), box = m && CAR[m[1]];
    if (!mq.matches || !box) { img.style.cssText = img.style.cssText.replace(/(left|top|width|height|max-width|transform-origin):[^;]*;?/g, ""); return; }
    var hr = hero.getBoundingClientRect(), W = hr.width, H = hr.height; if (!W || !H) return;
    var iw = img.naturalWidth || 1520, ih = img.naturalHeight || 2688;
    var title = body && (body.querySelector("h1, .display") || body);
    var top = Math.max(0, (head ? head.getBoundingClientRect().height : 56)) + 14;
    var bottom = (title ? title.getBoundingClientRect().top - hr.top : H * .6) - 16;
    if (bottom - top < 120) bottom = top + 120;
    var L = 14, R = W - 14, cover = Math.max(W / iw, H / ih), best = null;
    for (var z = 1.8; z >= 0.999; z -= 0.02) {
      var dw = iw * cover * z, dh = ih * cover * z;
      var cw = (box[2] - box[0]) * dw, ch = (box[3] - box[1]) * dh;
      var x = (L + R) / 2 - (box[0] + box[2]) / 2 * dw, y = (top + bottom) / 2 - (box[1] + box[3]) / 2 * dh;
      x = Math.min(0, Math.max(W - dw, x)); y = Math.min(0, Math.max(H - dh, y));
      var cx0 = x + box[0] * dw, cx1 = x + box[2] * dw, cy0 = y + box[1] * dh, cy1 = y + box[3] * dh;
      best = { x: x, y: y, w: dw, h: dh, ox: (cx0 + cx1) / 2 - x, oy: (cy0 + cy1) / 2 - y };
      if (cw <= (R - L) * .96 && cx0 >= L && cx1 <= R && cy0 >= top && cy1 <= bottom) break;
    }
    var st = img.style;
    st.left = best.x + "px"; st.top = best.y + "px"; st.width = best.w + "px"; st.height = best.h + "px"; st.maxWidth = "none";
    st.transformOrigin = best.ox + "px " + best.oy + "px";
  }
  function fit() { hero.querySelectorAll(".hero__slide picture img").forEach(fitOne); }
  fit();
  new MutationObserver(function () { fit(); hero.querySelectorAll(".hero__slide picture img").forEach(function (i) { if (!i.complete) i.addEventListener("load", fit, { once: true }); }); }).observe(hero, { childList: true, subtree: true });
  hero.querySelectorAll("img").forEach(function (i) { if (!i.complete) i.addEventListener("load", fit, { once: true }); });
  if (window.ResizeObserver) { new ResizeObserver(fit).observe(hero); if (body) new ResizeObserver(fit).observe(body); }
  addEventListener("resize", fit); if (document.fonts) document.fonts.ready.then(fit);
  if (mq.addEventListener) mq.addEventListener("change", fit);
})();
/* Phone hero: the photo gets exactly the space the words leave. */
(function () {
  if (!matchMedia("(max-width: 760px)").matches) return;
  var hero = document.querySelector("[data-hero]"), body = hero && hero.querySelector(".hero__body"); if (!body) return;
  var set = function () { hero.style.setProperty("--m-body", (body.offsetHeight + 6) + "px"); };
  set(); new ResizeObserver(set).observe(body); addEventListener("resize", set);
})();
