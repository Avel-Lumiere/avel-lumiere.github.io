(() => {
  const start = "2026-12-01";
  const feedUrl = new URL("versets-du-blog.json", document.currentScript.src);
  const storageKey = "avel-journal-versets-v1";
  const parisFormat = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" });
  const parisDay = (now = new Date()) => parisFormat.format(now);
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
    return new Map(entries.filter(entry => entry.date <= parisDay()).map(entry => {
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
        if (!next || JSON.stringify(next) === JSON.stringify(entries)) return;
        entries = next;
        try { localStorage.setItem(storageKey, JSON.stringify(payload)); } catch {}
        update();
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
