(() => {
  const start = "2026-12-01";
  const feedUrl = new URL("versets-du-blog.json", document.currentScript.src);
  const storageKey = "avel-journal-versets-v1";
  const parisFormat = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" });
  const parisDay = (now = new Date()) => parisFormat.format(now);
  const parisTimeFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const parisTime = (now = new Date()) => parisTimeFormat.format(now);
  const isVisible = (entry, now = new Date()) => { const day = parisDay(now); return entry.date < day || (entry.date === day && (!entry.publishAt || parisTime(now) >= entry.publishAt)); };
  const parisInstant = (date, time) => {
    const [y, m, d] = date.split("-").map(Number), [h, min] = time.split(":").map(Number);
    const guess = Date.UTC(y, m - 1, d, h, min);
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(guess)).map(p => [p.type, p.value]));
    return guess - (Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute) - guess);
  };
  const active = day => day >= start;
  const fields = ["title", "reference", "verse", "translation", "meditation", "thought", "prayer"];

  function valid(entry) {
    return entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) && active(entry.date) &&
      ["source", "course"].every(series => fields.every(field =>
        typeof entry[series]?.[field] === "string" && entry[series][field].trim()
      ));
  }

  function load(payload) {
    if (payload?.version !== 1 || !Array.isArray(payload.entries) || !payload.entries.every(valid)) return null;
    return payload.entries;
  }

  let entries = [];
  try {
    entries = load(JSON.parse(localStorage.getItem(storageKey))) ?? [];
  } catch {}

  function verses(series) {
    return new Map(entries.filter(entry => isVisible(entry)).map(entry => {
      const post = entry[series];
      return [entry.date, {
        date: entry.date, ref: post.reference, version: post.translation,
        text: post.verse, reflection: post.meditation, thought: post.thought,
        prayer: post.prayer, accroche: post.title
      }];
    }));
  }

  function observe(update) {
    const initialDay = parisDay();
    let inFlight = false;
    const visibilityState = () => JSON.stringify(entries.filter(entry => entry.date === initialDay).map(entry => [entry.date, entry.publishAt || "", isVisible(entry)]));
    let lastVisibilityState = visibilityState();
    let publicationTimer;
    function schedulePublication() {
      clearTimeout(publicationTimer);
      const target = entries.filter(entry => entry.date === initialDay && entry.publishAt)
        .map(entry => parisInstant(entry.date, entry.publishAt)).filter(time => time > Date.now()).sort((a, b) => a - b)[0];
      if (target) publicationTimer = window.setTimeout(() => {
        const state = visibilityState();
        if (state !== lastVisibilityState) { lastVisibilityState = state; update(); }
      }, Math.max(1000, target - Date.now() + 250));
    }
    schedulePublication();
    async function refresh() {
      if (document.visibilityState === "hidden" || inFlight) return;
      if (parisDay() !== initialDay) {
        location.reload();
        return;
      }
      if (!active(initialDay)) return;

      inFlight = true;
      try {
        const response = await fetch(feedUrl, { cache: "no-cache" });
        if (!response.ok) return;
        const payload = await response.json();
        const next = load(payload);
        if (!next) return;
        const changed = JSON.stringify(next) !== JSON.stringify(entries);
        if (changed) {
          entries = next;
          try { localStorage.setItem(storageKey, JSON.stringify(payload)); } catch {}
        }
        schedulePublication();
        const nextVisibilityState = visibilityState();
        if (changed || nextVisibilityState !== lastVisibilityState) {
          lastVisibilityState = nextVisibilityState;
          update();
        }
      } catch {
        // Les lectures déjà reçues restent accessibles hors connexion.
      } finally {
        inFlight = false;
      }
    }
    document.addEventListener("visibilitychange", refresh);
    window.setInterval(refresh, 120000);
    refresh();
  }

  window.AvelBlogVerses = { parisDay, active, verses, observe };
})();
