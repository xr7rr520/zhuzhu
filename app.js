(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const ORDER = Object.keys(window.SYMBOLS);
  const STORE_KEY = "zhuzhu-zhuyin-v1";

  const state = {
    screen: "home",
    filter: "all",
    current: "ㄅ",
    intent: "detail",
    quizAnswer: "ㄅ",
    writing: false,
    songTimer: null,
    audioReady: false
  };

  function loadStore() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch {
      return {};
    }
  }
  function saveStore(data) {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  }
  function store() {
    const s = loadStore();
    s.heard ||= {};
    s.written ||= {};
    s.quiz = s.quiz || 0;
    s.stars = s.stars || 0;
    s.stickers = s.stickers || [];
    return s;
  }
  function addStar(n = 1) {
    const s = store();
    s.stars += n;
    const milestones = [3, 8, 15, 25, 40, 60, 80, 100];
    const icons = ["⭐", "🎈", "🦋", "🍓", "🌈", "🦄", "🏆", "👑"];
    milestones.forEach((m, i) => {
      if (s.stars >= m && !s.stickers.includes(icons[i])) s.stickers.push(icons[i]);
    });
    saveStore(s);
    renderStars();
    return s.stars;
  }

  function pickVoice() {
    const voices = speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => /zh-TW|Taiwan|Mei-Jia|Meijia|Hsiao/i.test(`${v.lang} ${v.name}`)) ||
      voices.find((v) => /^zh/.test(v.lang)) ||
      voices[0] ||
      null
    );
  }
  function speak(text, rate = 0.88) {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text);
    const voice = pickVoice();
    if (voice) u.voice = voice;
    u.lang = (voice && voice.lang) || "zh-TW";
    u.rate = rate;
    u.pitch = 1.05;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  function speakSymbol(sym, withWord = true) {
    const info = SYMBOLS[sym];
    const s = store();
    s.heard[sym] = (s.heard[sym] || 0) + 1;
    saveStore(s);
    const line = withWord
      ? `${sym}，${info.name}。${info.words[0]}`
      : `${sym}，${info.name}`;
    speak(line);
  }
  function unlockAudio() {
    if (state.audioReady) return;
    state.audioReady = true;
    try {
      speechSynthesis.getVoices();
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      speechSynthesis.speak(u);
    } catch {}
  }

  function renderStars() {
    const s = store();
    const el = $("#starCount");
    if (el) el.textContent = `⭐ ${s.stars}`;
  }

  function showScreen(id) {
    state.screen = id;
    $$(".screen").forEach((n) => n.classList.toggle("hidden", n.id !== `screen-${id}`));
    if (state.songTimer) {
      clearTimeout(state.songTimer);
      state.songTimer = null;
    }
    if (window.StrokeTeacher && id !== "stroke") StrokeTeacher.stop();
    if (id === "home") renderHome();
    if (id === "learn") renderLearn();
    if (id === "detail") renderDetail();
    if (id === "write") renderWrite();
    if (id === "stroke") {
      StrokeTeacher.stop();
      StrokeTeacher.open(state.current, true);
    }
    if (id === "quiz") startQuiz();
    if (id === "combo") renderCombo();
    if (id === "song") renderSong();
    if (id === "tones") renderTones();
    if (id === "stars") renderWall();
    if (id === "parent") {}
    renderStars();
  }

  function renderHome() {
    const s = store();
    const learned = ORDER.filter((k) => (s.heard[k] || 0) + (s.written[k] || 0) > 0).length;
    $("#homeProgress").textContent = `已經認識 ${learned} / 37 個注音，累積 ${s.stars} 顆星星`;
  }

  function filteredSymbols() {
    if (state.filter === "all") return ORDER;
    return ORDER.filter((k) => SYMBOLS[k].group === state.filter);
  }

  function renderLearn() {
    const box = $("#learnGrid");
    const s = store();
    box.innerHTML = filteredSymbols()
      .map((k) => {
        const heard = s.heard[k] || 0;
        const written = s.written[k] || 0;
        const mastered = heard >= 2 && written >= 1;
        return `<button class="sym ${heard ? "heard" : ""} ${mastered ? "mastered" : ""}" data-sym="${k}">
          ${k}${mastered ? '<span class="dot">⭐</span>' : heard ? '<span class="dot">👂</span>' : ""}
        </button>`;
      })
      .join("");
    $$(".sym", box).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.current = btn.dataset.sym;
        showScreen(state.intent === "write" ? "write" : "detail");
        state.intent = "detail";
      });
    });
  }

  function renderDetail() {
    const sym = state.current;
    const info = SYMBOLS[sym];
    $("#detailSym").textContent = sym;
    $("#detailMeta").innerHTML = `<b>${info.name}</b>　${info.hint}`;
    $("#detailWords").innerHTML = info.words
      .map((w) => `<button class="word-chip" data-word="${w}">${info.emoji} ${w}</button>`)
      .join("");
    $$("#detailWords .word-chip").forEach((b) =>
      b.addEventListener("click", () => speak(`${sym}，${b.dataset.word}`))
    );
    drawStrokePreview($("#previewSvg"), sym);
  }

  function drawStrokePreview(svg, sym, highlight = -1) {
    const pack = OFFICIAL_STROKES[sym];
    if (!pack) return;
    svg.setAttribute("viewBox", "0 0 2048 2048");
    svg.innerHTML = pack.strokes
      .map((s, i) => {
        const color = highlight === i ? "#ff6b4a" : highlight > i ? "#3b2c27" : "#efd2c3";
        return `<path d="${s.d}" fill="none" stroke="${color}" stroke-width="100" stroke-linecap="round" stroke-linejoin="round"/>`;
      })
      .join("");
  }

  function playStrokes(sym) {
    state.current = sym;
    showScreen("stroke");
  }

  let canvas, ctx, drawing = false, points = [];
  function setupCanvas() {
    canvas = $("#board");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redrawBoard();
    };
    resize();
    canvas.onpointerdown = (e) => {
      drawing = true;
      points.push([]);
      addPoint(e);
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (!drawing) return;
      addPoint(e);
    };
    canvas.onpointerup = canvas.onpointercancel = () => {
      drawing = false;
    };
  }
  function addPoint(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    points[points.length - 1].push([x, y]);
    redrawBoard();
  }
  function redrawBoard() {
    if (!ctx || !canvas) return;
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "#3b2c27";
    ctx.font = `900 ${Math.floor(h * 0.62)}px "PingFang TC","Noto Sans TC",sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(state.current, w / 2, h / 2 + 8);
    ctx.restore();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#2b6dff";
    ctx.lineWidth = Math.max(10, w * 0.034);
    points.forEach((stroke) => {
      if (!stroke.length) return;
      ctx.beginPath();
      ctx.moveTo(stroke[0][0], stroke[0][1]);
      stroke.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.stroke();
    });
  }
  function clearBoard() {
    points = [];
    redrawBoard();
    $("#writePraise").textContent = "";
  }
  function scoreWriting() {
    if (!canvas || !points.flat().length) {
      $("#writePraise").textContent = "先在格子裡畫一畫喔";
      return;
    }
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    const size = 160;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const o = off.getContext("2d");
    o.fillStyle = "#000";
    o.font = `900 ${Math.floor(size * 0.72)}px "PingFang TC","Noto Sans TC",sans-serif`;
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.shadowColor = "#000";
    o.shadowBlur = 22;
    o.fillText(state.current, size / 2, size / 2 + 6);
    const target = o.getImageData(0, 0, size, size).data;
    o.clearRect(0, 0, size, size);
    o.shadowBlur = 0;
    o.lineCap = "round";
    o.lineJoin = "round";
    o.strokeStyle = "#000";
    o.lineWidth = 16;
    let pathLen = 0;
    points.forEach((stroke) => {
      if (stroke.length < 2) return;
      o.beginPath();
      stroke.forEach(([x, y], i) => {
        const nx = (x / w) * size;
        const ny = (y / h) * size;
        if (i === 0) o.moveTo(nx, ny);
        else {
          o.lineTo(nx, ny);
          const p = stroke[i - 1];
          pathLen += Math.hypot(x - p[0], y - p[1]);
        }
      });
      o.stroke();
    });
    const ink = o.getImageData(0, 0, size, size).data;
    let tInk = 0, hit = 0, extra = 0;
    for (let i = 0; i < target.length; i += 4) {
      const t = target[i + 3] > 20;
      const k = ink[i + 3] > 20;
      if (t) {
        tInk++;
        if (k) hit++;
      } else if (k) extra++;
    }
    const cover = tInk ? hit / tInk : 0;
    const neat = extra / (tInk + 1);
    const drewEnough = pathLen > Math.min(w, h) * 0.22;
    let msg = "沒關係，再跟著淡淡的字畫一次";
    let good = false;
    if (drewEnough && cover >= 0.12 && neat < 4.2) {
      msg = "太棒了！星星送給你 ⭐";
      good = true;
    } else if (drewEnough && cover >= 0.07) {
      msg = "已經很像了，星星也給你 ⭐";
      good = true;
    } else if (drewEnough) {
      msg = "有在畫喔，再大一點跟著描";
    }
    $("#writePraise").textContent = msg;
    if (good) {
      const s = store();
      s.written[state.current] = (s.written[state.current] || 0) + 1;
      saveStore(s);
      addStar(1);
      burst();
      speak("寫得很好");
    }
  }
  function renderWrite() {
    $("#writeTitle").textContent = `寫寫看　${state.current}`;
    clearBoard();
    setupCanvas();
    speakSymbol(state.current, false);
  }

  function startQuiz() {
    const pool = ORDER.slice();
    const answer = pool[Math.floor(Math.random() * pool.length)];
    state.quizAnswer = answer;
    const info = SYMBOLS[answer];
    const opts = new Set([answer]);
    (info.confusable || []).forEach((x) => opts.add(x));
    while (opts.size < 4) opts.add(pool[Math.floor(Math.random() * pool.length)]);
    const list = [...opts].sort(() => Math.random() - 0.5);
    $("#quizHint").textContent = "仔細聽，再點點看";
    $("#quizChoices").innerHTML = list
      .map((k) => `<button class="choice" data-sym="${k}">${k}</button>`)
      .join("");
    $$("#quizChoices .choice").forEach((btn) =>
      btn.addEventListener("click", () => gradeQuiz(btn))
    );
    setTimeout(() => speak(`哪一個是 ${answer}？`), 200);
  }
  function gradeQuiz(btn) {
    const guess = btn.dataset.sym;
    $$("#quizChoices .choice").forEach((b) => (b.disabled = true));
    if (guess === state.quizAnswer) {
      btn.classList.add("good");
      $("#quizHint").textContent = "答對了！";
      const s = store();
      s.quiz += 1;
      saveStore(s);
      addStar(1);
      burst();
      speak("答對了，真棒");
    } else {
      btn.classList.add("bad");
      const right = $$(`#quizChoices .choice`).find((b) => b.dataset.sym === state.quizAnswer);
      if (right) right.classList.add("good");
      $("#quizHint").textContent = `答案是 ${state.quizAnswer}`;
      speak(`答案是 ${state.quizAnswer}`);
    }
    setTimeout(startQuiz, 1400);
  }

  function renderCombo() {
    $("#comboList").innerHTML = COMBOS.map(
      (c, i) => `<button class="combo-card" data-i="${i}">
        <div class="combo-row">${c.parts.map((p) => `<span>${p}</span>`).join('<span class="plus">+</span>')}<span class="plus">＝</span><span>${c.emoji} ${c.word}</span></div>
      </button>`
    ).join("");
    $$("#comboList .combo-card").forEach((b) =>
      b.addEventListener("click", () => speak(COMBOS[+b.dataset.i].speak, 0.82))
    );
  }

  function renderSong() {
    $("#songTrack").innerHTML = ORDER.map((k) => `<div class="pill" data-sym="${k}">${k}</div>`).join("");
  }
  function playSong() {
    let i = 0;
    const run = () => {
      $$("#songTrack .pill").forEach((p, idx) => p.classList.toggle("on", idx === i));
      speak(ORDER[i], 0.95);
      i += 1;
      if (i < ORDER.length) state.songTimer = setTimeout(run, 900);
    };
    run();
  }

  function renderTones() {
    $("#toneList").innerHTML = ZHUYIN_DATA.tones
      .map(
        (t) => `<button class="tone" data-speak="${t.speak}，例如 ${t.demo}">
          <div class="mark">${t.mark.trim() || "－"}</div>
          <div><b>${t.name}</b><div style="color:var(--muted)">${t.hint}　例：${t.demo}</div></div>
        </button>`
      )
      .join("");
    $$("#toneList .tone").forEach((b) => b.addEventListener("click", () => speak(b.dataset.speak)));
  }

  function renderWall() {
    const s = store();
    const all = ["⭐", "🎈", "🦋", "🍓", "🌈", "🦄", "🏆", "👑", "🐣", "🎀", "🍀", "🎵"];
    $("#stickerWall").innerHTML = all
      .map((ic) => `<div class="sticker ${s.stickers.includes(ic) || (ic === "⭐" && s.stars) ? "" : "off"}">${ic}</div>`)
      .join("");
    $("#wallText").textContent = `星星 ${s.stars}　聽過 ${Object.keys(s.heard).length} 個　寫過 ${Object.keys(s.written).length} 個　聽音答對 ${s.quiz} 次`;
  }

  function burst() {
    const box = $("#confetti");
    box.innerHTML = "";
    const colors = ["#ff6b4a", "#ffd15a", "#4f8cff", "#2fce8a", "#9b7dff", "#ff9ec8"];
    for (let i = 0; i < 24; i++) {
      const el = document.createElement("i");
      el.style.left = Math.random() * 100 + "%";
      el.style.background = colors[i % colors.length];
      el.style.animationDuration = 0.8 + Math.random() * 0.6 + "s";
      box.appendChild(el);
    }
    setTimeout(() => (box.innerHTML = ""), 1300);
  }

  function bind() {
    document.body.addEventListener("pointerdown", unlockAudio, { once: false });
    $$("[data-go]").forEach((b) =>
      b.addEventListener("click", () => {
        if (b.dataset.intent) state.intent = b.dataset.intent;
        showScreen(b.dataset.go);
      })
    );
    $$("[data-filter]").forEach((b) =>
      b.addEventListener("click", () => {
        state.filter = b.dataset.filter;
        $$("[data-filter]").forEach((x) => x.classList.toggle("on", x === b));
        renderLearn();
      })
    );
    const tap = (id, fn) => $(id) && $(id).addEventListener("click", fn);
    tap("#btnSpeak", () => speakSymbol(state.current, true));
    tap("#btnSpeakSoft", () => speak(state.current, 0.75));
    tap("#btnStrokes", () => playStrokes(state.current));
    tap("#btnGoWrite", () => showScreen("write"));
    document.addEventListener("zhuzhu-speak", (e) => speak(e.detail, 0.92));
    document.addEventListener("zhuzhu-burst", burst);
    document.addEventListener("zhuzhu-current", (e) => { state.current = e.detail; });
    if (window.StrokeTeacher) StrokeTeacher.bind();
    tap("#btnClear", clearBoard);
    tap("#btnScore", scoreWriting);
    tap("#btnWriteSpeak", () => speakSymbol(state.current, false));
    tap("#btnPrev", () => navSym(-1));
    tap("#btnNext", () => navSym(1));
    tap("#btnQuizSpeak", () => speak(`哪一個是 ${state.quizAnswer}？`));
    tap("#btnSong", playSong);
    tap("#btnReset", () => {
      if (confirm("要清空星星和練習紀錄嗎？")) {
        localStorage.removeItem(STORE_KEY);
        renderStars();
        speak("重新開始");
      }
    });
    window.addEventListener("resize", () => {
      if (state.screen === "write") setupCanvas();
    });
  }
  function navSym(dir) {
    const list = filteredSymbols();
    const i = Math.max(0, list.indexOf(state.current));
    state.current = list[(i + dir + list.length) % list.length];
    if (state.screen === "write") renderWrite();
    else {
      showScreen("detail");
    }
  }

  function boot() {
    try {
      if (window.OFFICIAL_STROKES) {
        Object.keys(OFFICIAL_STROKES).forEach((k) => {
          if (SYMBOLS[k]) SYMBOLS[k].strokes = OFFICIAL_STROKES[k].count;
        });
      }
      bind();
      showScreen("home");
      if (window.speechSynthesis) {
        speechSynthesis.getVoices();
        speechSynthesis.onvoiceschanged = () => pickVoice();
      }
      if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      }
    } catch (err) {
      const el = document.getElementById("homeProgress");
      if (el) el.textContent = "頁面已打開。若按鈕沒反應，請用 Safari 開啟這個檔案。";
      console.error(err);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
