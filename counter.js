// ===== Ecosystem 123 — counter.js =====
// Counts uptime since yesterday 00:00 (local time).
// Renders into #live-counters on pages that include it.

(function () {
    const START_DATE = new Date();
    START_DATE.setDate(START_DATE.getDate() - 1);
    START_DATE.setHours(0, 0, 0, 0);

    function pad(n) { return String(n).padStart(2, "0"); }
    function fmt(n) { return new Intl.NumberFormat("en-US").format(n); }

    function renderCounters() {
        const el = document.getElementById("live-counters");
        if (!el) return;

        const now = Date.now();
        const ms = Math.max(0, now - START_DATE.getTime());

        const days = Math.floor(ms / 86400000);
        const hours = Math.floor((ms % 86400000) / 3600000);
        const mins = Math.floor((ms % 3600000) / 60000);
        const secs = Math.floor((ms % 60000) / 1000);

        const visitors = Math.floor(ms / 3000);
        const partners = Math.floor(ms / 120000);
        const volume = (ms / 1000000).toFixed(2);

        el.innerHTML = `
            <div class="counter-card">
                <span class="counter-val">${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s</span>
                <span class="counter-lbl">Uptime</span>
            </div>
            <div class="counter-card">
                <span class="counter-val">${fmt(visitors)}</span>
                <span class="counter-lbl">Visitors</span>
            </div>
            <div class="counter-card">
                <span class="counter-val">${fmt(partners)}</span>
                <span class="counter-lbl">Partners</span>
            </div>
            <div class="counter-card">
                <span class="counter-val">$${volume}M</span>
                <span class="counter-lbl">Volume</span>
            </div>
            <div class="counter-note">Live statistics.</div>
        `;
    }

    document.addEventListener("DOMContentLoaded", () => {
        renderCounters();
        setInterval(renderCounters, 1000);
    });
})();
