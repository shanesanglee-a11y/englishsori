/* 잉글리쉬소리 방문·테스트 통계 (이름·이메일 없이 무작위 번호로만 기록) */
(function () {
  var SB = 'https://astyluupubheikiwdacx.supabase.co', KEY = 'sb_publishable_6uKXmctR1AmI9S-LA4bW9w_3Lo3m66Q';
  var W = window;
  W.esTrk = W.esView = function () {};
  if (!SB || SB.indexOf('__') === 0) return;
  var ls, ss;
  try { ls = W.localStorage; ss = W.sessionStorage; } catch (e) {}
  function g(st, k) { try { return st && st.getItem(k); } catch (e) { return null; } }
  function p(st, k, v) { try { st && st.setItem(k, v); } catch (e) {} }
  var dev = /^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(location.hostname) && !/[?&]trk=1/.test(location.search);
  if (dev || g(ls, 'esori_notrack') === '1') return;

  function rid() {
    try { if (W.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  }
  var vid = g(ls, 'esori_vid'); if (!vid) { vid = rid(); p(ls, 'esori_vid', vid); }
  var sid = g(ss, 'esori_sid'); if (!sid) { sid = rid(); p(ss, 'esori_sid', sid); }

  var w = Math.min(screen.width || 9999, W.innerWidth || 9999);
  var coarse = W.matchMedia && matchMedia('(pointer:coarse)').matches;
  var device = coarse ? (w >= 768 ? 'tablet' : 'mobile') : 'desktop';
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var lang = (navigator.language || '').slice(0, 20);

  /* 유입 경로: utm_source 가 있으면 그것, 없으면 들어온 사이트로 구분 (방문 묶음마다 한 번) */
  var src = g(ss, 'esori_src'), ref = g(ss, 'esori_ref') || '';
  if (src === null) {
    var q = location.search.match(/[?&]utm_source=([^&#]+)/);
    var host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\.|^m\./, '') : ''; } catch (e) {}
    if (host === location.hostname.replace(/^www\./, '')) host = '';
    ref = host;
    if (q) src = decodeURIComponent(q[1]).toLowerCase().slice(0, 60);
    else if (!host) src = 'direct';
    else if (/youtube\.com|youtu\.be/.test(host)) src = 'youtube';
    else if (/cafe\.naver\.com/.test(host)) src = 'naver_cafe';
    else if (/naver\.com/.test(host)) src = 'naver';
    else if (/google\./.test(host)) src = 'google';
    else if (/daum\.net|kakao\.com/.test(host)) src = 'kakao_daum';
    else if (/instagram\.com/.test(host)) src = 'instagram';
    else if (/facebook\.com|fb\.com/.test(host)) src = 'facebook';
    else if (/^t\.co$|twitter\.com|x\.com/.test(host)) src = 'x';
    else if (/bing\.com/.test(host)) src = 'bing';
    else src = 'other';
    p(ss, 'esori_src', src); p(ss, 'esori_ref', ref);
  }

  function send(type, data, page) {
    var h = { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
    if (KEY.indexOf('sb_') !== 0) h.Authorization = 'Bearer ' + KEY;
    var body = { vid: vid, sid: sid, type: type, page: (page || location.pathname).slice(0, 200), ref: ref.slice(0, 300) || null,
      src: src, device: device, tz: tz.slice(0, 60) || null, lang: lang || null, data: data || null };
    try {
      fetch(SB + '/rest/v1/events', { method: 'POST', keepalive: true, headers: h, body: JSON.stringify(body) }).catch(function () {});
    } catch (e) {}
  }
  W.esTrk = function (type, data) { send(type, data); };
  /* 화면은 방문 묶음마다 화면 이름당 한 번만 */
  W.esView = function (v) {
    v = String(v || '').slice(0, 60); if (!v) return;
    var seen = (g(ss, 'esori_vw') || '').split('|');
    if (seen.indexOf(v) >= 0) return;
    seen.push(v); p(ss, 'esori_vw', seen.join('|').slice(-1500));
    send('view', { v: v });
  };
  if (!g(ss, 'esori_vs')) { p(ss, 'esori_vs', '1'); send('visit', null); }
  if (location.pathname !== '/' && location.pathname !== '/index.html') W.esView(location.pathname);
})();
