// Shared by index.html and share.html. The hub is plain HTTP on the LAN, so this HTTPS page never fetches it
// (mixed content); it only navigates there, which browsers allow.
// The hub's base address: any http(s) URL, e.g. http://192.168.1.50:8770, http://hub.lan, https://hub.example/gapless.
// A bare host[:port] means http://. Set once on the start page or with ?hub=.
const KEY = 'hubAddress', DEF = '';
function norm(v) {
  v = (v || '').trim().replace(/\/+$/, '');
  return !v ? '' : /^https?:\/\//i.test(v) ? v : 'http://' + v;
}
function hub() { try { return norm(localStorage.getItem(KEY) || DEF); } catch (e) { return norm(DEF); } }
function setHub(v) { try { localStorage.setItem(KEY, norm(v)); } catch (e) {} }
// ?hub=http://192.168.1.50:8770 (or just 192.168.1.50:8770) on any page sets it (e.g. from the hub's own page).
{ const q = new URLSearchParams(location.search).get('hub'); if (q) setHub(q); }
function hubUrl(path) { return hub() + path; }
// Pull the first YouTube / YouTube Music link out of whatever the share sheet sent.
function pickLink(p) {
  const all = [p.get('url'), p.get('text'), p.get('title')].filter(Boolean).join(' ');
  const m = all.match(/https?:\/\/(?:[\w-]+\.)?(?:youtube\.com|youtu\.be)\/\S+/i) || all.match(/https?:\/\/\S+/);
  return m ? m[0] : '';
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
