<script setup>
import { onMounted } from 'vue'
import Footer from './Footer.vue'
onMounted(() => {
  (function () {
    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    var ok = false;
    try { ok = window.CSS && CSS.supports && CSS.supports("color", "light-dark(black, white)"); } catch (e) {}
    if (!ok) return;
    btn.hidden = false;
    var LABEL = { ja: "テーマを切り替える", en: "Toggle color theme" };
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    function saved() { try { var t = localStorage.getItem("stico-theme"); return t === "light" || t === "dark" ? t : null; } catch (e) { return null; } }
    function effective() { return saved() || (mq.matches ? "dark" : "light"); }
    function paint() {
      var dark = effective() === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      var lang = document.documentElement.lang || "ja";
      var s = LABEL[lang] || LABEL.ja;
      btn.setAttribute("aria-label", s); btn.setAttribute("title", s);
    }
    btn.addEventListener("click", function () {
      var next = effective() === "dark" ? "light" : "dark";
      document.documentElement.style.colorScheme = next;
      try { localStorage.setItem("stico-theme", next); } catch (e) {}
      paint();
    });
    if (mq.addEventListener) mq.addEventListener("change", paint);
    paint();
  })();
})
onMounted(() => {
  (function () {
    var btn = document.getElementById("chbarBtn");
    var tree = document.getElementById("chbarTree");
    var mark = document.getElementById("chbarMark");
    if (!btn || !tree) return;
    btn.addEventListener("click", function () {
      var open = tree.hidden;
      tree.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (mark) mark.textContent = open ? "\u25be" : "\u25b8";
    });
  })();
})
onMounted(() => {
  (function () {
    var t = document.getElementById("typed");
    if (!t) return;
    var MSG = "makes small things better.", timer = null;
    var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function type() {
      var i = 0; clearInterval(timer);
      if (reduced) { t.textContent = MSG; return; }
      timer = setInterval(function () {
        i++; t.textContent = MSG.slice(0, i);
        if (i >= MSG.length) clearInterval(timer);
      }, 55);
    }
    type();
    var h = document.querySelector("header");
    if (h) h.addEventListener("mouseenter", type);
  })();
})
onMounted(() => {
/* ---------- Tree folding ---------- */
      function refreshCounts() {
        var nodes = document.querySelectorAll("#tree li.tnode");
        for (var i = 0; i < nodes.length; i++) {
          var kids = nodes[i].querySelector(":scope > .kids");
          var badge = nodes[i].querySelector(":scope > .trow .count");
          if (kids && badge) badge.textContent = "+" + kids.children.length;
        }
      }
      function setNode(li, folded) {
        li.classList.toggle("folded", folded);
        li.setAttribute("aria-expanded", folded ? "false" : "true");
        var tw = li.querySelector(":scope > .trow .tw");
        if (tw) tw.textContent = folded ? "▸" : "▾";
      }
      var toggles = document.querySelectorAll("#tree [data-toggle]");
      for (var t = 0; t < toggles.length; t++) {
        toggles[t].addEventListener("click", function (e) {
          if (e.target && e.target.closest && e.target.closest("a")) return;
          var li = this.parentElement;
          setNode(li, !li.classList.contains("folded"));
        });
      }
      var flinks = document.querySelectorAll("#tree a[data-fjump]");
      for (var ft = 0; ft < flinks.length; ft++) {
        flinks[ft].addEventListener("click", function (e) {
          if (this.getAttribute("data-fjump") === "top") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      }
      refreshCounts();
})
onMounted(() => {
/* ===== Site tree: graph / cards views (same data, three views) ===== */
      (function () {
        var NODES = [
          { id: "root", name: "taisukey.github.io/", kind: "dir", parent: null, fjump: "top" },
          { id: "keifu", name: "keifu/", kind: "dir", parent: "root", fjump: "https://taisukey.github.io/keifu/" },
          { id: "holon", name: "holon/", kind: "dir", parent: "root", fjump: "https://taisukey.github.io/holon/" },
          { id: "ohgi", name: "ohgi/", kind: "dir", parent: "root", fjump: "https://taisukey.github.io/ohgi/" },
          { id: "chatmap", name: "chatmap/", kind: "dir", parent: "root", fjump: "https://taisukey.github.io/chatmap/" },
          { id: "keifu3d", name: "keifu-3d/", kind: "dir", parent: "root", fjump: "https://taisukey.github.io/keifu-3d/" },
          { id: "keifutui", name: "keifu-tui/", kind: "dir", parent: "root", fjump: "https://taisukey.github.io/keifu-tui/" },
          { id: "k_index", name: "index.html", kind: "txt", parent: "keifu", jump: "https://taisukey.github.io/keifu/" },
          { id: "k_guide", name: "guide.html", kind: "txt", parent: "keifu", jump: "https://taisukey.github.io/keifu/guide.html" },
          { id: "k_demo", name: "demo.html", kind: "txt", parent: "keifu", jump: "https://taisukey.github.io/keifu/demo.html" },
          { id: "k_play", name: "playground.html", kind: "txt", parent: "keifu", jump: "https://taisukey.github.io/keifu/playground.html" },
          { id: "k_edit", name: "edit.html", kind: "txt", parent: "keifu", jump: "https://taisukey.github.io/keifu/edit.html" },
          { id: "k_parts", name: "sample-parts.html", kind: "txt", parent: "keifu", jump: "https://taisukey.github.io/keifu/sample-parts.html" },
          { id: "k_genryu", name: "sample-genryu.html", kind: "txt", parent: "keifu", jump: "https://taisukey.github.io/keifu/sample-genryu.html" },
          { id: "k_sitetree", name: "sample-site-tree.html", kind: "txt", parent: "keifu", jump: "https://taisukey.github.io/keifu/sample-site-tree.html" },
          { id: "recipes", name: "recipes/", kind: "dir", parent: "keifu", fjump: "https://taisukey.github.io/keifu/recipes/" },
          { id: "r_index", name: "index.html", kind: "txt", parent: "recipes", jump: "https://taisukey.github.io/keifu/recipes/" },
          { id: "h_index", name: "index.html", kind: "txt", parent: "holon", jump: "https://taisukey.github.io/holon/" },
          { id: "h_demo", name: "demo.html", kind: "txt", parent: "holon", jump: "https://taisukey.github.io/holon/demo.html" },
          { id: "h_play", name: "playground.html", kind: "txt", parent: "holon", jump: "https://taisukey.github.io/holon/playground.html" },
          { id: "h_photo", name: "demo-photo.html", kind: "txt", parent: "holon", jump: "https://taisukey.github.io/holon/demo-photo.html" },
          { id: "h_meet", name: "sample-meeting.html", kind: "txt", parent: "holon", jump: "https://taisukey.github.io/holon/sample-meeting.html" },
          { id: "o_index", name: "index.html", kind: "txt", parent: "ohgi", jump: "https://taisukey.github.io/ohgi/" },
          { id: "o_demo", name: "demo.html", kind: "txt", parent: "ohgi", jump: "https://taisukey.github.io/ohgi/demo.html" },
          { id: "o_play", name: "playground.html", kind: "txt", parent: "ohgi", jump: "https://taisukey.github.io/ohgi/playground.html" },
          { id: "o_photo", name: "demo-photo.html", kind: "txt", parent: "ohgi", jump: "https://taisukey.github.io/ohgi/demo-photo.html" },
          { id: "o_meet", name: "sample-meeting.html", kind: "txt", parent: "ohgi", jump: "https://taisukey.github.io/ohgi/sample-meeting.html" },
          { id: "c_index", name: "index.html", kind: "txt", parent: "chatmap", jump: "https://taisukey.github.io/chatmap/" },
          { id: "examples", name: "examples/", kind: "dir", parent: "chatmap", fjump: "https://taisukey.github.io/chatmap/examples/" },
          { id: "e_index", name: "index.html", kind: "txt", parent: "examples", jump: "https://taisukey.github.io/chatmap/examples/" },
          { id: "c_quote", name: "sample-quote-drawer.html", kind: "txt", parent: "chatmap", jump: "https://taisukey.github.io/chatmap/sample-quote-drawer.html" },
          { id: "d_index", name: "index.html", kind: "txt", parent: "keifu3d", jump: "https://taisukey.github.io/keifu-3d/" },
          { id: "d_proto", name: "proto3d2.html", kind: "txt", parent: "keifu3d", jump: "https://taisukey.github.io/keifu-3d/proto3d2.html" },
          { id: "t_index", name: "index.html", kind: "txt", parent: "keifutui", jump: "https://taisukey.github.io/keifu-tui/" },
          { id: "t_meet", name: "sample-meeting.html", kind: "txt", parent: "keifutui", jump: "https://taisukey.github.io/keifu-tui/sample-meeting.html" }
        ];
        var byId = {};
        NODES.forEach(function (n) { byId[n.id] = n; });

        function jumpTo(node) {
          var links = document.querySelectorAll("#tree a[data-jump]");
          for (var i = 0; i < links.length; i++) {
            if (links[i].textContent === node.name && links[i].getAttribute("href") === node.jump) {
              links[i].click();
              return;
            }
          }
          if (node.jump) window.location.href = node.jump;
        }

        function jumpFolder(node) {
          if (node.fjump === "top") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
          if (node.fjump) window.location.href = node.fjump;
        }

        /* ----- cards view ----- */
        var cardsBuilt = false;
        function buildCards() {
          if (cardsBuilt) return;
          cardsBuilt = true;
          var box = document.getElementById("cardsview");
          NODES.forEach(function (n) {
            var d = document.createElement("div");
            d.className = "gcard" + (n.jump ? " file" : (n.fjump ? " dir" : ""));
            var k = document.createElement("div"); k.className = "kind"; k.textContent = n.kind;
            var nm = document.createElement("div"); nm.className = "name"; nm.textContent = n.name;
            d.appendChild(k); d.appendChild(nm);
            if (n.jump) {
              var to = document.createElement("div"); to.className = "to"; to.textContent = "→ " + n.jump;
              d.appendChild(to);
              d.addEventListener("click", function () { jumpTo(n); });
            } else if (n.fjump) {
              var to2 = document.createElement("div"); to2.className = "to"; to2.textContent = "→ " + (n.fjump === "top" ? "top" : n.fjump);
              d.appendChild(to2);
              d.addEventListener("click", function () { jumpFolder(n); });
            }
            box.appendChild(d);
          });
        }

        /* ----- graph view ----- */
        var W = 640, H = 430, graphBuilt = false, raf = null;
        var START = {
          root: [320, 40], keifu: [110, 150], holon: [255, 150], ohgi: [400, 150], chatmap: [540, 150],
          keifu3d: [548, 118], keifutui: [600, 205],
          k_index: [40, 250], k_guide: [95, 300], k_demo: [150, 250], k_play: [60, 350], k_edit: [150, 350],
          k_parts: [210, 300], k_genryu: [215, 360], k_sitetree: [300, 395], recipes: [110, 410], r_index: [40, 410],
          h_index: [255, 250], h_demo: [215, 320], h_play: [300, 320], h_photo: [255, 390], h_meet: [330, 260],
          o_index: [400, 250], o_demo: [360, 320], o_play: [445, 320], o_photo: [400, 390], o_meet: [480, 260],
          c_index: [545, 250], examples: [590, 320], e_index: [545, 390], c_quote: [490, 330],
          d_index: [498, 55], d_proto: [592, 55], t_meet: [612, 295]
        };
        NODES.forEach(function (n) {
          var st = START[n.id];
          n.x = st ? st[0] : W / 2; n.y = st ? st[1] : H / 2;
          n.vx = 0; n.vy = 0;
          n.r = n.parent === null ? 8 : (n.kind === "dir" ? 6.5 : 4.5);
        });
        var svgNS = "http://www.w3.org/2000/svg";
        var edgeEls = [], nodeEls = [];
        function buildGraph() {
          if (graphBuilt) return;
          graphBuilt = true;
          var box = document.getElementById("graphview");
          var svg = document.createElementNS(svgNS, "svg");
          svg.setAttribute("viewBox", "0 0 " + W + " " + H);
          svg.setAttribute("role", "img");
          var VB = { x: 0, y: 0, w: W };
          function vbH() { return VB.w * H / W; }
          function applyVB() { svg.setAttribute("viewBox", VB.x + " " + VB.y + " " + VB.w + " " + vbH()); }
          function syncZoomBtns() {
            var zi = document.getElementById("gzIn"), zo = document.getElementById("gzOut");
            if (zi) zi.disabled = VB.w <= W / 6 + 0.01;
            if (zo) zo.disabled = VB.w >= W - 0.01;
          }
          function zoomAt(cx, cy, f) {
            var nw = Math.min(W, Math.max(W / 6, VB.w * f)), sc = nw / VB.w;
            VB.x = cx - (cx - VB.x) * sc; VB.y = cy - (cy - VB.y) * sc; VB.w = nw;
            VB.x = Math.min(Math.max(VB.x, 0), W - VB.w);
            VB.y = Math.min(Math.max(VB.y, 0), H - vbH());
            applyVB(); syncZoomBtns();
          }
          var gzInB = document.getElementById("gzIn"), gzOutB = document.getElementById("gzOut");
          if (gzInB) gzInB.addEventListener("click", function () { zoomAt(VB.x + VB.w / 2, VB.y + vbH() / 2, 0.8); });
          if (gzOutB) gzOutB.addEventListener("click", function () { zoomAt(VB.x + VB.w / 2, VB.y + vbH() / 2, 1.25); });
          syncZoomBtns();
          NODES.forEach(function (n) {
            if (!n.parent) return;
            var ln = document.createElementNS(svgNS, "line");
            ln.setAttribute("class", "gedge");
            svg.appendChild(ln);
            edgeEls.push({ el: ln, a: byId[n.parent], b: n });
          });
          NODES.forEach(function (n) {
            var g = document.createElementNS(svgNS, "g");
            g.setAttribute("class", "gnode" + (n.kind === "dir" ? " dir" : ""));
            var c = document.createElementNS(svgNS, "circle");
            c.setAttribute("r", n.r);
            var t = document.createElementNS(svgNS, "text");
            t.textContent = n.name;
            g.appendChild(c); g.appendChild(t);
            svg.appendChild(g);
            nodeEls.push({ el: g, c: c, t: t, n: n });
            attachDrag(g, n, svg);
          });
          box.appendChild(svg);
          draw();
        }
        function draw() {
          edgeEls.forEach(function (e) {
            e.el.setAttribute("x1", e.a.x); e.el.setAttribute("y1", e.a.y);
            e.el.setAttribute("x2", e.b.x); e.el.setAttribute("y2", e.b.y);
          });
          nodeEls.forEach(function (o) {
            o.c.setAttribute("cx", o.n.x); o.c.setAttribute("cy", o.n.y);
            o.t.setAttribute("x", o.n.x); o.t.setAttribute("y", o.n.y + o.n.r + 13);
          });
        }
        function tick() {
          var i, j, a, b, dx, dy, d2, f;
          for (i = 0; i < NODES.length; i++) {
            a = NODES[i];
            for (j = i + 1; j < NODES.length; j++) {
              b = NODES[j];
              dx = a.x - b.x; dy = a.y - b.y;
              d2 = dx * dx + dy * dy || 1;
              f = 3800 / d2;
              var d = Math.sqrt(d2), ux = dx / d, uy = dy / d;
              a.vx += ux * f; a.vy += uy * f;
              b.vx -= ux * f; b.vy -= uy * f;
            }
          }
          NODES.forEach(function (n) {
            if (n.parent) {
              var p = byId[n.parent];
              dx = p.x - n.x; dy = p.y - n.y;
              var dd = Math.sqrt(dx * dx + dy * dy) || 1;
              var rest = n.kind === "dir" ? 122 : 100;
              var stretch = (dd - rest) / dd;
              n.vx += dx * stretch * 0.03; n.vy += dy * stretch * 0.03;
              p.vx -= dx * stretch * 0.03; p.vy -= dy * stretch * 0.03;
            }
            n.vx += (W / 2 - n.x) * 0.0032;
            n.vy += (H / 2 - n.y) * 0.0032;
            if (n.kind === "txt") n.vy += 0.12;
          });
          var maxv = 0;
          NODES.forEach(function (n) {
            if (n.drag) { n.vx = 0; n.vy = 0; return; }
            if (n.parent === null) { n.vx = 0; n.vy = 0; return; }
            n.vx *= 0.86; n.vy *= 0.86;
            if (Math.abs(n.vx) < 0.02) n.vx = 0;
            if (Math.abs(n.vy) < 0.02) n.vy = 0;
            n.x += n.vx; n.y += n.vy;
            if (n.x < 46) { n.x = 46; n.vx = 0; } else if (n.x > W - 46) { n.x = W - 46; n.vx = 0; }
            if (n.y < 18) { n.y = 18; n.vy = 0; } else if (n.y > H - 26) { n.y = H - 26; n.vy = 0; }
            maxv = Math.max(maxv, Math.abs(n.vx) + Math.abs(n.vy));
          });
          draw();
          if (maxv > 0.03) { raf = requestAnimationFrame(tick); }
          else { raf = null; }
        }
        function kick() { if (!raf) raf = requestAnimationFrame(tick); }
        /* ----- pointer bridge for browsers without Pointer Events (e.g. iOS 9 Safari) -----
           Inactive where Pointer Events exist. Touch/mouse input on a node is
           translated into the pointer events attachDrag() listens for.
           Touches that start on the graph background are left alone, so the
           page still scrolls; touches on a node drag the node. */
        if (!window.PointerEvent) {
          if (!Element.prototype.setPointerCapture) { Element.prototype.setPointerCapture = function () {}; }
          if (!Element.prototype.releasePointerCapture) { Element.prototype.releasePointerCapture = function () {}; }
          (function () {
            var dragG = null, lastTouchEnd = 0;
            function findNode(el) {
              while (el && el !== document) {
                var c = el.getAttribute ? (el.getAttribute("class") || "") : "";
                if ((" " + c + " ").indexOf(" gnode ") >= 0) return el;
                el = el.parentNode;
              }
              return null;
            }
            function fire(g, type, x, y) {
              var ev = document.createEvent("Event");
              ev.initEvent(type, true, true);
              ev.clientX = x; ev.clientY = y; ev.pointerId = 1; ev.pointerType = "touch"; ev.isPrimary = true;
              g.dispatchEvent(ev);
            }
            var view = document.getElementById("graphview");
            view.addEventListener("touchstart", function (e) {
              if (dragG || e.touches.length !== 1) return;
              var g = findNode(e.target);
              if (!g) return;
              dragG = g;
              var t = e.touches[0];
              fire(g, "pointerdown", t.clientX, t.clientY);
              e.preventDefault();
            }, false);
            document.addEventListener("touchmove", function (e) {
              if (!dragG) return;
              var t = e.touches[0];
              fire(dragG, "pointermove", t.clientX, t.clientY);
              e.preventDefault();
            }, false);
            function endTouch(e) {
              if (!dragG) return;
              var t = (e.changedTouches && e.changedTouches[0]) || { clientX: 0, clientY: 0 };
              fire(dragG, "pointerup", t.clientX, t.clientY);
              dragG = null;
              lastTouchEnd = Date.now();
            }
            document.addEventListener("touchend", endTouch, false);
            document.addEventListener("touchcancel", endTouch, false);
            view.addEventListener("mousedown", function (e) {
              if (dragG || Date.now() - lastTouchEnd < 600) return;
              var g = findNode(e.target);
              if (!g) return;
              dragG = g;
              fire(g, "pointerdown", e.clientX, e.clientY);
            }, false);
            document.addEventListener("mousemove", function (e) {
              if (dragG) fire(dragG, "pointermove", e.clientX, e.clientY);
            }, false);
            document.addEventListener("mouseup", function (e) {
              if (!dragG) return;
              fire(dragG, "pointerup", e.clientX, e.clientY);
              dragG = null;
            }, false);
          })();
        }

        function attachDrag(g, n, svg) {
          var moved = 0, sx = 0, sy = 0;
          g.addEventListener("pointerdown", function (e) {
            n.drag = true; moved = 0; sx = e.clientX; sy = e.clientY;
            g.setPointerCapture(e.pointerId);
            kick();
          });
          g.addEventListener("pointermove", function (e) {
            if (!n.drag) return;
            moved = Math.max(moved, Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy));
            var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
            var loc = pt.matrixTransform(svg.getScreenCTM().inverse());
            n.x = loc.x; n.y = loc.y;
            draw(); kick();
          });
          g.addEventListener("pointerup", function () {
            n.drag = false;
            if (moved < 5) { if (n.jump) jumpTo(n); else if (n.fjump) jumpFolder(n); }
            kick();
          });
        }

        /* ----- view switching ----- */
        var hint = document.querySelector(".treehint");
        var views = {
          tree: { el: document.getElementById("tree"), btn: document.getElementById("viewTree"), hint: "どの見せ方でも、ファイルやフォルダを押すとそのページへ跳びます。" },
          graph: { el: document.getElementById("graphview"), btn: document.getElementById("viewGraph"), hint: "ノードは引いて動かせます。ファイルやフォルダを押すとそのページへ跳びます。" },
          cards: { el: document.getElementById("cardsview"), btn: document.getElementById("viewCards"), hint: "どの見せ方でも、ファイルやフォルダを押すとそのページへ跳びます。" }
        };
        function setView(mode) {
          Object.keys(views).forEach(function (k) {
            views[k].el.hidden = k !== mode;
            views[k].btn.setAttribute("aria-pressed", k === mode ? "true" : "false");
          });
          hint.textContent = views[mode].hint;
          if (mode === "graph") { buildGraph(); kick(); }
          if (mode === "cards") buildCards();
        }
        views.tree.btn.addEventListener("click", function () { setView("tree"); });
        views.graph.btn.addEventListener("click", function () { setView("graph"); });
        views.cards.btn.addEventListener("click", function () { setView("cards"); });
      })();
})
</script>
<template>
<!-- Portal links point at sibling GitHub Pages sites, which are outside this VitePress route map. vp-raw keeps the router from intercepting them. -->
<div class="wrap vp-raw">


  <header>
    <h1 class="lockup"><span class="mark" role="img" aria-label="Studio Tico vehicle mark"><svg xmlns="http://www.w3.org/2000/svg" viewBox="291 201 99 86.5" aria-hidden="true" focusable="false"><defs><clipPath id="stcut-h"><rect x="270" y="190" width="150" height="95.02"/></clipPath></defs><g clip-path="url(#stcut-h)"><path pathLength="1" fill-rule="nonzero" fill="currentColor" d="M 334.40625 270.980469 L 343.476562 270.980469 C 344.984375 277.402344 349.578125 282.621094 355.605469 285.019531 L 322.277344 285.019531 C 328.300781 282.621094 332.898438 277.402344 334.40625 270.980469 M 320.886719 266.375 C 320.886719 269.703125 318.191406 272.394531 314.867188 272.394531 C 311.542969 272.394531 308.847656 269.703125 308.847656 266.375 C 308.847656 263.050781 311.542969 260.355469 314.867188 260.355469 C 318.191406 260.355469 320.886719 263.050781 320.886719 266.375 M 300.660156 249.429688 C 299.726562 244.527344 300.664062 242.066406 302.910156 240.667969 C 303.792969 240.117188 304.828125 239.855469 306.035156 239.566406 C 306.105469 239.59375 306.203125 239.601562 306.339844 239.582031 L 329.96875 236.414062 C 330.410156 236.355469 330.996094 236.019531 331.273438 235.667969 L 338.53125 226.476562 C 338.808594 226.125 338.667969 225.839844 338.222656 225.839844 L 323.332031 225.839844 C 324.003906 224.882812 324.691406 223.90625 325.433594 222.917969 C 326.5625 221.402344 328.082031 220.492188 329.816406 220.488281 L 358.558594 220.488281 C 368.214844 220.523438 371.171875 226.96875 371.195312 237.328125 C 371.195312 240.214844 370.914062 243.34375 370.015625 247.554688 C 367.835938 246.746094 365.476562 246.300781 363.015625 246.300781 C 353.597656 246.300781 345.695312 252.789062 343.53125 261.542969 L 334.351562 261.542969 C 332.1875 252.789062 324.285156 246.300781 314.867188 246.300781 C 309.664062 246.300781 304.925781 248.277344 301.359375 251.523438 C 300.972656 250.4375 300.699219 249.628906 300.660156 249.429688 M 357 266.375 C 357 263.050781 359.691406 260.355469 363.015625 260.355469 C 366.339844 260.355469 369.035156 263.050781 369.035156 266.375 C 369.035156 269.703125 366.339844 272.394531 363.015625 272.394531 C 359.691406 272.394531 357 269.703125 357 266.375 M 370.433594 285.019531 C 377.84375 282.070312 383.09375 274.84375 383.09375 266.375 C 383.09375 260.851562 380.859375 255.847656 377.25 252.21875 C 378.128906 246.296875 378.488281 241.113281 378.488281 237.328125 C 378.507812 228.71875 376.554688 220.667969 370.808594 216.390625 C 371.277344 215.488281 371.898438 214.5625 372.648438 213.699219 C 373.976562 212.15625 375.6875 210.820312 377.546875 210.089844 C 378.21875 211.382812 379.460938 212.363281 381.007812 212.625 C 383.628906 213.074219 386.117188 211.316406 386.5625 208.695312 C 387.011719 206.074219 385.25 203.585938 382.628906 203.140625 C 380.011719 202.691406 377.523438 204.453125 377.074219 207.074219 C 376.996094 207.542969 376.988281 208.007812 377.042969 208.457031 C 374.808594 209.304688 372.859375 210.847656 371.355469 212.585938 C 370.566406 213.507812 369.898438 214.476562 369.371094 215.449219 C 366.863281 214.007812 363.746094 213.1875 359.894531 213.195312 L 331.851562 213.195312 C 321.890625 213.183594 318.296875 218.101562 314.457031 224.890625 C 312.269531 228.820312 307.359375 233.039062 303.855469 233.707031 C 297.574219 234.832031 293.371094 239.828125 293.359375 247.703125 C 293.359375 252.109375 294.722656 256.03125 296.125 259.175781 C 295.265625 261.410156 294.789062 263.835938 294.789062 266.375 C 294.789062 274.84375 300.035156 282.070312 307.449219 285.019531 L 244.023438 285.019531 L 244.023438 335.980469 L 416.726562 335.980469 L 416.726562 285.019531 Z M 370.433594 285.019531"/></g></svg></span><span class="wordcol"><span class="word">STUDIO&nbsp;TICO</span><span class="tagline" aria-label="makes small things better"><span aria-hidden="true">&gt; <span id="typed"></span><span class="cursor">█</span></span></span></span></h1>
    <p class="practice">INDEPENDENT PRACTICE — エンジニアリング／言語／ソフトウェア</p>
    <p class="who">エンジニアリングとものづくりのための、オープンソースの道具を作っています。
      <span class="en">I build open-source tools for engineering and making. Based in Japan.</span>
    </p>
  </header>

  <div class="chbar">
    <nav class="chbar-strip" aria-label="keifu family">
      <span class="chbar-cur" aria-current="page">Portal</span><span class="chbar-sep" aria-hidden="true"></span><a href="https://taisukey.github.io/keifu/">keifu</a><span class="chbar-sep" aria-hidden="true"></span><a href="https://taisukey.github.io/ohgi/">ohgi</a><span class="chbar-sep" aria-hidden="true"></span><a href="https://taisukey.github.io/holon/">holon</a><span class="chbar-sep" aria-hidden="true"></span><a href="https://taisukey.github.io/keifu-3d/">keifu-3d</a><span class="chbar-sep" aria-hidden="true"></span><a href="https://taisukey.github.io/keifu-tui/">keifu-tui</a><span class="chbar-sep" aria-hidden="true"></span><a href="https://taisukey.github.io/keifu-balloon/">keifu-balloon</a><span class="chbar-sep" aria-hidden="true"></span><a href="https://taisukey.github.io/chatmap/">chatmap</a>
      <button type="button" class="chbar-toggle" id="chbarBtn" aria-expanded="false">目次 <span class="en">Contents</span> <span id="chbarMark" aria-hidden="true">▸</span></button>
    </nav>
    <div class="chbar-tree" id="chbarTree" hidden>
      <div class="chbar-root"><span class="chbar-cur" aria-current="page">Portal</span></div>
      <ul class="chbar-branches">
        <li><a href="https://taisukey.github.io/keifu/">keifu</a></li>
        <li><a href="https://taisukey.github.io/ohgi/">ohgi</a></li>
        <li><a href="https://taisukey.github.io/holon/">holon</a></li>
        <li><a href="https://taisukey.github.io/keifu-3d/">keifu-3d</a></li>
        <li><a href="https://taisukey.github.io/keifu-tui/">keifu-tui</a></li>
        <li><a href="https://taisukey.github.io/keifu-balloon/">keifu-balloon</a></li>
        <li><a href="https://taisukey.github.io/chatmap/">chatmap</a></li>
      </ul>
    </div>
  </div>

  <div class="themerow">
    <button type="button" class="themebtn" id="themeBtn" hidden aria-pressed="false" aria-label="テーマを切り替える" title="テーマを切り替える"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg></button>
  </div>

  <div class="treebox">
        <div class="treebar">
          <span class="path">taisukey.github.io/</span>
          <span class="muted">サイトツリー</span>
          <span class="tools">
            <button type="button" id="viewTree" aria-pressed="true">ツリー</button>
            <button type="button" id="viewGraph" aria-pressed="false">グラフ</button>
            <button type="button" id="viewCards" aria-pressed="false">カード</button>
          </span>
        </div>
        <div class="tree" id="tree" role="tree" aria-label="Site tree">
          <ul>
            <li class="tnode" role="treeitem" aria-expanded="true">
              <div class="trow folder" data-toggle><span class="tw">▾</span><span class="kind">dir</span><a class="name" href="#" data-fjump="top">taisukey.github.io/</a><span class="count"></span></div>
              <ul class="kids">
<li class="tnode" role="treeitem" aria-expanded="true"><div class="trow folder" data-toggle><span class="tw">▾</span><span class="kind">dir</span><a class="name" href="https://taisukey.github.io/keifu/" data-fjump="https://taisukey.github.io/keifu/">keifu/</a><span class="count"></span></div><ul class="kids"><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/">index.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/guide.html">guide.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/demo.html">demo.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/playground.html">playground.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/edit.html">edit.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/sample-parts.html">sample-parts.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/sample-genryu.html">sample-genryu.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/sample-site-tree.html">sample-site-tree.html</a></div></li><li class="tnode folded" role="treeitem" aria-expanded="false"><div class="trow folder" data-toggle><span class="tw">▸</span><span class="kind">dir</span><a class="name" href="https://taisukey.github.io/keifu/recipes/" data-fjump="https://taisukey.github.io/keifu/recipes/">recipes/</a><span class="count"></span></div><ul class="kids"><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu/recipes/">index.html</a></div></li></ul></li></ul></li><li class="tnode folded" role="treeitem" aria-expanded="false"><div class="trow folder" data-toggle><span class="tw">▸</span><span class="kind">dir</span><a class="name" href="https://taisukey.github.io/holon/" data-fjump="https://taisukey.github.io/holon/">holon/</a><span class="count"></span></div><ul class="kids"><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/holon/">index.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/holon/demo.html">demo.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/holon/playground.html">playground.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/holon/demo-photo.html">demo-photo.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/holon/sample-meeting.html">sample-meeting.html</a></div></li></ul></li><li class="tnode folded" role="treeitem" aria-expanded="false"><div class="trow folder" data-toggle><span class="tw">▸</span><span class="kind">dir</span><a class="name" href="https://taisukey.github.io/ohgi/" data-fjump="https://taisukey.github.io/ohgi/">ohgi/</a><span class="count"></span></div><ul class="kids"><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/ohgi/">index.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/ohgi/demo.html">demo.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/ohgi/playground.html">playground.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/ohgi/demo-photo.html">demo-photo.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/ohgi/sample-meeting.html">sample-meeting.html</a></div></li></ul></li><li class="tnode folded" role="treeitem" aria-expanded="false"><div class="trow folder" data-toggle><span class="tw">▸</span><span class="kind">dir</span><a class="name" href="https://taisukey.github.io/chatmap/" data-fjump="https://taisukey.github.io/chatmap/">chatmap/</a><span class="count"></span></div><ul class="kids"><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/chatmap/">index.html</a></div></li><li class="tnode folded" role="treeitem" aria-expanded="false"><div class="trow folder" data-toggle><span class="tw">▸</span><span class="kind">dir</span><a class="name" href="https://taisukey.github.io/chatmap/examples/" data-fjump="https://taisukey.github.io/chatmap/examples/">examples/</a><span class="count"></span></div><ul class="kids"><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/chatmap/examples/">index.html</a></div></li></ul></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/chatmap/sample-quote-drawer.html">sample-quote-drawer.html</a></div></li></ul></li><li class="tnode folded" role="treeitem" aria-expanded="false"><div class="trow folder" data-toggle><span class="tw">▸</span><span class="kind">dir</span><a class="name" href="https://taisukey.github.io/keifu-3d/" data-fjump="https://taisukey.github.io/keifu-3d/">keifu-3d/</a><span class="count"></span></div><ul class="kids"><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu-3d/">index.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu-3d/proto3d2.html">proto3d2.html</a></div></li></ul></li><li class="tnode folded" role="treeitem" aria-expanded="false"><div class="trow folder" data-toggle><span class="tw">▸</span><span class="kind">dir</span><a class="name" href="https://taisukey.github.io/keifu-tui/" data-fjump="https://taisukey.github.io/keifu-tui/">keifu-tui/</a><span class="count"></span></div><ul class="kids"><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu-tui/">index.html</a></div></li><li><div class="trow"><span class="tw"></span><span class="kind">txt</span><a href="https://taisukey.github.io/keifu-tui/sample-meeting.html">sample-meeting.html</a></div></li></ul></li>
              </ul>
            </li>
          </ul>
        </div>
        <div class="graphview" id="graphview" hidden><div class="gzoom"><button type="button" id="gzIn" aria-label="拡大" title="拡大">+</button><button type="button" id="gzOut" aria-label="縮小" title="縮小" disabled>−</button></div></div>
        <div class="cardsview" id="cardsview" hidden></div>
        <div class="treehint">どの見せ方でも、ファイルやフォルダを押すとそのページへ跳びます。</div>
        <div class="treecredit muted">描画 — 自作ライブラリ <a href="https://github.com/taisukey/keifu" target="_blank" rel="noopener">keifu（系譜）</a></div>
      </div>

  <h2>Projects</h2>

  <div class="row">
    <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/taisukey/keifu/main/docs/logo-dark.svg"><img class="appicon" src="https://raw.githubusercontent.com/taisukey/keifu/main/docs/logo-light.svg" alt="keifu logo" width="34" height="34"></picture>
    <div class="body">
      <p class="name"><a href="https://taisukey.github.io/keifu/">keifu（系譜）</a></p>
      <p class="desc">ノードとエッジのデータを、グラフ／カード／ツリー／マトリクスの4つの見せ方に変える小さなライブラリ。依存なし・単一ファイル。
        <span class="en">A zero-dependency, single-file viewer that turns nodes/edges JSON into graph / cards / tree / matrix views.</span></p>
      <p class="links">
        <a href="https://taisukey.github.io/keifu/demo.html">Live demo</a>
        <a href="https://github.com/taisukey/keifu">GitHub</a>
        <a href="https://www.npmjs.com/package/@taisukey/keifu">npm</a>
      </p>
    </div>
  </div>

  <div class="row">
    <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/taisukey/keifu-3d/main/logo-dark.svg"><img class="appicon" src="https://raw.githubusercontent.com/taisukey/keifu-3d/main/logo-light.svg" alt="keifu-3d logo" width="34" height="34"></picture>
    <div class="body">
      <p class="name"><a href="https://taisukey.github.io/keifu-3d/">keifu-3d</a></p>
      <p class="desc">keifu の系譜データを 3D で眺める実験ビューア。時間軸の再生と、血統レンズつき。
        <span class="en">An experimental 3D viewer for keifu lineage data, built on three.js alone.</span></p>
      <p class="links">
        <a href="https://taisukey.github.io/keifu-3d/proto3d2.html">Live demo</a>
        <a href="https://github.com/taisukey/keifu-3d">GitHub</a>
      </p>
    </div>
  </div>

  <div class="row">
    <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/taisukey/keifu-tui/main/docs/logo-dark.svg"><img class="appicon" src="https://raw.githubusercontent.com/taisukey/keifu-tui/main/docs/logo-light.svg" alt="keifu-tui logo" width="34" height="34"></picture>
    <div class="body">
      <p class="name"><a href="https://taisukey.github.io/keifu-tui/">keifu-tui</a></p>
      <p class="desc">keifu のターミナルの層。SSH の向こうやエージェントの作業中に、ブラウザなしで系譜や BOM を確認できる。実行時の依存はゼロ。
        <span class="en">The terminal layer for keifu — check a lineage or a BOM over SSH, or in an agent session, with no browser. Zero runtime dependencies.</span></p>
      <p class="links">
        <a href="https://taisukey.github.io/keifu-tui/">Live demo</a>
        <a href="https://github.com/taisukey/keifu-tui">GitHub</a>
        <a href="https://www.npmjs.com/package/@taisukey/keifu-tui">npm</a>
      </p>
    </div>
  </div>

  <div class="row">
    <img class="appicon" src="https://raw.githubusercontent.com/taisukey/holon/main/logo-proto/D3_appicon.svg" alt="holon app icon" width="34" height="34">
    <div class="body">
      <p class="name"><a href="https://taisukey.github.io/holon/">holon</a></p>
      <p class="desc">部品のツリーを、どの部品も全体にして潜って調べる小さなビューア。BOM の行も CSV もそのまま渡せる。依存なし・単一ファイル。
        <span class="en">A tree explorer where any part becomes the whole — BOM rows and CSV in as they are. Zero dependencies, one file.</span></p>
      <p class="links">
        <a href="https://taisukey.github.io/holon/demo.html">Live demo</a>
        <a href="https://github.com/taisukey/holon">GitHub</a>
        <a href="https://www.npmjs.com/package/@taisukey/holon">npm</a>
      </p>
    </div>
  </div>

  <div class="row">
    <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/taisukey/ohgi/main/assets/logo-b-fan-dark.svg"><img class="appicon" src="https://raw.githubusercontent.com/taisukey/ohgi/main/assets/logo-b-fan.svg" alt="ohgi logo" width="34" height="34"></picture>
    <div class="body">
      <p class="name"><a href="https://taisukey.github.io/ohgi/">ohgi</a></p>
      <p class="desc">ツリーの構成を一瞥する扇（サンバースト）と帯（アイシクル）のビューア。渡せば、扇に開く。依存なし・単一ファイル。
        <span class="en">A sunburst &amp; icicle viewer for the composition of a tree — pass it a tree, it opens as a fan. Zero dependencies, one file.</span></p>
      <p class="links">
        <a href="https://taisukey.github.io/ohgi/demo.html">Live demo</a>
        <a href="https://github.com/taisukey/ohgi">GitHub</a>
        <a href="https://www.npmjs.com/package/@taisukey/ohgi">npm</a>
      </p>
    </div>
  </div>

  <div class="row">
    <img class="appicon" src="https://raw.githubusercontent.com/taisukey/herdr-keifu/main/assets/icon.png" alt="herdr-keifu icon" width="34" height="34">
    <div class="body">
      <p class="name"><a href="https://github.com/taisukey/herdr-keifu">herdr-keifu</a></p>
      <p class="desc">herdr のペインで、AI ツールのセッションの系譜を keifu の文法で眺めるプラグイン。マーケットプレイス掲載中。
        <span class="en">A herdr plugin that shows AI tool sessions as a lineage in keifu grammar, right in a pane. Listed in the herdr plugin marketplace.</span></p>
      <p class="links">
        <a href="https://github.com/taisukey/herdr-keifu">GitHub</a>
        <a href="https://herdr.dev/tui/plugins/">Marketplace</a>
      </p>
    </div>
  </div>

  <div class="row">
    <img class="appicon" src="https://raw.githubusercontent.com/taisukey/keifu-quicklook/main/docs/images/app-icon.png" alt="keifu-quicklook app icon" width="34" height="34">
    <div class="body">
      <p class="name"><a href="https://github.com/taisukey/keifu-quicklook">keifu-quicklook</a></p>
      <p class="desc">Finder で .keifu.json を選んでスペースキーを押すと、系譜がその場で見える macOS の Quick Look 拡張。図・表・カードの3つの顔つき。
        <span class="en">A macOS Quick Look extension: select a .keifu.json file in Finder, press Space, and see the lineage — Chart, Table and Cards faces in the panel.</span></p>
      <p class="links">
        <a href="https://github.com/taisukey/keifu-quicklook">GitHub</a>
      </p>
    </div>
  </div>

  <div class="row">
    <img class="appicon" src="https://raw.githubusercontent.com/taisukey/keifu-mcp/main/assets/icon.png" alt="keifu-mcp icon" width="34" height="34">
    <div class="body">
      <p class="name"><a href="https://github.com/taisukey/keifu-mcp">keifu-mcp</a></p>
      <p class="desc">keifu の系譜データのための MCP サーバ。エージェントに画面を運転させるのではなく、系譜へ質問させます。読み取り専用の道具 19 点。
        <span class="en">An MCP server for keifu lineage data. Agents ask the lineage instead of driving a screen — nineteen read-only tools, no write verbs.</span></p>
      <p class="links">
        <a href="https://github.com/taisukey/keifu-mcp">GitHub</a>
        <a href="https://www.npmjs.com/package/@taisukey/keifu-mcp">npm</a>
      </p>
    </div>
  </div>

  <div class="row">
    <img class="appicon" src="https://raw.githubusercontent.com/taisukey/keifu-balloon/main/assets/icon.png" alt="keifu-balloon icon" width="34" height="34">
    <div class="body">
      <p class="name"><a href="https://taisukey.github.io/keifu-balloon/">keifu-balloon</a></p>
      <p class="desc">keifu の表現層。会議の文字起こしを、話者と沈黙ごと、吹き出しで再生する試作。
        <span class="en">The keifu family's expression layer — a prototype that plays a meeting transcript back as speech balloons, speakers and silences included.</span></p>
      <p class="links">
        <a href="https://taisukey.github.io/keifu-balloon/">Live demo</a>
        <a href="https://github.com/taisukey/keifu-balloon">GitHub</a>
      </p>
    </div>
  </div>

  <div class="row">
    <img class="appicon" src="https://raw.githubusercontent.com/taisukey/compactshelf/main/public/logo.svg" alt="compactshelf logo" width="34" height="34">
    <div class="body">
      <p class="name"><a href="https://shelf.studiotico.com">compactshelf</a></p>
      <p class="desc">小さな部品棚の見本アプリ。部品を探し、状態と置き場所を見て、子部品を1段までたどる。Vue 3 + Hono、Cloudflare Workers。データはすべて架空の見本。ターミナルから同じ棚を読み書きする CLI つき。
        <span class="en">A small parts-shelf sample app — find a part, check its status and placement, trace one level of child parts. Vue 3 + Hono on Cloudflare Workers. All data is fictional sample data. A command-line face (npm run shelf) reads and writes the same shelf.</span></p>
      <p class="links">
        <a href="https://shelf.studiotico.com">Live demo</a>
        <a href="https://github.com/taisukey/compactshelf">GitHub</a>
      </p>
    </div>
  </div>

  <div class="row">
    <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/taisukey/chatmap/main/docs/images/logo-dark.svg"><img class="appicon" src="https://raw.githubusercontent.com/taisukey/chatmap/main/docs/images/logo-light.svg" alt="chatmap logo" width="34" height="34"></picture>
    <div class="body">
      <p class="name"><a href="https://taisukey.github.io/chatmap/">chatmap</a></p>
      <p class="desc">チャットのスレッドを、系図のようなグラフと年表で地図にする道具。
        <span class="en">Map your chat threads as a graph × historic timeline — branches, handovers, recurring deliveries.</span></p>
      <p class="links">
        <a href="https://taisukey.github.io/chatmap/">Sample maps</a>
        <a href="https://github.com/taisukey/chatmap">GitHub</a>
      </p>
    </div>
  </div>

  <div class="row">
    <img class="appicon" src="https://raw.githubusercontent.com/taisukey/skill-hub/main/assets/icon.png" alt="skill-hub icon" width="34" height="34">
    <div class="body">
      <p class="name"><a href="https://github.com/taisukey/skill-hub">skill-hub</a></p>
      <p class="desc">GitHub のスターから絞り込んだ、エージェントスキルのカタログと導入 CLI。
        <span class="en">Agent Skills catalog filtered from my GitHub stars, with a CLI to install skills.</span></p>
      <p class="links">
        <a href="https://github.com/taisukey/skill-hub">GitHub</a>
      </p>
    </div>
  </div>

  <div class="row">
    <img class="appicon" src="https://raw.githubusercontent.com/taisukey/tabrelay/main/assets/icon.png" alt="TabRelay icon" width="34" height="34">
    <div class="body">
      <p class="name"><a href="https://github.com/taisukey/tabrelay">tabrelay</a></p>
      <p class="desc">読んでいるページを自分のエージェントへ手渡す、Alfred ワークフロー。
        <span class="en">TabRelay — hand the page you are reading to your agent. An Alfred workflow for Brave, Chrome and Chromium.</span></p>
      <p class="links">
        <a href="https://github.com/taisukey/tabrelay">GitHub</a>
      </p>
    </div>
  </div>

  <h2>Elsewhere</h2>
  <div class="row">
    <div class="body">
      <p class="name"><a href="https://studiotico.com/">Studio Tico</a></p>
      <p class="desc">仕事の窓口はこちら。
        <span class="en">My studio — consulting and small software, built to order.</span></p>
      <p class="links">
        <a href="https://studiotico.com/">studiotico.com</a>
        <a href="https://github.com/taisukey">GitHub profile</a>
      </p>
    </div>
  </div>

  <Footer />

</div>





</template>
<style>
  :root{
    color-scheme: light dark;
    --ink:light-dark(#151516, #f7f7f8); --paper:light-dark(#f7f7f8, #151516);
    --line:light-dark(#e8e8ea, #333338); --muted:light-dark(#6d6d72, #a1a1a6);
    --keifu:#e6c200; --chatmap:#10b981;
  }
  *{margin:0;padding:0;box-sizing:border-box}
  body{background:var(--paper);color:var(--ink);
    font-family:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Monaco,"Cascadia Mono",Consolas,"Liberation Mono","Hiragino Kaku Gothic ProN",monospace;
    font-size:13px;line-height:22px;-webkit-font-smoothing:antialiased}
  .wrap{max-width:640px;margin:0;padding:40px}
  .themerow{display:flex;margin:26px 0 4px}
  .themebtn{margin-left:auto;background:none;border:0;padding:10px 8px;min-height:36px;
    color:var(--muted);cursor:pointer;display:inline-flex;align-items:center}
  .themebtn:hover{color:var(--ink)}
  .themebtn svg{width:15px;height:15px;display:block}
  header{margin-bottom:0}
  h1{font-size:40px;font-weight:700;letter-spacing:.01em;line-height:1.2}
  .tagline{margin-top:8px;font-size:15px;color:var(--muted);
    font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;min-height:1.7em}
  .tagline .cursor{animation:stblink 1.1s steps(1) infinite}
  @keyframes stblink{50%{opacity:0}}
  @media (prefers-reduced-motion: reduce){.tagline .cursor{animation:none}}
  .lockup{display:flex;align-items:center;gap:16px}
  .lockup .mark{flex:none;color:var(--ink)}
  .lockup .mark svg{height:52px;width:auto;display:block}
  .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap}
  .lockup .wordcol{display:flex;flex-direction:column;gap:2px}
  .lockup .tagline{margin-top:0;font-size:13px;font-weight:400}
  
  .practice{margin-top:14px;color:var(--muted)}
  .who{margin-top:10px}
  .who .en{color:var(--muted);font-size:12px;display:block;margin-top:2px}
  h2{font-size:12px;font-weight:600;letter-spacing:.18em;color:var(--muted);
    text-transform:uppercase;margin:36px 0 6px}
  .row{display:flex;gap:14px;padding:14px 2px;border-bottom:1px solid var(--line);align-items:flex-start}
  .row:first-of-type{border-top:1px solid var(--line)}
  .dot{flex:none;width:10px;height:10px;border-radius:50%;margin-top:7px;background:var(--ink)}
  .dot.keifu{background:var(--keifu);box-shadow:inset 0 0 0 1px rgba(21,21,22,.25)}
  .dot.chatmap{background:var(--chatmap)}
  .appicon{flex:none;width:34px;height:34px;border-radius:9px;margin-top:1px;display:block}
  .row .mark{flex:none;color:var(--ink);line-height:0}
  .row .mark svg{height:30px;width:auto;display:block;margin-top:3px}
  .row picture{flex:none;line-height:0}
  .body{flex:1;min-width:0}
  .name{font-size:15px;font-weight:700}
  .name a{color:var(--ink);text-decoration:none}
  .name a:hover{text-decoration:underline}
  .desc{margin-top:2px}
  .desc .en{color:var(--muted);font-size:12px;display:block}
  .links{margin-top:6px;font-size:12px}
  .links a{color:var(--ink);text-decoration:none;border-bottom:1px solid var(--ink);
    padding-bottom:1px;margin-right:16px;white-space:nowrap}
  .links a:hover{opacity:.55}
  footer{margin-top:44px;padding-top:20px;border-top:1px solid var(--line);font-size:13px;line-height:22px;color:var(--muted)}
  footer a{color:var(--muted)}
  footer a:hover{color:var(--ink)}
  footer .mark svg{height:26px;width:auto;display:block}
  footer .ficons{display:inline-flex;gap:15px;align-items:center}
  footer .ficons a{line-height:0}
  footer .ficons svg{width:17px;height:17px;display:block}
  footer .frow{display:flex;align-items:center;gap:12px;margin-top:9px}
  footer .frow:first-child{margin-top:0}
  footer .ckglyph{line-height:0;flex:none;margin-right:-7px}
  footer .ckglyph svg{width:11px;height:11px;display:block}
  @media (max-width:560px){ .lockup .mark svg{height:44px} }
  @media (max-width:520px){ .wrap{padding:24px 20px} }
  /* ---------- Family chapter bar ---------- */
  .chbar{margin-top:22px;border-bottom:1px solid var(--line);padding-bottom:8px}
  .chbar-strip{display:flex;flex-wrap:wrap;align-items:center}
  .chbar-strip a{color:var(--muted);text-decoration:none}
  .chbar-strip a:hover{color:var(--ink)}
  .chbar-sep{flex:none;width:1px;height:10px;background:var(--line);margin:0 10px}
  .chbar-cur{color:#e8a100;font-weight:600}
  .chbar-toggle{margin-left:auto;flex:none;background:none;border:0;padding:0 0 0 16px;
    font:inherit;color:var(--muted);cursor:pointer}
  .chbar-toggle:hover{color:var(--ink)}
  .chbar-toggle .en{font-size:12px}
  .chbar-tree{padding-top:8px}
  .chbar-tree a{color:var(--muted);text-decoration:none}
  .chbar-tree a:hover{color:var(--ink)}
  .chbar-root{position:relative}
  .chbar-root::after{content:"";position:absolute;left:7px;top:100%;height:4px;border-left:1px solid var(--line)}
  .chbar-branches{list-style:none;margin:4px 0 0 7px;padding:0 0 0 17px}
  .chbar-branches li{position:relative}
  .chbar-branches li::before{content:"";position:absolute;left:-17px;top:0;height:100%;border-left:1px solid var(--line)}
  .chbar-branches li:last-child::before{height:12px}
  .chbar-branches li::after{content:"";position:absolute;left:-17px;top:11px;width:13px;border-top:1px solid var(--line)}
  /* ---------- Site tree (ported from the Studio Tico LP) ---------- */
      .treebox { border: 1px solid var(--line); margin: 26px 0 8px; }
      .treebar {
        display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
        padding: 8px 12px; border-bottom: 1px solid var(--line);
      }
      .treebar .path { font-weight: 700; }
      .treebar .tools { margin-left: auto; display: flex; gap: 2px; }
      .treebar .tools button {
        background: none; border: 0; color: var(--muted); cursor: pointer;
        padding: 8px 8px; min-height: 36px; font-size: 12px; line-height: 1; white-space: nowrap;
      }
      .treebar .tools button:hover { color: #000; background: #ffff00; }
      .tree { padding: 10px 12px 12px; overflow-x: hidden; }
      .tree ul { list-style: none; margin: 0; padding: 0; }
      .tree ul ul {
        margin-left: 10px; padding-left: 16px;
        border-left: 1px solid var(--line);
      }
      .tree li { margin: 0; padding: 0; }
      .trow {
        display: flex; align-items: center; gap: 7px;
        min-height: 36px; padding: 4px 6px; margin: 0 -6px;
        cursor: pointer; user-select: none; white-space: nowrap;
      }
      .trow:hover { background: color-mix(in srgb, var(--ink) 7%, transparent); }
      .trow .tw {
        flex: none; width: 14px; text-align: center; color: var(--muted);
        font-size: 11px;
      }
      .trow .kind { flex: none; color: var(--muted); font-size: 11px; width: 30px; }
      .trow.folder .name { font-weight: 700; }
      .trow .count {
        color: var(--muted); font-size: 11px;
        border: 1px solid var(--line); padding: 0 6px; line-height: 18px;
      }
      .trow a { text-decoration: none; }
      .trow a:hover { background: #ffff00; color: #000; }
      .kids { display: block; }
      li.folded > .kids { display: none; }
      li.folded > .trow .count { display: inline-block; }
      .trow .count { display: none; }
      .treehint { padding: 0 12px 10px; color: var(--muted); font-size: 12px; }
      .treecredit { padding: 0 12px 10px; font-size: 11px; }
      .treebar .tools button[aria-pressed="true"] { color: var(--paper); background: var(--ink); font-weight: 700; }
      .graphview { padding: 8px 6px 4px; position: relative; }
      .gzoom { position: absolute; right: 8px; top: 8px; display: flex; flex-direction: column; gap: 4px; z-index: 5; }
      .gzoom button { font: inherit; width: 28px; height: 28px; line-height: 1; padding: 0; border: 1px solid var(--line); border-radius: 6px; background: var(--paper); color: var(--ink); cursor: pointer; }
      .gzoom button:disabled { opacity: .35; cursor: default; }
      .graphview svg { display: block; width: 100%; height: auto; touch-action: none; }
      .gedge { stroke: var(--line); stroke-width: 1; }
      .gnode { cursor: pointer; }
      .gnode circle { fill: var(--paper); stroke: var(--muted); stroke-width: 1.2; }
      .gnode.dir circle { fill: var(--ink); stroke: var(--ink); }
      .gnode:hover circle { stroke: var(--ink); stroke-width: 2.2; }
      .gnode text { font-family: ui-monospace, Menlo, monospace; font-size: 10.5px; fill: var(--ink); text-anchor: middle; pointer-events: none; }
      .gnode.dir text { font-weight: 700; }
      .cardsview[hidden] { display: none; }
      .cardsview { display: grid; grid-template-columns: repeat(auto-fill, minmax(148px, 1fr)); gap: 8px; padding: 10px 12px 12px; }
      .gcard { border: 1px solid var(--line); padding: 8px 10px; }
      .gcard.file { cursor: pointer; }
      .gcard.file:hover { background: color-mix(in srgb, var(--ink) 7%, transparent); }
      .gcard.dir { cursor: pointer; }
      .gcard.dir:hover { background: color-mix(in srgb, var(--ink) 7%, transparent); }
      .gcard .kind { color: var(--muted); font-size: 11px; }
      .gcard .name { font-weight: 700; margin-top: 2px; overflow-wrap: anywhere; }
      .gcard .to { color: var(--muted); font-size: 11px; margin-top: 2px; }
      .gcard { min-width: 0; }
      .gcard .to { overflow-wrap: anywhere; }
      .tree a{color:var(--ink)}
      .treecredit a{color:var(--ink)}

  /* Motion: rows rise in quietly on load. */
  @media (prefers-reduced-motion: no-preference) {
    @keyframes pt-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .row { animation: pt-rise .5s cubic-bezier(.2,.7,.2,1) both; }
    .row:nth-of-type(2) { animation-delay: .03s; }
    .row:nth-of-type(3) { animation-delay: .06s; }
    .row:nth-of-type(4) { animation-delay: .09s; }
    .row:nth-of-type(5) { animation-delay: .12s; }
    .row:nth-of-type(6) { animation-delay: .15s; }
    .row:nth-of-type(n+7) { animation-delay: .18s; }
  }
</style>
