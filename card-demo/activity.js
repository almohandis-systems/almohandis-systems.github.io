/* Anonymous per-page activity. No form values, user agent, URLs, or card data are sent here. */
(function () {
  'use strict';
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
  if (!window.fetch || !window.crypto || typeof window.crypto.randomUUID !== 'function') return;
  var endpoint = 'https://almohandis-counters.raminabilali.workers.dev/card-activity/event';
  var visit = window.crypto.randomUUID(), sequence = 0;
  var areas = [
    ['#btnCreate','create'], ['#btnStamp','add-stamp'], ['#stamps','stamps'], ['#btnRedeem','redeem'],
    ['#btnReset','reset'], ['#btnDelete','delete'], ['#themes','theme'], ['#btnWa','whatsapp'],
    ['#btnCall','call'], ['#qr','qr'], ['#svcToggle','service-edit'], ['#svcSave','service-save'],
    ['#svcCancel','service-cancel'], ['#svcReset','service-reset'], ['#svcBack','service-overlay'],
    ['#svcList','service-list'], ['#form','card-form'], ['#svcSheet','service-form']
  ];
  function record(kind, target) {
    try {
      if (sequence >= 10000) return;
      var payload = { visit:visit, seq:++sequence, kind:kind, browserMs:Date.now() };
      if (target) payload.target = target;
      fetch(endpoint, { method:'POST', body:JSON.stringify(payload), headers:{'content-type':'text/plain;charset=UTF-8'}, credentials:'omit', keepalive:true, cache:'no-store', referrerPolicy:'no-referrer' }).catch(function () {});
    } catch (_) { /* logging must never block the demo */ }
  }
  window.recordDemoActivity = record;
  document.addEventListener('click', function(e) {
    if (!e.isTrusted || !e.target || typeof e.target.closest !== 'function') return;
    var target = 'other';
    for (var i=0; i<areas.length; i++) {
      if (e.target.closest(areas[i][0])) { target=areas[i][1]; break; }
    }
    record('tap',target);
  },true);
  document.addEventListener('visibilitychange', function() {
    record(document.visibilityState === 'hidden' ? 'hidden' : 'visible');
  });
  window.addEventListener('pagehide', function(e) {
    // A back/forward cache entry isn't an observed exit; visibility is recorded separately.
    if (!e.persisted) record('exit');
  });
})();
