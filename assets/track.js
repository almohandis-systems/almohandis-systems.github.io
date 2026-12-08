/* Shared aggregate event counter. */
(function () {
  'use strict';
  const script = document.currentScript;
  const API = 'https://abacus.jasoncameron.dev/hit/';
  const NAMESPACE = 'almohandis-site-v2';
  const EXCLUSION_KEY = 'almohandis_tracking_excluded';
  const page = (script && script.dataset.page || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 18);
  if (!page) return;
  const startTime = Date.now();
  const clickLabels = new Set();
  let exitSent = false;

  function excluded() {
    if (new URLSearchParams(location.search).has('exclude_tracking')) {
      try { localStorage.setItem(EXCLUSION_KEY, '1'); } catch (_) {}
      return true;
    }
    try { return localStorage.getItem(EXCLUSION_KEY) === '1'; } catch (_) { return false; }
  }
  function classification() {
    const ua = (navigator.userAgent || '').toLowerCase();
    if (navigator.webdriver === true || /headless|phantomjs|selenium|puppeteer|playwright|webdriver|crawler|spider|bot\b/i.test(ua)) return 'bot';
    const rendering = typeof document.createElement === 'function' && typeof getComputedStyle === 'function';
    const pointer = typeof PointerEvent === 'function';
    if (!rendering || !pointer) return 'unknown';
    return 'visitor';
  }
  const kind = classification();
  function send(key) {
    if (excluded()) return;
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = API + encodeURIComponent(NAMESPACE) + '/' + encodeURIComponent(key) + '?_=' + Date.now();
  }
  function emit(eventKey, cls) {
    send('all-' + eventKey + '-' + cls);
    send('p-' + page + '-' + eventKey + '-' + cls);
  }
  function referrerHost() {
    if (!document.referrer) return 'direct';
    try {
      const host = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, '').slice(0, 24);
      return /^[a-z0-9.-]{1,24}$/.test(host) ? host.replace(/[^a-z0-9]+/g, '-') : 'other';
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
  const labelMap = new Map([
    ['home','home'],['الرئيسية','home'],['about','about'],['من نحن','about'],['contact','contact'],['contact us','contact'],['اتصل بنا','contact'],
    ['services','services'],['الخدمات','services'],['products','products'],['المنتجات','products'],['menu','menu'],['القائمة','menu'],
    ['login','login'],['sign in','login'],['تسجيل الدخول','login'],['register','register'],['sign up','register'],['تسجيل','register'],
    ['submit','submit'],['send','send'],['إرسال','send'],['search','search'],['بحث','search'],['download','download'],['تحميل','download'],
    ['learn more','learn-more'],['اعرف المزيد','learn-more'],['whatsapp','whatsapp'],['واتساب','whatsapp'],['call','call'],['اتصال','call']
  ]);
  function clickLabel(el) {
    const text = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').toLowerCase();
    if (labelMap.has(text)) return labelMap.get(text);
    const href = el.getAttribute('href') || '';
    try {
      const url = new URL(href, location.href);
      if (url.hostname === 'wa.me' || url.hostname.endsWith('whatsapp.com')) return 'whatsapp';
      if (url.protocol === 'tel:') return 'call';
      if (url.protocol === 'mailto:') return 'email';
      const path = url.pathname.toLowerCase().split('/').filter(Boolean).pop() || '';
      if (labelMap.has(path)) return labelMap.get(path);
    } catch (_) {}
    return 'other';
  }
  function onClick(event) {
    if (excluded()) return;
    const el = event.target && event.target.closest && event.target.closest('a,button,[role="button"]');
    if (!el || el.closest('[data-no-analytics]')) return;
    clickLabels.add(clickLabel(el));
  }
  function onExit() {
    if (exitSent || excluded()) return;
    exitSent = true;
    const bucket = durationBucket();
    emit('time-' + bucket, kind);
    if (Date.now() - startTime >= 60000) emit('stayed-1m', kind);
    clickLabels.forEach(label => emit('click-' + label, kind));
  }

  if (excluded()) return;
  emit('open', kind);
  emit('device-' + deviceType(), kind);
  emit('referrer-' + referrerHost(), kind);
  document.addEventListener('click', onClick, {capture:true,passive:true});
  addEventListener('pagehide', onExit, {once:true});
})();
