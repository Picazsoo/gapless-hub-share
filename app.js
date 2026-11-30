// Shared by index.html and share.html. The hub is plain HTTP on the LAN, so this HTTPS page never fetches it
// (mixed content); it only navigates there, which browsers allow.
const KEY = 'hubAddress', DEF = '';  // set once on the start page, e.g. 192.168.1.50:8770
function hub() { try { return localStorage.getItem(KEY) || DEF; } catch (e) { return DEF; } }
function setHub(v) { try { localStorage.setItem(KEY, v.trim().replace(/^https?:\/\//, '').replace(/\/+$/, '')); } catch (e) {} }
// ?hub=192.168.1.50:8770 on any page sets it (e.g. from a link or QR code on the hub's own page).
{ const q = new URLSearchParams(location.search).get('hub'); if (q) setHub(q); }
function hubUrl(path) { return 'http://' + hub() + path; }
// Pull the first YouTube / YouTube Music link out of whatever the share sheet sent.
function pickLink(p) {
  const all = [p.get('url'), p.get('text'), p.get('title')].filter(Boolean).join(' ');
  const m = all.match(/https?:\/\/(?:[\w-]+\.)?(?:youtube\.com|youtu\.be)\/\S+/i) || all.match(/https?:\/\/\S+/);
  return m ? m[0] : '';
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
