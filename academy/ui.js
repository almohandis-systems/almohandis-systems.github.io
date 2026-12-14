/* ALMOHANDIS ACADEMY — UI, router, student views */
(function () {
  'use strict';
  var A = AC;
  function D() { return A.db; }
  function go(p) { location.hash = '#' + p; }
  function e(s) { return A.esc(s); }

  /* ---------------- shell ---------------- */
  function header() {
    var h = location.hash.replace(/^#/, '') || '/';
    function on(p) { return (h === p || h.indexOf(p + '/') === 0) ? ' on' : ''; }
    var user = D().user;
    return '<div class="demo-strip">' + A.t('demo_note') + '</div>' +
      '<header class="appbar"><div class="wrap in">' +
      '<a class="brand" href="#/"><span class="mark">' + (A.isEn() ? 'N' : 'ن') + '</span><span>' +
      e(A.isEn() ? D().settings.academyEn : D().settings.academy) + '<small>ACADEMY</small></span></a>' +
      '<nav class="nav">' +
      '<a class="' + on('/') + '" href="#/">' + A.t('home') + '</a>' +
      '<a class="' + on('/courses') + '" href="#/courses">' + A.t('courses') + '</a>' +
      '<a class="' + on('/student') + '" href="#/student">' + A.t('mine') + '</a>' +
      '<a class="' + on('/admin') + '" href="#/admin">' + A.t('admin') + '</a>' +
      '<a class="' + on('/verify') + '" href="#/verify">' + A.t('verify') + '</a>' +
      '</nav>' +
      '<span class="spacer"></span>' +
      '<button class="btn sm ghost" data-act="lang" style="padding:7px 12px">' + (A.isEn() ? 'عربي' : 'EN') + '</button>' +
      (user
        ? '<span class="userchip"><span class="avatar">' + e((user.name || '?').slice(0, 1)) + '</span>' + e(user.name.split(' ')[0]) +
          '<button class="btn-link" data-act="logout" style="margin-inline-start:8px;font-size:12px">' + A.t('logout') + '</button></span>'
        : '<a class="btn sm" href="#/login">' + A.t('login') + '</a>') +
      '</div></header>';
  }

  /* ---------------- course card ---------------- */
  function card(c) {
    var d = A.dept(c.deptId);
    var pathNames = A.deptPath(c.deptId).map(function (x) { return A.isEn() ? x.nameEn : x.name; });
    var label = pathNames.length > 1 ? pathNames[pathNames.length - 1] : (pathNames[0] || '');
    var isEnr = A.enrolled(c.id);
    var pend = D().user && D().payments.some(function (p) { return p.studentId === D().user.id && p.courseId === c.id && p.status === 'pending'; });
    return '<div class="ccard" data-tilt>'+
      '<a href="#/course/' + c.id + '"><div class="cover ' + coverCls(c) + '"><span class="lvl">' + e(label) + '</span><span class="big-letter">' + e(d ? d.icon : 'د') + '</span></div></a>' +
      '<div class="body">' +
      '<h3><a href="#/course/' + c.id + '">' + e(c.title) + '</a></h3>' +
      '<div class="meta"><span>' + e(c.teacher) + '</span><span>' + c.lessons.length + ' ' + A.t('lessons') + '</span><span>' + A.hoursOf(c) + ' ' + A.t('hours') + '</span></div>' +
      '<div class="foot"><span class="price-tag">' + A.money(c.price) + (c.old ? '<s>' + A.money(c.old) + '</s>' : '') + '</span>' +
      (isEnr
        ? '<a class="btn sm teal" href="#/learn/' + c.id + '">' + A.t('continue') + '</a>'
        : pend
          ? '<span class="pill amber">' + A.t('pending') + '</span>'
          : '<a class="btn sm" href="#/course/' + c.id + '">' + A.t('details') + '</a>') +
      '</div></div></div>';
  }
  function coverCls(c) { var i = D().courses.indexOf(c); return 'c' + ((i % 4) + 1); }

  /* ---------------- views ---------------- */
  function vHome() {
    var d = D();
    var depts = A.mainDepts().map(function (x) {
      var n = A.coursesOf(x.id).length;
      var kids = A.childrenOf(x.id);
      var kidTxt = kids.slice(0, 4).map(function (k) { return A.isEn() ? k.nameEn : k.name; }).join(' · ');
      return '<a class="deptcard" data-tilt href="#/dept/' + x.id + '" style="--dc:' + x.color + '">' +
        '<span class="di mono-badge" style="background:' + x.color + '1f;color:' + x.color + '">' + e(x.icon) + '</span>' +
        '<b>' + e(A.isEn() ? x.nameEn : x.name) + '</b>' +
        '<span class="tiny muted">' + e(kidTxt || x.desc) + '</span>' +
        '<span class="pill gray" style="margin-top:8px">' + n + ' ' + (A.isEn() ? 'courses' : 'كورس') + ' · ' + kids.length + ' ' + (A.isEn() ? 'sections' : 'قسم') + '</span></a>';
    }).join('');

    return '<div class="panel hero-app">' +
      '<div style="display:flex;gap:26px;justify-content:space-between;align-items:center;flex-wrap:wrap">' +
      '<div style="max-width:580px">' +
      '<span class="badge" style="background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.25);color:#fff"><span class="dot" style="background:#F2A93B"></span> ' + e(A.isEn() ? d.settings.academyEn : d.settings.academy) + '</span>' +
      '<h1 style="color:#fff;margin-top:14px;font-size:clamp(24px,3.6vw,36px)">' + (A.isEn() ? 'Learn from anywhere — enroll in a minute' : 'اتعلم من أي مكان… واشترك في دقيقة') + '</h1>' +
      '<p style="color:#CFE0EC;margin:0 0 18px">' + (A.isEn() ? 'Recorded courses, manual or card payment, progress tracking and a verifiable certificate.' : 'كورسات مسجلة، دفع بالتحويل أو الكارت، متابعة تقدمك، وشهادة إتمام برقم تحقق — كل ده من الموبايل.') + '</p>' +
      '<a class="btn amber" href="#/courses">' + A.t('browse') + '</a>' +
      '</div>' +
      '<div class="herostats">' +
      stat(d.courses.length, A.t('courses')) + stat(d.students.filter(function (s) { return s.role !== 'instructor'; }).length, A.t('students')) + stat(d.certs.length, A.t('certificate')) +
      '</div></div></div>' +

      '<div style="display:flex;align-items:center;justify-content:space-between;margin:30px 0 14px;gap:10px;flex-wrap:wrap">' +
      '<h2 style="margin:0;font-size:21px;color:var(--navy)">' + A.t('departments') + '</h2>' +
      '<a class="btn-link" href="#/courses">' + A.t('courses') + ' →</a></div>' +
      '<div class="deptgrid">' + depts + '</div>' +

      '<h2 style="font-size:21px;color:var(--navy);margin:32px 0 14px">' + A.t('courses') + '</h2>' +
      '<div class="grid-courses">' + d.courses.slice(0, 6).map(card).join('') + '</div>';
  }
  function stat(v, l) {
    return '<div style="background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:12px 16px">' +
      '<b style="font-size:22px;color:#fff">' + v + '</b><div class="tiny" style="color:#CFE0EC">' + l + '</div></div>';
  }

  function vCourses() {
    return '<h1 class="h1">' + A.t('courses') + '</h1>' +
      '<p class="muted" style="margin-top:-6px">' + D().courses.length + ' ' + A.t('courses') + '</p>' +
      '<div class="grid-courses" style="margin-top:16px">' + D().courses.map(card).join('') + '</div>';
  }

  function vDept(id) {
    var d = A.dept(id); if (!d) return notFound();
    var path = A.deptPath(id);
    var kids = A.childrenOf(id);
    var list = A.coursesOf(id);
    var crumbs = path.length > 1
      ? path.slice(0, -1).map(function (x) {
          return '<a class="btn-link" href="#/dept/' + x.id + '">' + e(A.isEn() ? x.nameEn : x.name) + '</a>';
        }).join(' <span class="muted">‹</span> ')
      : '<a class="btn-link" href="#/courses">' + A.t('courses') + '</a>';
    var chips = kids.map(function (k) {
      var kn = A.coursesOf(k.id).length;
      return '<a class="subchip" data-tilt href="#/dept/' + k.id + '" style="--dc:' + (k.color || '#0E2A47') + '">' +
        '<span class="sc-ico">' + e(k.icon) + '</span>' + e(A.isEn() ? k.nameEn : k.name) +
        '<span class="tiny muted">' + kn + ' ' + (A.isEn() ? 'courses' : 'كورس') + '</span></a>';
    }).join('');
    return '<div style="margin-bottom:10px">' + crumbs + '</div>' +
      '<h1 class="h1">' + e(A.isEn() ? d.nameEn : d.name) + '</h1>' +
      '<p class="muted" style="margin-top:-6px">' + e(d.desc || '') + '</p>' +
      (kids.length ? '<div class="subgrid" style="margin-top:14px">' + chips + '</div>' : '') +
      (list.length
        ? '<h2 style="font-size:19px;color:var(--navy);margin:26px 0 12px">' + A.t('courses') + '</h2><div class="grid-courses">' + list.map(card).join('') + '</div>'
        : '<div class="panel center" style="margin-top:20px;padding:34px"><div class="muted">' + (A.isEn() ? 'No courses in this section yet.' : 'مفيش كورسات في القسم ده لسه.') + '</div></div>');
  }

  function vCourse(id) {
    var c = A.course(id); if (!c) return notFound();
    var d = A.dept(c.deptId);
    var isEnr = A.enrolled(c.id);
    var pend = D().user && D().payments.some(function (p) { return p.studentId === D().user.id && p.courseId === c.id && p.status === 'pending'; });
    var icons = { video: '▶', file: '📎', text: '📝' };
    var lessons = c.lessons.map(function (l, i) {
      return '<div class="lesson">' +
        '<span class="n">' + (i + 1) + '</span>' +
        '<span class="t">' + e(l.t) + '</span>' +
        '<span class="d">' + e(l.dur) + '</span>' +
        '<span class="' + (l.free ? 'pill" style="font-size:10.5px">' + (A.isEn() ? 'Free' : 'مجاني') + '' : 'lock">' + icons[l.type]) + '</span>' +
        '</div>';
    }).join('');
    return '<a class="btn-link" href="#/courses" style="display:inline-block;margin-bottom:12px">→ ' + A.t('courses') + '</a>' +
      '<div class="split"><div>' +
      '<div class="panel" style="padding:0;overflow:hidden;margin-bottom:16px">' +
      '<div class="cover ' + coverCls(c) + '" style="height:160px"><span class="lvl">' + e(c.level) + '</span><span class="big-letter">' + e(d ? d.icon : 'د') + '</span></div>' +
      '<div style="padding:20px">' +
      '<span class="pill amber">' + e(A.deptPath(c.deptId).map(function (x) { return A.isEn() ? x.nameEn : x.name; }).join(' › ')) + '</span>' +
      '<h1 style="font-size:23px;color:var(--navy);margin:10px 0 6px">' + e(c.title) + '</h1>' +
      '<div class="muted small">' + e(c.teacher) + ' · ' + c.lessons.length + ' ' + A.t('lessons') + ' · ' + A.hoursOf(c) + ' ' + A.t('hours') + '</div>' +
      '<p style="margin-top:12px">' + e(c.desc) + '</p>' +
      '<h3 style="font-size:16px;color:var(--navy);margin-top:18px">' + (A.isEn() ? "What you'll learn" : 'إيه اللي هتتعلمه؟') + '</h3>' +
      '<ul class="learnlist">' + c.learn.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul>' +
      '</div></div>' +
      '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:4px">' + (A.isEn() ? 'Curriculum' : 'محتوى الكورس') + '</h3>' +
      '<div class="muted tiny" style="margin-bottom:8px">' + c.lessons.length + ' ' + A.t('lessons') + '</div>' + lessons + '</div>' +
      '</div>' +
      '<div class="panel sticky">' +
      '<div class="price-tag" style="font-size:28px">' + A.money(c.price) + (c.old ? '<s>' + A.money(c.old) + '</s>' : '') + '</div>' +
      '<div class="muted tiny" style="margin-bottom:14px">' + (A.isEn() ? 'One-time payment — lifetime access' : 'دفعة واحدة — الكورس مفتوح ليك للأبد') + '</div>' +
      (isEnr
        ? '<a class="btn teal block" href="#/learn/' + c.id + '">' + A.t('continue') + '</a>'
        : pend
          ? '<div class="pill amber" style="display:block;text-align:center;padding:10px">' + A.t('pending') + '</div>'
          : '<button class="btn amber block" data-act="checkout" data-id="' + c.id + '">' + A.t('enroll') + '</button>') +
      '<ul class="facts">' +
      '<li>✓ ' + (A.isEn() ? 'Video, files and text lessons' : 'دروس فيديو وملفات ونصوص') + '</li>' +
      '<li>✓ ' + (A.isEn() ? 'Progress saved lesson by lesson' : 'تقدمك محفوظ درس بدرس') + '</li>' +
      '<li>✓ ' + (A.isEn() ? 'Certificate with a verification code' : 'شهادة إتمام برقم تحقق') + '</li>' +
      '<li>✓ ' + (A.isEn() ? 'Support on WhatsApp' : 'دعم على واتساب') + '</li>' +
      '</ul></div></div>';
  }

  function vCheckout(id) {
    var c = A.course(id); if (!c) return notFound();
    if (A.enrolled(id)) { go('/learn/' + id); return ''; }
    var s = D().settings;
    var userBlock = D().user
      ? '<div class="panel" style="margin-bottom:14px"><b>' + A.t('student') + ':</b> ' + e(D().user.name) + ' · <span class="muted">' + e(D().user.phone) + '</span></div>'
      : '<div class="panel" style="margin-bottom:14px"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">' + (A.isEn() ? 'Your details' : 'بياناتك') + '</h3>' +
        '<div class="row2"><div class="field"><label>' + A.t('name') + '</label><input id="ck-name" placeholder="' + (A.isEn() ? 'Full name' : 'اسمك الكامل') + '"></div>' +
        '<div class="field"><label>' + A.t('phone') + '</label><input id="ck-phone" inputmode="tel" placeholder="01xxxxxxxxx"></div></div>' +
        '<div class="field"><label>' + A.t('email') + '</label><input id="ck-email" inputmode="email" placeholder="you@example.com"></div></div>';

    return '<a class="btn-link" href="#/course/' + id + '" style="display:inline-block;margin-bottom:12px">→ ' + A.t('course') + '</a>' +
      '<div class="split"><div>' + userBlock +
      '<div class="panel">' +
      '<h3 style="font-size:16px;color:var(--navy);margin-bottom:4px">' + A.t('method') + '</h3>' +
      '<p class="tiny muted">' + (A.isEn() ? 'Transfer first, then upload the receipt. Your access activates once the academy confirms.' : 'حوّل المبلغ الأول وبعدين ارفع صورة التحويل. الاشتراك بيتفعل بعد تأكيد الأكاديمية.') + '</p>' +
      '<div class="pay-methods">' +
      '<label><input type="radio" name="pm" value="فودافون كاش" checked><span class="mono">VF</span><span>فودافون كاش</span></label>' +
      '<label><input type="radio" name="pm" value="إنستاباي"><span class="mono">IP</span><span>إنستاباي</span></label>' +
      '<label><input type="radio" name="pm" value="تحويل بنكي"><span class="mono">BK</span><span>' + (A.isEn() ? 'Bank transfer' : 'تحويل بنكي') + '</span></label>' +
      '</div>' +
      '<div id="pm-info" class="paybox"><div class="tiny muted">' + (A.isEn() ? 'Send to Vodafone Cash' : 'حوّل على فودافون كاش') + '</div><b style="font-size:19px;color:var(--navy);direction:ltr;display:block">' + e(s.vodafone) + '</b></div>' +
      '<div class="field" style="margin-top:14px"><label>' + (A.isEn() ? 'Upload the transfer receipt' : 'ارفع صورة إثبات التحويل') + '</label>' +
      '<input id="ck-proof" type="file" accept="image/*,application/pdf">' +
      '<div class="hint">' + (A.isEn() ? 'Screenshot or PDF, up to 2 MB.' : 'سكرين شوت أو PDF، أقصى حجم 2 ميجا.') + '</div></div>' +
      '<label class="chk"><input type="checkbox" id="ck-auto" checked> ' + (A.isEn() ? 'Auto-approve now (demo mode)' : 'تفعيل فوري الآن (وضع التجربة)') + '</label>' +
      '<button class="btn amber block" style="margin-top:14px" data-act="pay" data-id="' + id + '">' + (A.isEn() ? 'Send enrollment request' : 'إرسال طلب الاشتراك') + '</button>' +
      '<div class="tiny muted center" style="margin-top:10px">' + e(s.cardNote) + '</div>' +
      '</div></div>' +
      '<div class="panel sticky">' +
      '<h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">' + (A.isEn() ? 'Order summary' : 'ملخص الطلب') + '</h3>' +
      '<div class="summary-line"><span>' + A.t('course') + '</span><b style="max-width:62%;text-align:left">' + e(c.title) + '</b></div>' +
      '<div class="summary-line"><span>' + A.t('price') + '</span><b>' + A.money(c.price) + '</b></div>' +
      '<div class="summary-line total"><span>' + A.t('total') + '</span><span>' + A.money(c.price) + '</span></div>' +
      '<div class="tiny muted" style="margin-top:12px">' + (A.isEn() ? 'You get a receipt number and a confirmation email once approved.' : 'هيوصلك رقم عملية وإيميل تأكيد بعد الموافقة.') + '</div>' +
      '</div></div>';
  }

  function vPending(payId) {
    var p = D().payments.filter(function (x) { return x.id === payId; })[0];
    if (!p) return notFound();
    var ok = p.status === 'confirmed';
    return '<div class="success">' +
      '<div class="tick" style="' + (ok ? '' : 'background:#FFF3DE;color:#96610A') + '">' + (ok ? '✓' : '⏳') + '</div>' +
      '<h1 style="font-size:22px;color:var(--navy)">' + (ok ? (A.isEn() ? 'Payment confirmed' : 'تم تأكيد الدفع') : (A.isEn() ? 'Request received' : 'وصلنا طلبك')) + '</h1>' +
      '<p class="muted">' + (ok
        ? (A.isEn() ? 'Your enrollment is active. Start now.' : 'اشتراكك اتفعّل. ابدأ دلوقتي.')
        : (A.isEn() ? 'We are reviewing your receipt. Access opens right after approval.' : 'بنجهز مراجعة التحويل. الاشتراك بيتفتح بعد التأكيد.')) + '</p>' +
      '<div class="summary-line"><span>' + A.t('course') + '</span><b>' + e(p.courseTitle) + '</b></div>' +
      '<div class="summary-line"><span>' + A.t('amount') + '</span><b>' + A.money(p.amount) + '</b></div>' +
      '<div class="summary-line"><span>' + A.t('method') + '</span><b>' + e(p.method) + '</b></div>' +
      '<div class="summary-line"><span>' + (A.isEn() ? 'Receipt no.' : 'رقم العملية') + '</span><b class="cert-code">' + e(p.id.toUpperCase()) + '</b></div>' +
      '<div class="summary-line"><span>' + A.t('status') + '</span><b>' + (ok ? A.t('confirmed') : A.t('pending')) + '</b></div>' +
      '<div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap">' +
      (ok ? '<a class="btn teal" href="#/learn/' + p.courseId + '">' + A.t('start') + '</a>' : '') +
      '<a class="btn ghost" href="#/student">' + A.t('my_courses') + '</a></div>' +
      '<div class="tiny muted" style="margin-top:14px">' + (A.isEn() ? 'Demo mode auto-approves after a moment. In production the instructor confirms from the dashboard.' : 'في وضع التجربة بيتم التأكيد أوتوماتيك بعد لحظات. في الحقيقي المدرس بيأكد من لوحة التحكم.') + '</div>' +
      '</div>';
  }

  function vLearn(id) {
    var c = A.course(id); if (!c) return notFound();
    if (!D().user) { go('/login'); return ''; }
    var enr = A.enrollOf(D().user.id, id);
    if (!enr || enr.status !== 'active') { go('/course/' + id); return ''; }
    var key = D().user.id + ':' + id;
    var done = D().progress[key] || [];
    var pct = A.progressOf(D().user.id, id);
    var cert = A.certOf(D().user.id, id);
    var active = Math.min(done.length, c.lessons.length - 1);
    var l = c.lessons[active] || c.lessons[0];
    var player = '';
    if (l.type === 'video') {
      player = '<div class="player"><div class="center"><div style="font-size:46px">▶</div><div class="tiny" style="color:#CFE0EC;margin-top:6px">' +
        (A.isEn() ? 'Video player (demo)' : 'مشغل الفيديو (نسخة تجريبية)') + '</div></div></div>';
    } else if (l.type === 'file') {
      player = '<div class="player filebox"><div style="font-size:40px">📎</div><b>' + e(l.fileName || 'file.pdf') + '</b>' +
        '<div class="tiny" style="color:#CFE0EC;margin:6px 0 12px">' + (A.isEn() ? 'Attached file' : 'ملف مرفق بالدرس') + '</div>' +
        '<button class="btn sm amber" data-act="dl" data-f="' + e(l.fileName || 'file.pdf') + '">' + (A.isEn() ? 'Download' : 'تحميل الملف') + '</button></div>';
    } else {
      player = '<div class="player textbox"><div><b style="font-size:16px">' + e(l.t) + '</b><p style="margin:10px 0 0;color:#3A4E61">' + e(l.body || '') + '</p></div></div>';
    }
    var lessons = c.lessons.map(function (x, i) {
      var isDone = done.indexOf(i) > -1;
      var icons = { video: '▶', file: '📎', text: '📝' };
      return '<div class="lesson ' + (isDone ? 'done' : '') + '">' +
        '<span class="n">' + (isDone ? '✓' : (i + 1)) + '</span>' +
        '<span class="t">' + e(x.t) + ' <span class="tiny muted">' + icons[x.type] + ' ' + e(x.dur) + '</span></span>' +
        '<button class="btn sm ' + (isDone ? 'ghost' : 'teal') + '" data-act="toggle" data-id="' + id + '" data-i="' + i + '">' + (isDone ? A.t('cancel') : A.t('done')) + '</button>' +
        '</div>';
    }).join('');

    return '<a class="btn-link" href="#/student" style="display:inline-block;margin-bottom:12px">→ ' + A.t('my_courses') + '</a>' +
      '<div class="split"><div>' +
      '<div class="panel" style="padding:0;overflow:hidden;margin-bottom:14px">' + player +
      '<div style="padding:16px 18px"><h2 style="font-size:18px;color:var(--navy);margin:0">' + e(l.t) + '</h2>' +
      '<div class="muted tiny">' + e(c.title) + ' · ' + e(c.teacher) + '</div></div></div>' +
      '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:8px">' + (A.isEn() ? 'Lessons' : 'دروس الكورس') + '</h3>' + lessons + '</div>' +
      '</div>' +
      '<div class="panel sticky">' +
      '<div class="muted tiny">' + A.t('progress') + '</div>' +
      '<div style="display:flex;align-items:baseline;gap:8px;margin:4px 0 10px"><b style="font-size:26px;color:var(--navy)">' + pct + '%</b><span class="tiny muted">' + done.length + ' / ' + c.lessons.length + '</span></div>' +
      '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
      (cert
        ? '<div style="margin-top:16px"><div class="pill">' + (A.isEn() ? 'Certificate ready' : 'شهادتك جاهزة') + ' ✓</div><a class="btn amber block" style="margin-top:10px" href="#/cert/' + cert.code + '">' + A.t('certificate') + '</a></div>'
        : '<div class="tiny muted" style="margin-top:14px">' + (A.isEn() ? 'Finish every lesson to unlock your certificate.' : 'خلص كل الدروس عشان شهادتك تصدر أوتوماتيك.') + '</div>') +
      '</div></div>';
  }

  function vStudent() {
    if (!D().user) { go('/login'); return ''; }
    var u = D().user;
    var mine = D().enrollments.filter(function (x) { return x.studentId === u.id; });
    if (!mine.length) {
      return '<div class="panel center" style="padding:38px 20px"><div style="font-size:38px">🎓</div>' +
        '<h2 style="font-size:20px;color:var(--navy)">' + (A.isEn() ? 'No courses yet' : 'لسه مفيش كورسات') + '</h2>' +
        '<p class="muted">' + (A.isEn() ? 'Pick a course and start today.' : 'اختار كورس وابدأ من دلوقتي.') + '</p>' +
        '<a class="btn amber" href="#/courses">' + A.t('browse') + '</a></div>';
    }
    var rows = mine.map(function (en) {
      var c = A.course(en.courseId); if (!c) return '';
      var pct = A.progressOf(u.id, c.id);
      var cert = A.certOf(u.id, c.id);
      return '<div class="panel" style="margin-bottom:12px">' +
        '<div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap">' +
        '<div><h3 style="font-size:17px;color:var(--navy);margin:0">' + e(c.title) + '</h3>' +
        '<div class="muted tiny">' + e(c.teacher) + ' · ' + e(en.date) + ' · ' + (en.status === 'active' ? '<span class="pill">' + A.t('active') + '</span>' : '<span class="pill amber">' + A.t('pending') + '</span>') + '</div></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        (en.status === 'active' ? '<a class="btn sm teal" href="#/learn/' + c.id + '">' + (pct ? A.t('continue') : A.t('start')) + '</a>' : '') +
        (cert ? '<a class="btn sm amber" href="#/cert/' + cert.code + '">' + A.t('certificate') + '</a>' : '') + '</div></div>' +
        '<div style="display:flex;align-items:center;gap:10px;margin-top:12px"><div class="progress" style="flex:1"><i style="width:' + pct + '%"></i></div><b class="tiny">' + pct + '%</b></div>' +
        '</div>';
    }).join('');
    return '<h1 class="h1">' + A.t('my_courses') + '</h1>' +
      '<p class="muted" style="margin-top:-6px">' + (A.isEn() ? 'Welcome ' : 'أهلاً ') + e(u.name) + '</p>' + rows;
  }

  function vCert(code) {
    var c = A.certByCode(decodeURIComponent(code || ''));
    if (!c) return notFound();
    return '<div class="no-print" style="display:flex;justify-content:space-between;gap:10px;margin-bottom:14px;flex-wrap:wrap">' +
      '<a class="btn-link" href="#/student">→ ' + A.t('my_courses') + '</a>' +
      '<div style="display:flex;gap:8px"><button class="btn sm" data-act="print">🖨️ ' + (A.isEn() ? 'Print / PDF' : 'طباعة / تحميل PDF') + '</button>' +
      '<a class="btn sm ghost" href="#/verify">' + A.t('verify') + '</a></div></div>' +
      '<div class="cert"><div class="cert-in">' +
      '<div class="seal">ALM</div>' +
      '<div class="tiny" style="letter-spacing:3px;color:#8A7A4A;font-weight:800">' + (A.isEn() ? 'CERTIFICATE OF COMPLETION' : 'شهادة إتمام') + '</div>' +
      '<h2 style="margin-top:8px">' + e(D().settings.academy) + '</h2>' +
      '<div class="name">' + e(c.studentName) + '</div>' +
      '<div class="muted small">' + (A.isEn() ? 'has successfully completed' : 'أتم بنجاح كورس') + '</div>' +
      '<div class="course">' + e(c.courseTitle) + '</div>' +
      '<div class="muted small">' + (A.isEn() ? 'Total ' : 'بإجمالي ') + c.hours + (A.isEn() ? ' training hours' : ' ساعة تدريبية') + '</div>' +
      '<div class="meta"><div>' + (A.isEn() ? 'Issued' : 'تاريخ الإصدار') + '<b>' + e(c.date) + '</b></div>' +
      '<div>' + (A.isEn() ? 'Certificate no.' : 'رقم الشهادة') + '<b class="cert-code">' + e(c.code) + '</b></div>' +
      '<div>' + (A.isEn() ? 'Instructor' : 'المدرب') + '<b>' + e(c.teacher) + '</b></div></div>' +
      '<div class="tiny muted" style="margin-top:22px">' + (A.isEn() ? 'Verify at the academy site using the certificate number.' : 'للتحقق: ادخل رقم الشهادة في صفحة التحقق على موقع الأكاديمية.') + '</div>' +
      '</div></div>';
  }

  function vVerify(code) {
    var q = decodeURIComponent(code || '');
    var res = '';
    if (q) {
      var c = A.certByCode(q);
      res = c
        ? '<div class="panel" style="margin-top:14px;border-color:#BFE7D9;background:#F3FBF8"><div class="pill">✓ ' + (A.isEn() ? 'Valid certificate' : 'شهادة صحيحة') + '</div>' +
          '<h3 style="font-size:17px;color:var(--navy);margin:10px 0 4px">' + e(c.studentName) + '</h3>' +
          '<div class="small">' + A.t('course') + ': <b>' + e(c.courseTitle) + '</b></div>' +
          '<div class="small">' + A.t('date') + ': ' + e(c.date) + '</div>' +
          '<div class="small">' + (A.isEn() ? 'Certificate no.' : 'رقم الشهادة') + ': <b class="cert-code">' + e(c.code) + '</b></div>' +
          '<a class="btn sm teal" style="margin-top:12px" href="#/cert/' + c.code + '">' + A.t('certificate') + '</a></div>'
        : '<div class="panel" style="margin-top:14px;border-color:#F3C9C2;background:#FEF6F4"><div class="pill gray">✕ ' + (A.isEn() ? 'Not found' : 'لا توجد شهادة') + '</div><p class="small" style="margin-top:8px">' + (A.isEn() ? 'No certificate with this number.' : 'مفيش شهادة بالرقم ده. راجع الرقم أو كلم الأكاديمية.') + '</p></div>';
    }
    return '<div style="max-width:560px;margin:0 auto"><h1 class="h1">' + A.t('verify') + '</h1>' +
      '<p class="muted">' + (A.isEn() ? 'Enter the certificate number (e.g. ALM-2026-1234).' : 'اكتب رقم الشهادة (مثال: ALM-2026-1234).') + '</p>' +
      '<div class="panel"><form data-form="verify"><div class="field"><label>' + (A.isEn() ? 'Certificate number' : 'رقم الشهادة') + '</label>' +
      '<input id="v-code" placeholder="ALM-2026-1234" value="' + e(q) + '"></div>' +
      '<button class="btn block" type="submit">' + (A.isEn() ? 'Verify' : 'تحقق') + '</button></form></div>' + res + '</div>';
  }

  function vLogin() {
    return '<div class="success" style="text-align:right"><h1 style="font-size:21px;color:var(--navy);text-align:center">' + A.t('login') + '</h1>' +
      '<form data-form="login"><div class="field"><label>' + A.t('phone') + '</label><input id="lg-phone" inputmode="tel" placeholder="01xxxxxxxxx"></div>' +
      '<div class="field"><label>' + A.t('password') + '</label><input id="lg-pass" type="password" placeholder="••••••"></div>' +
      '<div id="lg-err" class="tiny" style="color:var(--danger);margin-bottom:10px"></div>' +
      '<button class="btn block" type="submit">' + A.t('login') + '</button></form>' +
      '<div class="center small" style="margin-top:12px">' + (A.isEn() ? 'No account?' : 'مالكش حساب؟') + ' <a class="btn-link" href="#/register">' + (A.isEn() ? 'Sign up' : 'سجّل جديد') + '</a></div>' +
      '<div class="tiny muted center" style="margin-top:14px">' + (A.isEn() ? 'Instructor demo: 01000000000 / teacher123' : 'حساب المدرس التجريبي: 01000000000 / teacher123') + '</div></div>';
  }

  function vRegister() {
    return '<div class="success" style="text-align:right"><h1 style="font-size:21px;color:var(--navy);text-align:center">' + (A.isEn() ? 'New student account' : 'حساب طالب جديد') + '</h1>' +
      '<form data-form="register">' +
      '<div class="field"><label>' + A.t('name') + '</label><input id="rg-name" placeholder="' + (A.isEn() ? 'Full name' : 'اسمك الكامل') + '"></div>' +
      '<div class="field"><label>' + A.t('phone') + '</label><input id="rg-phone" inputmode="tel" placeholder="01xxxxxxxxx"></div>' +
      '<div class="field"><label>' + A.t('email') + '</label><input id="rg-email" inputmode="email" placeholder="you@example.com"></div>' +
      '<div class="field"><label>' + A.t('password') + '</label><input id="rg-pass" type="password" placeholder="' + (A.isEn() ? '6+ characters' : '6 حروف على الأقل') + '"></div>' +
      '<div id="rg-err" class="tiny" style="color:var(--danger);margin-bottom:10px"></div>' +
      '<button class="btn amber block" type="submit">' + (A.isEn() ? 'Create account' : 'إنشاء الحساب') + '</button></form>' +
      '<div class="center small" style="margin-top:12px">' + (A.isEn() ? 'Have an account?' : 'عندك حساب؟') + ' <a class="btn-link" href="#/login">' + A.t('login') + '</a></div></div>';
  }

  function notFound() { return '<div class="panel center" style="padding:44px 20px"><h2 style="color:var(--navy)">404</h2><a class="btn" href="#/">' + A.t('home') + '</a></div>'; }

  /* ---------------- router ---------------- */
  function render() {
    var h = location.hash.replace(/^#/, '') || '/';
    var p = h.split('/').filter(Boolean);
    var app = document.getElementById('app');
    var body = '';
    var r = p[0] || '';
    document.documentElement.lang = A.isEn() ? 'en' : 'ar';
    document.documentElement.dir = A.isEn() ? 'ltr' : 'rtl';

    if (!r) body = vHome();
    else if (r === 'courses') body = vCourses();
    else if (r === 'dept') body = vDept(p[1]);
    else if (r === 'course') body = vCourse(p[1]);
    else if (r === 'checkout') body = vCheckout(p[1]);
    else if (r === 'pending') body = vPending(p[1]);
    else if (r === 'learn') body = vLearn(p[1]);
    else if (r === 'student') body = vStudent();
    else if (r === 'cert') body = vCert(p[1]);
    else if (r === 'verify') body = vVerify(p[1]);
    else if (r === 'admin') body = window.Admin ? Admin.view(p.slice(1)) : notFound();
    else if (r === 'login') body = vLogin();
    else if (r === 'register') body = vRegister();
    else body = notFound();

    app.innerHTML = header() + '<main class="page"><div class="wrap">' + body + '</div></main>' +
      '<footer class="site"><div class="wrap foot"><span>ALMOHANDIS - SYSTEMS · ' + e(D().settings.academy) + '</span>' +
      '<span class="tiny">' + (A.isEn() ? 'Demo build — data stays on this device' : 'نسخة تجريبية — البيانات محفوظة على جهازك') + '</span></div></footer>';
    window.scrollTo(0, 0);
  }

  /* ---------------- actions ---------------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');

    if (act === 'checkout') go('/checkout/' + id);
    else if (act === 'lang') { D().lang = A.isEn() ? 'ar' : 'en'; A.save(); render(); }
    else if (act === 'logout') { D().user = null; D().admin = false; A.save(); go('/'); render(); }
    else if (act === 'print') window.print();
    else if (act === 'dl') alert((A.isEn() ? 'Demo file: ' : 'ملف تجريبي: ') + el.getAttribute('data-f'));
    else if (act === 'toggle') toggleLesson(id, parseInt(el.getAttribute('data-i'), 10));
    else if (act === 'pay') doPay(id);
    else if (window.Admin && Admin.handleClick(act, el, ev)) return;
  });

  document.addEventListener('change', function (ev) {
    if (ev.target.name === 'pm') {
      var v = ev.target.value, s = D().settings;
      var box = document.getElementById('pm-info');
      if (!box) return;
      var html = '';
      if (v.indexOf('فودافون') === 0) html = '<div class="tiny muted">' + (A.isEn() ? 'Send to Vodafone Cash' : 'حوّل على فودافون كاش') + '</div><b style="font-size:19px;color:var(--navy);direction:ltr;display:block">' + e(s.vodafone) + '</b>';
      else if (v.indexOf('إنستاباي') === 0) html = '<div class="tiny muted">InstaPay</div><b style="font-size:17px;color:var(--navy);direction:ltr;display:block">' + e(s.instapay) + '</b>';
      else html = '<div class="tiny muted">' + (A.isEn() ? 'Bank account' : 'حساب البنك') + '</div><b style="font-size:14px;color:var(--navy);display:block">' + e(s.bank) + '</b>';
      box.innerHTML = html;
    }
  });

  document.addEventListener('submit', function (ev) {
    var f = ev.target.getAttribute('data-form');
    if (!f) return;
    ev.preventDefault();
    if (f === 'login') {
      var phone = (document.getElementById('lg-phone').value || '').trim();
      var pass = document.getElementById('lg-pass').value || '';
      var s = D().students.filter(function (x) { return x.phone === phone; })[0];
      if (!s || s.pass !== pass) { document.getElementById('lg-err').textContent = A.isEn() ? 'Wrong phone or password.' : 'الرقم أو كلمة السر غلط.'; return; }
      D().user = s; if (s.role === 'instructor') D().admin = true;
      A.save(); go(s.role === 'instructor' ? '/admin' : '/student');
    }
    else if (f === 'register') {
      var name = (document.getElementById('rg-name').value || '').trim();
      var ph = (document.getElementById('rg-phone').value || '').trim();
      var em = (document.getElementById('rg-email').value || '').trim();
      var pw = document.getElementById('rg-pass').value || '';
      var err = document.getElementById('rg-err');
      if (name.length < 3) { err.textContent = A.isEn() ? 'Enter your full name.' : 'اكتب اسمك بالكامل.'; return; }
      if (!/^01\d{9}$/.test(ph)) { err.textContent = A.isEn() ? 'Phone must be 11 digits starting 01.' : 'الموبايل لازم 11 رقم ويبدأ بـ 01.'; return; }
      if (D().students.some(function (x) { return x.phone === ph; })) { err.textContent = A.isEn() ? 'This phone is registered.' : 'الرقم مسجل قبل كده — سجّل دخول.'; return; }
      if (pw.length < 6) { err.textContent = A.isEn() ? 'Password 6+ characters.' : 'كلمة السر 6 حروف على الأقل.'; return; }
      var ns = { id: A.uid('st'), name: name, phone: ph, email: em, pass: pw, role: 'student', date: A.today() };
      D().students.push(ns); D().user = ns;
      A.notify('welcome', { academy: D().settings.academy, name: name, phone: ph }, em);
      A.notify('admin_new_student', { academy: D().settings.academy, name: name, phone: ph, email: em }, D().settings.academy);
      A.save(); go('/student');
    }
    else if (f === 'verify') {
      var code = (document.getElementById('v-code').value || '').trim();
      go('/verify/' + encodeURIComponent(code));
    }
    else if (window.Admin && Admin.handleSubmit(f, ev)) return;
  });

  function toggleLesson(id, i) {
    var u = D().user; if (!u) { go('/login'); return; }
    var c = A.course(id); if (!c) return;
    var key = u.id + ':' + id;
    D().progress[key] = D().progress[key] || [];
    var at = D().progress[key].indexOf(i);
    if (at > -1) { D().progress[key].splice(at, 1); }
    else {
      D().progress[key].push(i);
      A.notify('lesson_done', { name: u.name, course: c.title, lesson: c.lessons[i].t, progress: A.progressOf(u.id, id) }, u.email);
      if (D().progress[key].length >= c.lessons.length && !A.certOf(u.id, id)) {
        var code = A.certCode();
        D().certs.push({ code: code, studentId: u.id, studentName: u.name, courseId: id, courseTitle: c.title, teacher: c.teacher, hours: A.hoursOf(c), date: A.today() });
        A.notify('course_done', { name: u.name, course: c.title, code: code }, u.email);
      }
    }
    A.save(); render();
  }

  function doPay(id) {
    var c = A.course(id); if (!c) return;
    var d = D();
    if (!d.user) {
      var nm = ((document.getElementById('ck-name') || {}).value || '').trim();
      var ph = ((document.getElementById('ck-phone') || {}).value || '').trim();
      var em = ((document.getElementById('ck-email') || {}).value || '').trim();
      if (nm.length < 3) { alert(A.isEn() ? 'Enter your name.' : 'اكتب اسمك.'); return; }
      if (!/^01\d{9}$/.test(ph)) { alert(A.isEn() ? 'Phone must be 11 digits starting 01.' : 'الموبايل لازم 11 رقم ويبدأ بـ 01.'); return; }
      var ex = d.students.filter(function (x) { return x.phone === ph; })[0];
      if (ex) d.user = ex;
      else { var ns = { id: A.uid('st'), name: nm, phone: ph, email: em, pass: '123456', role: 'student', date: A.today() }; d.students.push(ns); d.user = ns; }
    }
    var pm = document.querySelector('input[name="pm"]:checked');
    var method = pm ? pm.value : 'فودافون كاش';
    var proof = document.getElementById('ck-proof');
    var auto = document.getElementById('ck-auto');
    var file = proof && proof.files && proof.files[0];
    var pay = {
      id: A.uid('pay'), studentId: d.user.id, studentName: d.user.name, studentPhone: d.user.phone,
      courseId: c.id, courseTitle: c.title, amount: c.price, method: method, date: A.today(),
      status: 'pending', proofName: file ? file.name : ''
    };
    d.payments.push(pay);
    if (!A.enrollOf(d.user.id, c.id)) d.enrollments.push({ studentId: d.user.id, courseId: c.id, date: A.today(), status: 'pending' });
    A.notify('payment_received', { name: d.user.name, course: c.title, amount: A.money(c.price) }, d.user.email);
    A.notify('admin_new_enrollment', { name: d.user.name, phone: d.user.phone, course: c.title, amount: A.money(c.price) }, d.settings.academy);
    A.save();

    if (auto && auto.checked) {
      setTimeout(function () {
        pay.status = 'confirmed';
        var en = A.enrollOf(pay.studentId, pay.courseId); if (en) en.status = 'active';
        A.notify('payment_confirmed', { name: pay.studentName, course: pay.courseTitle, link: location.origin + location.pathname + '#/learn/' + pay.courseId }, (A.student(pay.studentId) || {}).email);
        A.save(); render();
      }, 1400);
    }
    go('/pending/' + pay.id);
  }

  window.App = { render: render, go: go };
  window.addEventListener('hashchange', render);
  render();
})();
