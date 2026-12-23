const params = new URLSearchParams(window.location.search);
const current = Number(params.get("current") || 750000);
const target = Number(params.get("target") || 1000000);
const pct = Math.max(0, Math.min(100, Math.round((current / (target || 1)) * 100)));

if (params.get("title")) document.getElementById("msTitle").textContent = params.get("title");
document.getElementById("msPct").textContent = `${pct}%`;
document.getElementById("msFill").style.width = `${pct}%`;
document.getElementById("msCurrent").textContent = `Rp ${current.toLocaleString("id-ID")}`;
document.getElementById("msTarget").textContent = `Target: Rp ${target.toLocaleString("id-ID")}`;
