/* Shared anonymous aggregate beacon. */
(function () {
  'use strict';
  const script = document.currentScript;
  const API = 'https://abacus.jasoncameron.dev/hit/';
  const NAMESPACE = 'almohandis-site-v2';
  const EXCLUSION_KEY = 'almohandis_tracking_excluded';
  const page = (script && script.dataset.page || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20);
  if (!page) return;
  const startTime = Date.now();
  const clicked = new Set();
  let exitSent = false;

  function excluded() {
    if (new URLSearchParams(location.search).has('exclude_tracking')) {
      try { localStorage.setItem(EXCLUSION_KEY, '1'); } catch (_) {}
      return true;
    }
    try { return localStorage.getItem(EXCLUSION_KEY) === '1'; } catch (_) { return false; }
  }
  function send(key) {
    if (excluded()) return;
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = API + encodeURIComponent(NAMESPACE) + '/' + encodeURIComponent(key) + '?_=' + Date.now();
  }
  function sendClickBatch() {
    for (const label of clicked) send('click-' + page + '-' + label);
    clicked.clear();
  }
  function referrerHost() {
    if (!document.referrer) return 'direct';
    try {
      const host = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, '').slice(0, 30);
      return /^[a-z0-9.-]{1,30}$/.test(host) ? host.replace(/[^a-z0-9]+/g, '-') : 'other';
    } catch (_) { return 'other'; }
  }
  function deviceType() {
    return matchMedia('(max-width: 700px)').matches || /mobile|android|iphone|ipad/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
  }
  function durationBucket() {
    const sec = Math.floor((Date.now() - startTime) / 1000);
    if (sec < 10) return '0-9s'; if (sec < 30) return '10-29s'; if (sec < 60) return '30-59s';
    if (sec < 300) return '1-4m'; if (sec < 900) return '5-14m'; return '15m-plus';
  }
  const labels = new Map([
    ['home','home'],['الرئيسية','home'],['about','about'],['من نحن','about'],['contact','contact'],['contact us','contact'],['اتصل بنا','contact'],
    ['services','services'],['الخدمات','services'],['products','products'],['المنتجات','products'],['menu','menu'],['القائمة','menu'],
    ['login','login'],['sign in','login'],['تسجيل الدخول','login'],['register','register'],['sign up','register'],['تسجيل','register'],
    ['submit','submit'],['send','send'],['إرسال','send'],['search','search'],['بحث','search'],['download','download'],['تحميل','download'],
    ['learn more','learn-more'],['اعرف المزيد','learn-more'],['whatsapp','whatsapp'],['واتساب','whatsapp'],['call','call'],['اتصال','call']
  ]);
  function clickLabel(el) {
    const text = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').toLowerCase();
    if (labels.has(text)) return labels.get(text);
    const href = el.getAttribute('href') || '';
    try {
      const url = new URL(href, location.href);
      const path = url.pathname.toLowerCase().split('/').filter(Boolean).pop() || '';
      if (url.hostname === 'wa.me' || url.hostname.endsWith('whatsapp.com')) return 'whatsapp';
      if (url.protocol === 'tel:') return 'call';
      if (url.protocol === 'mailto:') return 'email';
      if (labels.has(path)) return labels.get(path);
    } catch (_) {}
    return 'other';
  }
  function onClick(event) {
    if (excluded()) return;
    const el = event.target && event.target.closest && event.target.closest('a,button,[role="button"]');
    if (!el || el.closest('[data-no-analytics]')) return;
    const label = clickLabel(el);
    if (clicked.size < 25) clicked.add(label);
  }
  function onExit() {
    if (exitSent || excluded()) return;
    exitSent = true;
    sendClickBatch();
    send('time-' + page + '-' + durationBucket());
  }
  if (excluded()) return;
  send('open-' + page);
  send('device-' + page + '-' + deviceType());
  send('referrer-' + page + '-' + referrerHost());
  document.addEventListener('click', onClick, {capture:true,passive:true});
  addEventListener('pagehide', onExit, {once:true});
})();
