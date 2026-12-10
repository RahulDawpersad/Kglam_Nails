        /* ===== EDIT ME ===== */
        var WHATSAPP = "27622689542";      // WhatsApp number, country code first
        var SHOW_EMPTY_SLOTS = false;      // true shows dashed "Your photo here" boxes for missing photos
        var SLOTS = 4;                     // empty slots: images/work-1.jpg ... images/work-4.jpg
        var PHOTOS = [                     // gallery photos (hands.jpg and feet.jpg are already in the hero)
            { s: "images/P1.jpg", a: "Kglam Nails set 1", c: "" },
            { s: "images/P2.jpg", a: "Kglam Nails set 2", c: "" },
            { s: "images/P3.jpg", a: "Kglam Nails set 3", c: "" },
            { s: "images/P4.jpg", a: "Kglam Nails set 4", c: "" }
        ];
        var M = {
            g: [[1, "Gelx hands & feet", 200, "2 nail art free"], [2, "Gelx hands", 150], [3, "Gelx feet", 100]],
            o: [[4, "Gel hands & feet", 130], [5, "Gel hands", 80], [6, "Gel feet", 80]],
            e: [[7, "Soak off", 50]]
        };
        /* =================== */
        var $ = function (i) { return document.getElementById(i) }, I = {}, sel = {}, qty = 0;
        function build() {
            for (var k in M) {
                var h = ""; M[k].forEach(function (i) {
                    I[i[0]] = { n: i[1], p: i[2] };
                    h += '<li><button class="item" data-id="' + i[0] + '" aria-pressed="false"><span class="nm">' + i[1].replace("&", "&amp;") + (i[3] ? '<small>♥ ' + i[3] + '</small>' : '') + '</span><span class="dots"></span><span class="pr">R' + i[2] + '</span><span class="tick" aria-hidden="true"></span></button></li>'
                }); $("m-" + k).innerHTML = h
            }
        }
        function sync() {
            var t = 0, n = 0, m = [];
            document.querySelectorAll(".item").forEach(function (b) { var i = b.dataset.id, on = !!sel[i]; b.setAttribute("aria-pressed", on); if (on) { t += I[i].p; n++; m.push(I[i].n) } });
            $("qv").textContent = qty; $("artnote").textContent = sel[1] ? "2 free included with Gelx hands & feet" : "First 2 free with Gelx hands & feet";
            if (qty) { var paid = sel[1] ? Math.max(0, qty - 2) : qty; t += paid * 5; n++; m.push("Nail art ×" + qty + (sel[1] ? " (2 free)" : "")) }
            $("est").classList.toggle("on", n > 0); $("tot").textContent = "R" + t; $("cnt").textContent = n + (n === 1 ? " item" : " items") + " · estimate";
            $("go").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi Kglam Nails, I’d like to book an appointment. " + (m.length ? "Services: " + m.join(", ") + ". Estimate: R" + t + "." : ""))
        }
        document.querySelector(".panels").addEventListener("click", function (e) { var b = e.target.closest(".item"); if (b) { sel[b.dataset.id] = !sel[b.dataset.id]; sync() } });
        $("qm").onclick = function () { qty = Math.max(0, qty - 1); sync() };
        $("qp").onclick = function () { qty = Math.min(20, qty + 1); sync() };
        $("clr").onclick = function () { sel = {}; qty = 0; sync() };
        /* gallery */
        var lb = $("lb"), L = [], cur = 0;
        function show(i) { cur = (i + L.length) % L.length; var im = L[cur]; $("lbi").src = im.src; $("lbi").alt = im.alt; var c = im.parentNode.querySelector("figcaption"); $("lbc").textContent = c ? c.textContent : "" }
        function openLb(im) { L = [].slice.call(document.querySelectorAll("#gal figure:not(.ph) img")); show(L.indexOf(im)); lb.showModal() }
        function gallery() {
            /* never show a photo twice: skip anything already in the hero or listed twice */
            var seen = {};
            document.querySelectorAll(".duo img").forEach(function (i) { seen[i.getAttribute("src")] = 1 });
            var all = PHOTOS.filter(function (p) { return !seen[p.s] && (seen[p.s] = 1) }),
                cam = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
            for (var n = 1; n <= SLOTS; n++)all.push({ s: "images/work-" + n + ".jpg", a: "Kglam Nails nail set " + n, c: "", e: 1 });
            all.forEach(function (p, i) {
                var f = document.createElement("figure"), im = new Image(); f.hidden = true; f.className = "rv"; im.alt = p.a; f.appendChild(im); $("gal").appendChild(f);
                im.onload = function () {
                    f.hidden = false; f.tabIndex = 0; f.setAttribute("role", "button"); f.setAttribute("aria-label", "View photo: " + p.a);
                    if (p.c) { var c = document.createElement("figcaption"); c.textContent = p.c; f.appendChild(c) }
                    f.onclick = function () { openLb(im) }; f.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(im) } }; io && io.observe(f); if (!io) f.classList.add("in")
                };
                im.onerror = function () { if (SHOW_EMPTY_SLOTS && p.e) { f.className = "ph rv in"; f.innerHTML = cam + "<b>Your photo here</b><span>Save a photo as</span><code>" + p.s + "</code>"; f.hidden = false } else f.remove() };
                im.src = p.s
            })
        }
        $("lbx").onclick = function () { lb.close() }; $("lbp").onclick = function () { show(cur - 1) }; $("lbn").onclick = function () { show(cur + 1) };
        lb.addEventListener("click", function (e) { if (e.target === lb) lb.close() });
        lb.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1) });
        /* reveal, theme, year */
        var io = ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion:reduce)").matches) ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }) }, { threshold: .12 }) : null;
        build(); sync(); gallery();
        document.querySelectorAll(".rv").forEach(function (el) { io ? io.observe(el) : el.classList.add("in") });
        $("theme").onclick = function () { var r = document.documentElement, d = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches; r.dataset.theme = d ? "light" : "dark" };
        $("yr").textContent = new Date().getFullYear();