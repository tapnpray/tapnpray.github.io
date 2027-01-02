/* Tap N Pray: saving in the cloud with a private code.
   © 2026–2027 Tap N Pray, https://tapnpray.com. Terms: LICENSE.md
   Loaded by index.html only when it is on, or when someone opens it in Settings.

   Six words are the whole secret. This phone stretches them into a key, locks everything with it, and sends
   only the locked copy and a fingerprint to a small Cloudflare Worker. The words never leave the phone by
   themselves, so a lost code can't be recovered.

   Everything kept is one flat list: { "n/Psalm 23:1": note, "r/Mark 4": when read, ... }. `base` is the list
   as this phone and the cloud last agreed. Comparing both sides with it shows who added, changed or removed what.
   localStorage: myCloud { w words, k stretched key, v number of the copy (-1: fetch it again), at when saved },
   myCloudBase, and myCloudSent (a save whose answer may never have arrived). */
const CloudSave = (() => {
  const URL_ = window.CLOUD_URL || "https://tapnpray-saves.tapnpray.workers.dev";
  const ROUNDS = 600000, KEY = "myCloud", BASE = "myCloudBase", SENT = "myCloudSent";
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64 = bytes => { let s = ""; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const put = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const state = () => { const s = get(KEY); return s && s.w && s.k ? s : null; };

  /* ---- The code ---- */
  let list = null;
  async function wordList() {
    if (!list) list = (await fetch("/cloud-words.txt").then(r => { if (!r.ok) throw new Error("words"); return r.text(); })).trim().split(" ");
    return list;
  }
  async function newWords() {
    const all = await wordList(); // 2,048 words, so 11 bits each
    return [...crypto.getRandomValues(new Uint16Array(6))].map(n => all[n % 2048]).join(" ");
  }
  // Six words out of whatever was typed, pasted or scanned.
  function findWords(text) {
    const t = String(text).toLowerCase(), m = /code[:=]\s*((?:[a-z]+[^a-z]+){5}[a-z]+)/.exec(t);
    const w = (m ? m[1] : t).split(/[^a-z]+/).filter(Boolean);
    return w.length === 6 ? w.join(" ") : null;
  }
  async function stretch(words) {
    const k = await crypto.subtle.importKey("raw", enc.encode(words), "PBKDF2", false, ["deriveBits"]);
    return b64(new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode("tapnpray.com cloud 1"), iterations: ROUNDS }, k, 256)));
  }
  async function keys(k) {
    const root = await crypto.subtle.importKey("raw", unb64(k), "HKDF", false, ["deriveBits", "deriveKey"]);
    const how = info => ({ name: "HKDF", hash: "SHA-256", salt: new Uint8Array(0), info: enc.encode(info) });
    const id = new Uint8Array(await crypto.subtle.deriveBits(how("id"), root, 256));
    return { id: [...id].map(x => x.toString(16).padStart(2, "0")).join(""), lock: await crypto.subtle.deriveKey(how("lock"), root, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]) };
  }
  async function lock(key, map) {
    const iv = crypto.getRandomValues(new Uint8Array(12)), data = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(JSON.stringify(map))));
    const out = new Uint8Array(12 + data.length); out.set(iv); out.set(data, 12);
    return b64(out);
  }
  async function unlock(key, text) {
    const b = unb64(text);
    return clean(JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.subarray(0, 12) }, key, b.subarray(12)))));
  }
  async function ask(path, body) {
    const text = JSON.stringify(body), stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch(URL_ + path, { method: "POST", body: text, keepalive: text.length < 60000, signal: stop.signal });
      if (![200, 404, 409].includes(r.status)) throw new Error(`cloud ${r.status}`);
      return { status: r.status, ...(await r.json()) };
    } finally { clearTimeout(timer); }
  }

  /* ---- The list ---- */
  const int = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
  const isVerse = ref => { const p = parseRef(ref); return !!p && isChapter(`${p.book} ${p.chapter}`) && int(Number(p.verse), 1, 176); };
  const when = t => typeof t === "number" && t >= 0 && t < 1e11;
  const isDay = s => /^\d{4}-\d\d-\d\d$/.test(s);
  const CHECK = {
    f: (k, v) => isVerse(k) && when(v),
    h: (k, v) => isVerse(k) && v && when(v.t) && Array.isArray(v.r) && v.r.length > 0 && v.r.length < 200 && v.r.every(r => Array.isArray(r) && r.length === 3 && int(r[0], 0, 200) && int(r[1], r[0], 200) && int(r[2], 0, 3)),
    n: (k, v) => isVerse(k) && v && when(v.t) && typeof v.x === "string" && v.x.length > 0 && v.x.length <= NOTE_MAX,
    r: (k, v) => isChapter(k) && when(v),
    p: (k, v) => BOOKS.includes(k) && Array.isArray(v) && isChapter(`${k} ${v[0]}`) && int(v[1], 1, 176) && when(v[2]),
    c: (k, v) => isDay(k) && Array.isArray(v) && v[0] >= 0 && v[0] <= 86400 && int(v[1], 0, 1),
    s: (k, v) => ({ page: ["light", "dark"].includes(v), pace: ["slow", "fast"].includes(v), calm: v !== "piano" && Object.hasOwn(CALMS, v), ring: v === 0, tips: v === 0, at: int(v, 0, 1439), size: int(v, 0, SIZES.length - 1) })[k] === true,
    x: (k, v) => k === "ribbon" ? isChapter(v) : k === "streak" ? Array.isArray(v) && int(v[0], 1, 20000) && isDay(v[1])
      : k === "plan" && !!v && PLAN_MINS.includes(v.mins) && (v.book === null || (BOOKS.includes(v.book) && !!v.part && Array.isArray(v.part.to) && v.part.to.length === 2 && [...v.part.to, v.part.n, v.part.of, v.part.min].every(n => int(n, 1, 5000)))) && when(v.done) && when(v.count) && (v.ribbon === null || isChapter(v.ribbon))
  };
  // Keeps well-formed entries. Kinds this version doesn't know are left alone, so a newer phone's things survive.
  function clean(map) {
    const out = {};
    Object.entries(map || {}).forEach(([k, v]) => { const c = CHECK[k[0]]; try { if (k[1] === "/" && (!c || c(k.slice(2), v))) out[k] = v; } catch (e) { /* not well formed */ } });
    return out;
  }
  // What this phone keeps now. Settings at their usual value are left out.
  function snapshot() {
    const m = get(MARKS_KEY) || {}, s = get(SETTINGS_KEY) || {}, p = get(PLAN_KEY) || {}, out = {};
    const add = (kind, o, f = x => x) => Object.entries(o || {}).forEach(([k, v]) => { out[`${kind}/${k}`] = f(v, k); });
    add("f", m.fav); add("h", m.hl, h => ({ t: h.t, r: h.r })); add("n", m.note, n => ({ t: n.t, x: n.x })); add("r", get(READING_KEY), t => Number(t) || 1);
    add("p", p.places, (at, b) => [Number(at[0]), Number(at[1]), Number((p.since || {})[b]) || 0]);
    add("c", get(CIRCLE_KEY), d => [d[0], d[1] ? 1 : 0]);
    add("s", { page: s.page, pace: s.pace, calm: s.calm, ring: s.ring === false ? 0 : 1, tips: s.tips === false ? 0 : 1, at: s.at === 1200 ? null : s.at, size: sizeStep === 1 ? null : sizeStep });
    if (m.ribbon) out["x/ribbon"] = m.ribbon;
    const book = p.book && p.part && (p.places || {})[p.book] ? p.book : null, t = p.part || {};
    if (book || (p.mins && p.mins !== 3) || p.done) out["x/plan"] = { book, mins: p.mins || 3, part: book ? { to: t.to, n: t.n, of: t.of, min: t.min } : null, done: Number(p.done) || 0, count: Number(p.count) || 0, ribbon: p.ribbon || null, path: !!(book && p.path) };
    const last = localStorage.getItem("lastVisit");
    if (last) out["x/streak"] = [parseInt(localStorage.getItem("streak"), 10) || 1, last];
    return clean(out);
  }
  const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
  const every = (...maps) => new Set(maps.flatMap(m => Object.keys(m)));
  // Minutes and the day's first visit change all the time, so they wait until something else is saved or the app is left.
  const quiet = (k, a, b) => k === "x/streak" || (k[0] === "c" && a && b && a[1] === b[1]);
  const differ = (a, b, loud) => [...every(a, b)].some(k => !same(a[k], b[k]) && !(loud && quiet(k, a[k], b[k])));

  // base: what both sides last agreed on. mine, theirs: the two sides now.
  function merge(base, mine, theirs) {
    const out = {};
    every(mine, theirs, base).forEach(k => {
      const b = base[k], m = mine[k], t = theirs[k], v = !CHECK[k[0]] ? t : same(m, t) || same(t, b) ? m : same(m, b) ? t : both(k, b, m, t);
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  // Changed on both sides.
  function both(k, b, m, t) {
    if (m === undefined || t === undefined) return m === undefined ? t : m; // removed here, changed there: keep it
    switch (k[0]) {
      case "f": case "r": return Math.max(m, t);
      case "h": return m.t >= t.t ? m : t;
      case "n": {
        if (m.x === t.x || m.x.includes(t.x)) return { t: Math.max(m.t, t.t), x: m.x };
        if (t.x.includes(m.x)) return { t: Math.max(m.t, t.t), x: t.x };
        const [old, late] = m.t < t.t ? [m, t] : [t, m], x = `${old.x}\n${late.x}`;
        return x.length <= NOTE_MAX && !(b && (old.x.includes(b.x) || late.x.includes(b.x))) ? { t: late.t, x } : late;
      }
      case "p": return m[2] !== t[2] ? (m[2] > t[2] ? m : t) : before(m, t) ? t : m; // the newer time through, or the place further on
      case "c": return [Math.min(86400, Math.round((b ? Math.max(m[0], t[0], m[0] + t[0] - b[0]) : Math.max(m[0], t[0])) * 10) / 10), Math.max(m[1], t[1])];
      case "s": return b === undefined ? t : m;
    }
    if (k === "x/streak") { // two runs of days that touch are one run
      const day = s => Math.round(Date.parse(s + "T00:00Z") / 86400000), [old, late] = day(m[1]) < day(t[1]) ? [m, t] : [t, m], from = day(late[1]) - late[0] + 1;
      return day(old[1]) >= from - 1 ? [day(late[1]) - Math.min(from, day(old[1]) - old[0] + 1) + 1, late[1]] : late;
    }
    if (k === "x/plan") {
      if (!m.book || !t.book) return m.book ? m : t;
      if (m.book === t.book && m.mins === t.mins) return { ...(m.part.n >= t.part.n ? m : t), done: Math.max(m.done, t.done), count: Math.max(m.count, t.count) };
      return b === undefined || t.done > m.done ? t : m;
    }
    return b === undefined ? t : m;
  }

  // Lays a list down as what this phone keeps, and repaints what shows it.
  async function apply(map, was) {
    const of = kind => Object.fromEntries(Object.entries(map).filter(([k]) => k.startsWith(kind + "/")).map(([k, v]) => [k.slice(2), v]));
    const places = {}, since = {}, days = of("c"), had = get(CIRCLE_KEY) || {}, s = of("s"), now = get(SETTINGS_KEY) || {}, p = map["x/plan"];
    Object.entries(of("p")).forEach(([b, [c, v, t]]) => { places[b] = [c, v]; since[b] = t; });
    Object.keys(days).forEach(d => { days[d] = [days[d][0], days[d][1] ? (had[d] && had[d][1]) || 2 : 0]; }); // closed elsewhere: no second celebration
    put(MARKS_KEY, { fav: of("f"), hl: of("h"), note: of("n"), ribbon: map["x/ribbon"] || null });
    put(READING_KEY, of("r"));
    put(PLAN_KEY, { ...(p || { book: null, mins: 3, part: null, done: 0, count: 0, ribbon: null, path: false }), places, since });
    put(CIRCLE_KEY, days);
    put(SETTINGS_KEY, { ...now, page: s.page || "auto", pace: s.pace || "normal", calm: s.calm || "piano", ring: s.ring !== 0, tips: s.tips !== 0, at: s.at === undefined ? 1200 : s.at });
    const streak = map["x/streak"], newStreak = streak && !same(streak, was["x/streak"]);
    if (newStreak) { localStorage.setItem("streak", streak[0]); localStorage.setItem("lastVisit", streak[1]); }
    loadMarks(); loadReading(); loadPlan(); loadCircle(); loadSettings();
    if ((s.size === undefined ? 1 : s.size) !== sizeStep) setSize(s.size === undefined ? 1 : s.size);
    useSettings();
    if (newStreak && $("planLine").classList.contains("show")) updateStreak(false);
    repaintPage(); paintReading();
    if (openPanelEl === $("keptPanel")) renderKept();
    // The place moved on another phone, or chapters were read there: work out the next part again.
    if (plan.book && (!same(map[`p/${plan.book}`], was[`p/${plan.book}`]) || !same(p, was["x/plan"]) || Object.keys(of("r")).some(k => was[`r/${k}`] === undefined))) {
      if (!rawBible[translation]) await loadTranslation(translation).catch(() => {});
      if (rawBible[translation] && (await readyPlan()) && plan.book && !midPart()) { findPart(); savePlan(); paintReading(); }
    }
  }
  const midPart = () => !!(turn || walk || (partSession && bibleReaderEl.classList.contains("up")));

  /* ---- Keeping in step ---- */
  let busy = false, next = null, failed = false, wait = 30000, retryAt = 0, pulledAt = 0;
  // pull: look for news from other phones too. loud: only if something other than minutes changed.
  async function sync({ pull = false, loud = false } = {}) {
    if (busy) { next = { pull: pull || !!(next && next.pull), loud: loud && (!next || next.loud) }; return; }
    const st = state();
    if (!st) return;
    busy = true;
    try { if (await once(st, pull, loud)) { failed = false; wait = 30000; retryAt = 0; } }
    catch (e) { console.warn("Cloud:", e); failed = true; retryAt = Date.now() + wait; wait = Math.min(wait * 2, 900000); }
    busy = false;
    showState();
    if (next) { const n = next; next = null; sync(n); }
  }
  async function once(st, pull, loud) {
    const mine = snapshot(), had = get(BASE);
    let base = had || {}, v = had ? st.v : -1, theirs = base;
    if (!pull && v > 0 && !differ(mine, base, loud)) return true;
    const key = await keys(st.k), sent = get(SENT);
    const take = async r => { v = r.v; theirs = await unlock(key.lock, r.data); if (sent && r.data.startsWith(sent.head)) base = sent.from; }; // our own last save, whose answer was lost
    if (pull || v < 1 || sent) { // after a lost answer, see what the cloud has before saving again
      const r = await ask("/get", { id: key.id, v });
      if (r.status === 404) return gone(st);
      if (r.data) await take(r);
      pulledAt = Date.now();
    }
    let all = merge(base, mine, theirs);
    for (let tries = 0; differ(all, theirs); tries++) {
      if (tries > 4) throw new Error("busy");
      const data = await lock(key.lock, all);
      if (!still(st)) return false;
      put(SENT, { head: data.slice(0, 40), from: mine });
      const r = await ask("/put", { id: key.id, v, data });
      if (r.status === 404) return gone(st);
      if (r.status === 200) { v = r.v; break; }
      await take(r);
      all = merge(base, mine, theirs);
    }
    if (!still(st)) return false; // turned off or erased meanwhile
    const latest = snapshot(), end = merge(mine, latest, all), at = Date.now();
    if (!differ(end, latest)) { put(BASE, all); put(KEY, { ...st, v, at }); }
    else if (midPart()) { put(BASE, mine); put(KEY, { ...st, v: -1, at }); } // don't move the page under a reader: take it in later
    else { await layIn(end, latest); put(BASE, all); put(KEY, { ...st, v, at }); }
    localStorage.removeItem(SENT);
    if (differ(end, all, true)) cloudSoon();
    return true;
  }
  // Writes first and repaints after, so a slow repaint can't leave the two out of step.
  async function layIn(map, was) { const p = apply(map, was); p.catch(e => console.warn("Cloud:", e)); }
  const still = st => { const now = state(); return !!now && now.k === st.k; };
  function forget() { [KEY, BASE, SENT].forEach(k => localStorage.removeItem(k)); failed = false; retryAt = 0; }
  function gone(st) {
    if (still(st)) { forget(); showToast("The cloud copy was deleted. Everything is still on this phone."); }
    return false;
  }
  function showState() {
    if (openPanelEl !== $("settingsPanel")) return;
    const say = document.querySelector("#set-cloud + small");
    if (!!say && state() && $("settingsBody").querySelector('[data-set="cloudsee"]')) say.textContent = saying(); else renderSettings();
  }
  function saying() {
    const s = state();
    if (!s) return "";
    if (failed) return "Waiting for a connection";
    const m = Math.floor((Date.now() - s.at) / 60000), d = new Date(s.at);
    return !s.at || m < 2 ? "Saved just now" : m < 60 ? `Saved ${m} minutes ago` : `Saved ${isToday(s.at / 1000) ? "today" : d.toLocaleDateString("en-US", { month: "long", day: "numeric" })} at ${d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) sync(); else if (Date.now() - pulledAt > 30000) sync({ pull: true }); });
  window.addEventListener("pagehide", () => sync());
  window.addEventListener("online", () => { if (failed) sync({ pull: true }); });
  setInterval(() => { const s = state(); if (!s || document.hidden) return; if (failed ? Date.now() > retryAt : s.v < 1 && !midPart()) sync({ pull: true }); }, 5000);

  /* ---- Turning it on, and another phone ---- */
  async function begin(words, v) {
    const k = await stretch(words), key = await keys(k), mine = snapshot();
    if (v === 0) { // a new code
      const r = await ask("/put", { id: key.id, v: 0, data: await lock(key.lock, mine) });
      if (r.status !== 200) throw new Error("taken");
      put(BASE, mine); put(KEY, { w: words, k, v: r.v, at: Date.now() });
      return true;
    }
    const r = await ask("/get", { id: key.id, v: -1 });
    if (r.status === 404) return false;
    await unlock(key.lock, r.data); // make sure it opens before this phone counts on it
    forget();
    put(BASE, {}); put(KEY, { w: words, k, v: -1, at: 0 });
    await sync({ pull: true });
    return true;
  }
  const track = name => { if (typeof trackAppEvent === "function") trackAppEvent(name); };
  const card = (html, focus) => { $("moveBody").innerHTML = `<div class="cloud-card">${html}</div>`; openPanel($("moveCard"), focus && $(focus)); };
  const back = () => { renderSettings(); openPanel($("settingsPanel")); };
  const grid = words => `<ol class="cloud-words">${words.split(" ").map(w => `<li>${w}</li>`).join("")}</ol>`;
  let starting = false;
  async function turnOn() {
    if (starting) return;
    starting = true;
    try {
      if (!state()) { addTime(0, true); await begin(await newWords(), 0); askToPersist(); track("cloud_on"); }
      showWords(true);
    } catch (e) { console.warn("Cloud:", e); renderSettings(); showToast("Couldn't turn it on. Check your connection and try again."); }
    starting = false;
  }
  function showWords(fresh) {
    const w = state().w;
    card(`<h2>Your private code</h2>${fresh ? `<p>It’s on. These six words bring everything back on any phone.</p>` : `<p>On your other phone, open Settings, tap <b>I have a code</b>, and scan this.</p><div class="cloud-qr">${square(`https://tapnpray.com/#code=${w.replace(/ /g, "-")}`)}</div><p>No camera? Type the six words.</p>`}${grid(w)}` +
      `<p>${fresh ? "Keep them somewhere safe. We never see them, so we can’t find them for you." : "Anyone with this code can read your notes, so keep it to yourself."}</p><button type="button" class="wide" id="cloudSend">Send it to myself</button><button type="button" class="soft" id="cloudDone">${fresh ? "I’ve saved it" : "Close"}</button>`, "cloudSend");
    $("cloudDone").onclick = back;
    $("cloudSend").onclick = () => {
      const text = `My Tap N Pray code: ${w}\n\nTo bring everything back, open tapnpray.com, then Settings, then “I have a code”.`;
      if (navigator.share) navigator.share({ text }).catch(e => { if (e && e.name !== "AbortError") copyText(text, "Code copied"); }); else copyText(text, "Code copied");
    };
  }
  function turnOff() {
    card(`<h2>Stop saving in the cloud?</h2><p>Everything stays on this phone either way.</p><button type="button" class="wide" id="cloudStop">Stop, and keep the cloud copy</button><button type="button" class="soft warn" id="cloudDrop">Stop, and delete the cloud copy</button><button type="button" class="soft" id="cloudStay">Keep saving</button>`, "cloudStay");
    $("cloudStay").onclick = back;
    $("cloudStop").onclick = () => { const w = state() && state().w; forget(); if (w) { card(`<h2>Saving is off</h2><p>To use that copy again, you’ll need these six words.</p>${grid(w)}<button type="button" class="wide" id="cloudDone">Done</button>`, "cloudDone"); $("cloudDone").onclick = back; } else back(); };
    $("cloudDrop").onclick = async () => {
      const st = state(), b = $("cloudDrop");
      if (!st) { back(); return; }
      b.disabled = true;
      try { await ask("/delete", { id: (await keys(st.k)).id }); if (still(st)) forget(); back(); showToast("The cloud copy is deleted"); }
      catch (e) { b.disabled = false; showToast("Couldn't delete it. Check your connection and try again."); }
    };
  }
  async function join(words, button) {
    const was = button && button.textContent;
    if (button) { button.disabled = true; button.textContent = "Bringing it back…"; }
    try {
      if (state() && state().w === words) { back(); showToast("This phone already uses that code"); return true; }
      if (await begin(words)) { track("cloud_join"); askToPersist(); back(); showToast(failed ? "It’s on. Your things will come when you’re connected." : "Welcome back. Everything is here."); return true; }
      showToast("Nothing is saved with those words. Please check them.");
    } catch (e) { console.warn("Cloud:", e); showToast("Couldn't reach the cloud. Check your connection and try again."); }
    if (button && button.isConnected) { button.disabled = false; button.textContent = was; }
    return false;
  }
  // From a link or the phone's own camera. Someone else's code would share this phone's notes with them, so ask first.
  function offer(text) {
    const w = findWords(text);
    if (!w) return;
    card(`<h2>Bring your things here?</h2><p>This joins what’s in your cloud copy with what’s on this phone, and keeps them in step.</p><p><b>Only go on if this is your own code.</b> Anyone who has it can read the notes on this phone.</p><button type="button" class="wide" id="cloudYes">It’s mine, go on</button><button type="button" class="soft" data-close>Not now</button>`);
    $("cloudYes").onclick = () => join(w, $("cloudYes"));
  }

  /* ---- Scanning ---- */
  let scanning = 0;
  async function scan() {
    const job = ++scanning, live = () => job === scanning && openPanelEl === $("moveCard") && !!$("cloudVideo") && !document.hidden;
    card(`<h2>Scan your code</h2><p>On your other phone, open Settings and tap <b>See my code</b>.</p><div class="cloud-view"><video id="cloudVideo" playsinline muted></video></div><p id="cloudSay" role="status">Starting the camera…</p><button type="button" class="wide" id="cloudType">Type the words instead</button><button type="button" class="soft" id="cloudBack">Cancel</button>`, "cloudType");
    $("cloudType").onclick = () => type();
    $("cloudBack").onclick = back;
    let stream = null;
    try {
      if (!navigator.mediaDevices) throw new Error("no camera");
      const reader = ready("/jsqr.js?v=1.4.0", () => window.jsQR);
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: "environment", width: { ideal: 1280 } } });
      await reader;
      if (!live()) return;
      const video = $("cloudVideo"), pic = document.createElement("canvas"), ctx = pic.getContext("2d", { willReadFrequently: true });
      video.srcObject = stream;
      await video.play();
      $("cloudSay").textContent = "Hold the square inside the frame.";
      while (live()) {
        const side = Math.min(video.videoWidth, video.videoHeight);
        if (side) {
          pic.width = pic.height = Math.min(side, 600);
          ctx.drawImage(video, (video.videoWidth - side) / 2, (video.videoHeight - side) / 2, side, side, 0, 0, pic.width, pic.height);
          const got = window.jsQR(ctx.getImageData(0, 0, pic.width, pic.height).data, pic.width, pic.height, { inversionAttempts: "dontInvert" });
          const w = got && /#code=/.test(got.data) ? findWords(got.data) : null;
          if (w) {
            video.pause();
            stream.getTracks().forEach(t => t.stop());
            $("cloudSay").textContent = "Got it. Bringing it back…";
            if (!(await join(w)) && job === scanning && $("cloudVideo")) type(w);
            return;
          }
          if (got && got.data) $("cloudSay").textContent = "That isn’t a Tap N Pray code.";
        }
        await new Promise(r => setTimeout(r, 120));
      }
      if (job === scanning && document.hidden && $("cloudVideo") && openPanelEl === $("moveCard")) $("cloudSay").textContent = "The camera stopped. Tap Cancel and try again.";
    } catch (e) {
      console.warn("Camera:", e);
      if (live()) { type(); showToast(e && e.name === "NotAllowedError" ? "The camera isn't allowed, so type the words." : "The camera didn't open, so type the words."); }
    } finally { if (stream) stream.getTracks().forEach(t => t.stop()); }
  }

  /* ---- Typing ---- */
  async function type(words = "") {
    scanning++;
    const had = words.split(" ");
    card(`<h2>Type your six words</h2><p>The ones you saved with your code.</p><div class="cloud-words">${[0, 1, 2, 3, 4, 5].map(i => `<label><i>${i + 1}</i><input type="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="next" aria-label="Word ${i + 1}" value="${escapeHtml(had[i] || "")}"></label>`).join("")}</div><div class="cloud-sugg" id="cloudSugg"></div><button type="button" class="wide" id="cloudGo" disabled>Bring it back</button><button type="button" class="soft" id="cloudBack">Cancel</button>`);
    const boxes = [...$("moveBody").querySelectorAll("input")], sugg = $("cloudSugg"), go = $("cloudGo");
    $("cloudBack").onclick = back;
    let all = [];
    try { all = await wordList(); } catch (e) { /* no suggestions without a connection */ }
    if (!boxes[0].isConnected) return;
    const val = b => b.value.trim().toLowerCase(), known = b => all.length ? all.includes(val(b)) : val(b).length > 2;
    const hints = b => val(b) && !known(b) ? all.filter(w => w.startsWith(val(b))).slice(0, 3) : [];
    const paint = b => {
      sugg.innerHTML = b ? hints(b).map(w => `<button type="button">${w}</button>`).join("") : "";
      boxes.forEach(x => x.parentNode.classList.toggle("wrong", x !== b && !!val(x) && !known(x)));
      go.disabled = !boxes.every(known);
    };
    const onward = b => { const n = boxes.find(x => !known(x)) || go; paint(n === go ? null : n); n.focus(); };
    const at = () => boxes.find(b => b === document.activeElement) || boxes.find(b => !known(b));
    boxes.forEach(b => {
      b.addEventListener("focus", () => paint(b));
      b.addEventListener("input", () => {
        const six = findWords(b.value);
        if (six) { six.split(" ").forEach((w, i) => { boxes[i].value = w; }); onward(b); return; }
        if (/\s$/.test(b.value) && val(b)) { const h = hints(b); b.value = h.length === 1 ? h[0] : val(b); if (known(b)) { onward(b); return; } }
        paint(b);
      });
      b.addEventListener("keydown", e => { if (e.key !== "Enter") return; e.preventDefault(); const h = hints(b); if (h.length) b.value = h[0]; if (known(b)) { if (boxes.every(known)) go.click(); else onward(b); } });
    });
    sugg.addEventListener("pointerdown", e => e.preventDefault()); // keep the keyboard up
    sugg.addEventListener("click", e => { const w = e.target.closest("button"), b = at(); if (w && b) { b.value = w.textContent; onward(b); } });
    go.onclick = () => join(boxes.map(val).join(" "), go);
    if (!words) boxes[0].focus(); else paint(null);
  }
  function ready(src, test) {
    return test() ? Promise.resolve() : new Promise((yes, no) => { const s = document.createElement("script"); s.src = src; s.onload = yes; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.appendChild(s); });
  }

  /* ---- The square code: a version 5 QR code, medium correction, drawn here so the words go to no one ---- */
  function square(text) {
    const N = 37, data = enc.encode(text), bits = [];
    if (data.length > 84) return "";
    const push = (n, len) => { for (let i = len - 1; i >= 0; i--) bits.push((n >> i) & 1); };
    push(4, 4); push(data.length, 8); data.forEach(b => push(b, 8)); push(0, 4);
    const words = []; for (let i = 0; i < bits.length; i += 8) words.push(parseInt(bits.slice(i, i + 8).join("").padEnd(8, "0"), 2));
    for (let i = 0; words.length < 86; i++) words.push(i % 2 ? 17 : 236);
    const exp = [], log = []; for (let i = 0, x = 1; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x > 255) x ^= 285; }
    const mul = (a, b) => a && b ? exp[(log[a] + log[b]) % 255] : 0;
    let gen = [1]; for (let i = 0; i < 24; i++) { const g = [...gen, 0]; gen.forEach((c, j) => { g[j + 1] ^= mul(c, exp[i]); }); gen = g; }
    const fix = block => { const r = [...block, ...new Array(24).fill(0)]; for (let i = 0; i < block.length; i++) { const f = r[i]; if (f) gen.forEach((c, j) => { r[i + j] ^= mul(c, f); }); } return r.slice(block.length); };
    const two = [words.slice(0, 43), words.slice(43)], ends = two.map(fix), out = [];
    for (let i = 0; i < 43; i++) two.forEach(b => out.push(b[i]));
    for (let i = 0; i < 24; i++) ends.forEach(b => out.push(b[i]));
    const grid = Array.from({ length: N }, () => new Array(N).fill(null)), set = (x, y, v) => { if (x >= 0 && y >= 0 && x < N && y < N) grid[y][x] = v ? 1 : 0; };
    [[3, 3], [N - 4, 3], [3, N - 4]].forEach(([cx, cy]) => { for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(cx + x, cy + y, d !== 2 && d !== 4); } });
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(30 + x, 30 + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
    for (let i = 8; i < N - 8; i++) { set(i, 6, i % 2 === 0); set(6, i, i % 2 === 0); }
    const form = 0b101010000010010; // medium, mask 0
    const f = i => (form >> i) & 1;
    for (let i = 0; i < 15; i++) {
      set(8, i < 6 ? i : i < 8 ? i + 1 : N - 15 + i, f(i));
      set(i < 8 ? N - 1 - i : i < 9 ? 7 : 14 - i, 8, f(i));
    }
    set(8, N - 8, 1);
    let n = 0;
    for (let x = N - 1, up = true; x > 0; x -= 2, up = !up) {
      if (x === 6) x--;
      for (let i = 0; i < N; i++) for (const c of [x, x - 1]) {
        const y = up ? N - 1 - i : i;
        if (grid[y][c] !== null) continue;
        const bit = n < out.length * 8 ? (out[n >> 3] >> (7 - n % 8)) & 1 : 0; n++;
        grid[y][c] = bit ^ ((y + c) % 2 === 0 ? 1 : 0);
      }
    }
    const path = grid.map((row, y) => row.map((v, x) => v ? `M${x + 4} ${y + 4}h1v1h-1z` : "").join("")).join("");
    return `<svg viewBox="0 0 ${N + 8} ${N + 8}" role="img" aria-label="A square code for your other phone to scan" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${path}" fill="#14171c"/></svg>`;
  }

  return { sync, turnOn, turnOff, showWords, scan, type, offer, saying, test: { merge, snapshot, clean, square, findWords, newWords, stretch } };
})();
