// Рейтинг бота «Бомбосховище» — сам, без кнопок. Підключено до меню й до всіх ігор.
// Бере рекорди з пам'яті ігор, шифрує їх ключем бота й кидає в «поштову скриньку» ntfy.sh; прочитати лист може лише бот.
// Хто саме грає, підтверджує Telegram (initData) або підпис, який бот ставить в адресу гри (?u=…). Без них нічого не надсилаємо.
(() => {
  const BOX = 'https://ntfy.sh/bs-08762696f8868fff7196e096', N = '8CBbfH0o5dMe1aJbI9Uro6s-iHHmgnCOzLliENdHPXvEau_40wYDjjrTEGWA73f5M7QNNdEB-akJzMcNJDaVyM5yobqNfWeUHjgVwSWZqgp_Q6Vt-VNEb2JSPzIV-_GOQF277J6K-IBv2Y-nv8Khk3ZJHJEesPPWGttw873qFuMPHGyD7Fx17zjGZG2aqDL00umWTvOH6ausakhQZ5tSbOZiqqC7xQURq-kFsgojwtnvCJB05jDYfNGVG-8owDvOCWy8WeNxAz7FSGL0irbdvo70LA6-UcVb2cLEMtIie_2Ch21bi9YQ8X2kA2qkPyg71nJ8yFjOKEgkNBM3JDFnnQ';
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
  const read = (k) => { try { return JSON.parse(ls(k)); } catch { return null; } };
  const tg = window.Telegram?.WebApp, fromUrl = new URLSearchParams(location.search).get('u');
  if (fromUrl && /^\d+\.[\w-]{20,}$/.test(fromUrl)) { ls('bs_u', fromUrl); try { const q = new URL(location.href); q.searchParams.delete('u'); if (ls('bs_u')) history.replaceState(history.state, '', q); } catch { /* */ } }   // підпис — лише в пам'яті, щоб не поділитись ним разом з адресою
  const auth = () => (tg?.initData ? { i: tg.initData } : ls('bs_u') ? { u: ls('bs_u') } : null);
  const who = () => String(tg?.initDataUnsafe?.user?.id ?? ls('bs_u') ?? '');
  const int = (v) => Math.max(0, Math.floor(Number(v) || 0));

  // рекорди всіх ігор на цьому пристрої
  function scores() {
    const s = {}, t = read('pl_best'), tower = read('nt_save_v1'), rhythm = read('rj_save_v1');
    if (t && (t.day > 1 || t.tiles > 0)) s.tiles = [int(t.day), int(t.tiles)];
    if (tower && (tower.cleared?.length || tower.bestEndless)) s.tower = [Math.max(0, ...(tower.cleared || []).map(int)), int(tower.bestEndless)];
    const done = Object.entries(rhythm?.levels || {}).filter(([, l]) => l?.done); if (done.length) s.rhythm = Object.fromEntries(done.map(([id, l]) => [id, [Math.max(1, int(l.attempts)), Math.max(1, Math.round(l.bestTime || 1))]]));
    let earned = 0; for (const w of read('bf.worlds') || []) { if (w.test) continue; const m = /"earned":([\d.e+]+)/.exec(ls('bf.world.' + w.id) || ''); if (m) earned = Math.max(earned, int(m[1])); } if (earned) s.factory = earned;
    const rb = read('rb_save_v1'); if (rb && rb.kills > 0) s.robots = [int(rb.kills), int(rb.metal)];   // «Залізні роботи»: зламано ворогів, потім метал
    const cv = read('cv_save_v2') || read('cv_save_v1'); if (cv && cv.best >= 1) s.summit = [Math.min(2000, int(cv.best)), int(cv.summits)];   // «Холодна вершина»: найвища точка (дюйми), потім скільки разів на вершині
    return s;
  }

  // RSA-OAEP шматками: у кожному — спільний випадковий номер листа, тож шматки різних листів не змішати
  async function seal(text) {
    const key = await crypto.subtle.importKey('jwk', { kty: 'RSA', n: N, e: 'AQAB', alg: 'RSA-OAEP-256', ext: true }, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
    const b = new TextEncoder().encode(text), id = crypto.getRandomValues(new Uint8Array(8)), n = Math.ceil(b.length / 180), out = []; if (n > 11) throw new Error('задовгий лист');
    for (let i = 0; i < n; i++) out.push(btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, key, new Uint8Array([...id, i, n, ...b.slice(i * 180, i * 180 + 180)]))))));
    return out.join('.');
  }

  let last = 0, busy = false, wait = 0;
  // now — не чекати 5 хвилин між листами (новий нік, смерть у грі)
  async function send(now = false) {
    const a = auth(), nick = read('bs_nick'); if (!a || !nick || !crypto.subtle) return false;   // спершу — вікно з ніком
    if (now && (busy || Date.now() - last < 3000)) { clearTimeout(wait); wait = setTimeout(() => send(true), 3200); return false; }   // лист щойно пішов — цей трохи згодом
    if (busy || Date.now() - last < (now ? 3000 : 300000)) return false;
    const s = scores(), body = JSON.stringify([who(), s, nick]), old = read('bs_sent');
    if (old?.body === body && Date.now() - old.t < 864e5) return false;   // нічого нового — мовчимо; раз на добу нагадуємо
    busy = true; last = Date.now();
    try { const r = await fetch(BOX, { method: 'POST', body: await seal(JSON.stringify({ ...a, s, ...(nick ? { n: nick.n, nt: nick.t } : {}) })), keepalive: true }); if (r.ok) ls('bs_sent', JSON.stringify({ body, t: Date.now() })); return r.ok; } catch { return false; } finally { busy = false; }
  }

  // ---------- нікнейм ----------
  const clean = (t) => String(t).replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16).trim();
  const tgName = () => tg?.initDataUnsafe?.user?.first_name || '';
  const subs = [], name = () => read('bs_nick')?.n || tgName() || '';
  const setNick = (n) => { ls('bs_nick', JSON.stringify({ n, t: Date.now() })); for (const f of subs) f(); send(true); };   // порожній нік = ім'я з Telegram
  // first — вікно перед найпершою грою: без вибору не закривається
  function edit(first = false) {
    if (document.getElementById('bs-nick')) return;
    const d = document.createElement('div'); d.id = 'bs-nick';
    d.innerHTML = `<form><b>${first ? 'Як тебе звати в рейтингу?' : 'Твій нікнейм'}</b><p>${first ? 'Вигадай нік або візьми ім’я з Telegram. Потім можна змінити в меню ігор.' : 'Так тебе побачать у рейтингу бота.'}</p><input maxlength="16" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Нікнейм"><small></small><div><button type="submit">Зберегти нік</button></div><div><button type="button" class="tg"></button></div>${first ? '' : '<div><button type="button" class="back">Назад</button></div>'}</form>`;
    for (const e of ['keydown', 'keyup', 'keypress', 'pointerdown', 'touchstart', 'touchmove', 'mousedown', 'click']) d.addEventListener(e, (x) => x.stopPropagation());
    const i = d.querySelector('input'), err = d.querySelector('small'), close = () => d.remove(); i.value = read('bs_nick')?.n || ''; i.placeholder = 'Твій нік';
    const tb = d.querySelector('.tg'); tb.textContent = tgName() ? `Взяти з Telegram: ${tgName().slice(0, 20)}` : 'Взяти ім’я з Telegram'; tb.onclick = () => { close(); setNick(''); };
    if (!first) d.querySelector('.back').onclick = close;
    d.querySelector('form').onsubmit = (e) => { e.preventDefault(); const n = clean(i.value); if (n.length < 2) { err.textContent = 'Хоча б 2 знаки'; return; } close(); setNick(n); };
    document.body.append(d); if (!first) { i.focus(); i.select(); }
  }
  const css = document.createElement('style');
  css.textContent = `#bs-nick{position:fixed;inset:0;z-index:99999;visibility:visible!important;pointer-events:auto!important;display:flex;align-items:flex-start;justify-content:center;padding:max(40px,12vh) 16px 16px;background:rgba(5,10,20,.72);touch-action:auto}
#bs-nick form{width:100%;max-width:340px;padding:20px;border-radius:18px;background:#1b2430;border:2px solid #4fc3ff;color:#fff;font:16px/1.35 -apple-system,"Segoe UI",Roboto,sans-serif;text-align:center}
#bs-nick b{font-size:21px}#bs-nick p{margin:4px 0 14px;color:#a9b6c4;font-size:14px}#bs-nick input{box-sizing:border-box;width:100%;padding:12px;border-radius:12px;border:2px solid #3c4b5e;background:#0e141c;color:#fff;font:700 18px/1.2 inherit;font-size:18px;text-align:center;outline:0;user-select:text;-webkit-user-select:text}
#bs-nick input:focus{border-color:#4fc3ff}#bs-nick small{display:block;min-height:20px;padding-top:4px;color:#ff9a8a}#bs-nick div{display:flex;gap:10px;margin-top:6px}#bs-nick button{all:unset;box-sizing:border-box;flex:1;padding:12px 6px;border-radius:12px;background:#33404f;font-weight:700;cursor:pointer;text-align:center}#bs-nick button[type=submit]{background:#4fc3ff;color:#06202e}
${auth() ? '#btn-rate,#sendBtn,#sendHint,#rate,#rate2{display:none!important}' : ''}`;
  document.head.append(css);   // рекорди йдуть самі — старі кнопки «Записати в рейтинг» ховаємо

  const ask = () => { if (auth() && !read('bs_nick')) edit(true); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ask); else ask();
  setTimeout(() => send(), 3000); setInterval(() => send(), 30000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') send(true); });
  window.Rank = { on: () => !!auth(), inTelegram: !!(tg?.platform && tg.platform !== 'unknown'), send, scores, name, edit: () => edit(), change: (f) => subs.push(f) };
})();
