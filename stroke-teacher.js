/* 注音筆順教室：沿着教育部筆跡逐步播放 */
window.StrokeTeacher = (() => {
  const VB = 2048;
  const player = {
    sym: "ㄕ",
    index: 0,
    playing: false,
    speed: 1.15,
    raf: 0,
    mode: "demo"
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function data(sym) {
    return window.OFFICIAL_STROKES[sym];
  }

  function speak(text) {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const ev = new CustomEvent("zhuzhu-speak", { detail: text });
      document.dispatchEvent(ev);
    }
  }

  function paintStage(progress) {
    const pack = data(player.sym);
    if (!pack) return;
    const svg = $("#strokeSvg");
    const chips = $("#strokeChips");
    const coach = $("#strokeCoach");
    const n = pack.strokes.length;
    const cur = Math.min(player.index, n - 1);
    const st = pack.strokes[cur];

    svg.setAttribute("viewBox", `0 0 ${VB} ${VB}`);
    const ghost = pack.strokes
      .map((s, i) => {
        const done = i < player.index || (i === player.index && progress >= 1);
        const active = i === player.index && progress < 1;
        const color = done ? "#2b241f" : active ? "#ff6b4a" : "#ead3c4";
        const w = active ? 118 : 96;
        return `<path class="sk ${active ? "run" : ""}" data-i="${i}" d="${s.d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="miter" stroke-miterlimit="10"/>`;
      })
      .join("");

    svg.innerHTML = `
      <rect x="70" y="70" width="1908" height="1908" rx="80" fill="#fffdf8" stroke="#f1d5c4" stroke-width="18"/>
      <line x1="1024" y1="110" x2="1024" y2="1938" stroke="#f6ddd0" stroke-width="10"/>
      <line x1="110" y1="1024" x2="1938" y2="1024" stroke="#f6ddd0" stroke-width="10"/>
      ${ghost}
      <g id="penLayer"></g>
    `;

    const paths = $$("path.sk", svg);
    paths.forEach((p, i) => {
      const len = p.getTotalLength();
      if (i > player.index) {
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
      } else if (i < player.index) {
        p.style.strokeDasharray = "none";
        p.style.strokeDashoffset = "0";
      } else {
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len * (1 - progress)}`;
        const pt = p.getPointAtLength(Math.max(0, Math.min(len, len * progress)));
        const pen = $("#penLayer", svg);
        const start = pack.strokes[i].start;
        pen.innerHTML = `
          <circle cx="${start[0]}" cy="${start[1]}" r="42" fill="#2fce8a" stroke="#fff" stroke-width="16"/>
          <circle cx="${pt.x}" cy="${pt.y}" r="54" fill="#ff6b4a" stroke="#fff" stroke-width="18">
            <animate attributeName="r" values="50;58;50" dur="0.7s" repeatCount="indefinite"/>
          </circle>
        `;
      }
    });

    chips.innerHTML = pack.strokes
      .map((s, i) => `<button class="chip ${i === player.index ? "on" : ""} ${i < player.index ? "done" : ""}" data-i="${i}">${i + 1}<small>${s.kind}</small></button>`)
      .join("");
    $$("#strokeChips .chip").forEach((b) =>
      b.addEventListener("click", () => {
        stop();
        player.index = +b.dataset.i;
        paintStage(0);
        playCurrent();
      })
    );

    const info = window.SYMBOLS[player.sym] || {};
    coach.innerHTML = `<b>第 ${cur + 1} / ${n} 筆　${st.kind}</b><span>${st.tip}</span><em>${pack.note}</em>`;
    $("#strokeHeading").textContent = `${player.sym}　${info.name || ""}　共 ${n} 筆`;
  }

  function stop() {
    player.playing = false;
    if (player.raf) cancelAnimationFrame(player.raf);
  }

  function playCurrent(then) {
    const pack = data(player.sym);
    if (!pack) return;
    paintStage(0);
    const live = document.querySelector(`#strokeSvg path.sk[data-i="${player.index}"]`);
    const len = live ? live.getTotalLength() : 800;
    const ms = Math.max(560, Math.min(2600, (len / 1.55) * player.speed));
    const st = pack.strokes[player.index];
    document.dispatchEvent(new CustomEvent("zhuzhu-speak", { detail: st.say }));
    player.playing = true;
    const t0 = performance.now();
    const tick = (now) => {
      if (!player.playing) return;
      const p = Math.min(1, (now - t0) / ms);
      paintStage(p);
      if (p < 1) player.raf = requestAnimationFrame(tick);
      else {
        player.playing = false;
        if (then) then();
      }
    };
    player.raf = requestAnimationFrame(tick);
  }

  function playAll() {
    stop();
    player.index = 0;
    paintStage(0);
    const pack = data(player.sym);
    document.dispatchEvent(
      new CustomEvent("zhuzhu-speak", { detail: `來看 ${player.sym}，一共 ${pack.count} 筆` })
    );
    const next = () => {
      playCurrent(() => {
        if (player.index < pack.count - 1) {
          player.index += 1;
          setTimeout(next, 280);
        } else {
          document.dispatchEvent(new CustomEvent("zhuzhu-speak", { detail: "寫完了，很棒" }));
          document.dispatchEvent(new CustomEvent("zhuzhu-burst"));
        }
      });
    };
    setTimeout(next, 500);
  }

  function step(dir) {
    const pack = data(player.sym);
    stop();
    player.index = Math.max(0, Math.min(pack.count - 1, player.index + dir));
    paintStage(0);
    playCurrent();
  }

  function renderPicker() {
    const box = $("#strokePicker");
    const groups = window.ZHUYIN_DATA.groups;
    box.innerHTML = groups
      .map((g) => {
        const cells = g.items
          .map((k) => `<button class="mini ${k === player.sym ? "on" : ""}" data-sym="${k}">${k}</button>`)
          .join("");
        return `<div class="pick-row"><span>${g.name}</span><div class="pick-syms">${cells}</div></div>`;
      })
      .join("");
    $$("#strokePicker .mini").forEach((b) =>
      b.addEventListener("click", () => open(b.dataset.sym, true))
    );
  }

  function open(sym, autoplay = true) {
    player.sym = sym;
    player.index = 0;
    document.dispatchEvent(new CustomEvent("zhuzhu-current", { detail: sym }));
    stop();
    renderPicker();
    paintStage(0);
    if (autoplay) playAll();
  }

  function setSpeed(v) {
    player.speed = v;
    $$("[data-speed]").forEach((b) => b.classList.toggle("on", +b.dataset.speed === v));
  }

  function bind() {
    $("#btnStrokePlay")?.addEventListener("click", playAll);
    $("#btnStrokeReplay")?.addEventListener("click", () => {
      stop();
      player.index = 0;
      paintStage(0);
      playCurrent();
    });
    $("#btnStrokePrev")?.addEventListener("click", () => step(-1));
    $("#btnStrokeNext")?.addEventListener("click", () => step(1));
    $$("[data-speed]").forEach((b) => b.addEventListener("click", () => setSpeed(+b.dataset.speed)));
  }

  return { open, bind, playAll, stop, player };
})();
