/* ALMOHANDIS ACADEMY — instructor dashboard */
window.Admin = (function () {
  'use strict';
  var A = AC;
  function D() { return A.db; }
  function e(s) { return A.esc(s); }
  function go(p) { location.hash = '#' + p; }
  function money(n) { return A.money(n); }
  function pill(status) {
    var map = { confirmed: ['pill', 'مؤكد'], pending: ['pill amber', 'قيد المراجعة'], rejected: ['pill gray', 'مرفوض'], active: ['pill', 'مفعّل'], queued: ['pill amber', 'في الانتظار'], sent: ['pill', 'تم الإرسال'] };
    var x = map[status] || ['pill gray', status];
    return '<span class="' + x[0] + '">' + x[1] + '</span>';
  }

  var TABS = [
    ['', 'نظرة عامة'], ['departments', 'الأقسام'], ['courses', 'الكورسات'], ['students', 'الطلاب'],
    ['payments', 'المدفوعات'], ['reports', 'التقارير'], ['notifications', 'الإشعارات'], ['settings', 'الإعدادات']
  ];

  function shell(tab, body) {
    var tabs = TABS.map(function (x) {
      var href = '#/admin' + (x[0] ? '/' + x[0] : '');
      var on = (tab === x[0]) ? ' on' : '';
      return '<a class="' + on + '" href="' + href + '">' + x[1] + '</a>';
    }).join('');
    return '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">' +
      '<h1 style="font-size:22px;color:var(--navy);margin:0">لوحة تحكم المدرس</h1>' +
      '<div style="display:flex;gap:8px"><a class="btn sm ghost" href="#/">الموقع</a>' +
      '<button class="btn sm ghost" data-act="a-logout">خروج</button></div></div>' +
      '<div class="tabs">' + tabs + '</div>' + body;
  }

  function gate() {
    return '<div class="success"><div style="font-size:38px">🔐</div>' +
      '<h1 style="font-size:20px;color:var(--navy)">دخول لوحة التحكم</h1>' +
      '<p class="muted small">حساب المدرس النموذجي: <b>01000000000</b> / <b>teacher123</b></p>' +
      '<form data-form="admin-login">' +
      '<div class="field"><label>رقم الموبايل</label><input id="ad-phone" inputmode="tel" placeholder="01xxxxxxxxx" value="01000000000"></div>' +
      '<div class="field"><label>كلمة السر</label><input id="ad-pass" type="password" value="teacher123"></div>' +
      '<div id="ad-err" class="tiny" style="color:var(--danger);margin-bottom:10px"></div>' +
      '<button class="btn amber block" type="submit">دخول</button></form></div>';
  }

  function view(parts) {
    if (!D().admin) return gate();
    var tab = parts[0] || '';
    if (tab === '') return shell('', overview());
    if (tab === 'departments') return shell('departments', departments());
    if (tab === 'courses') return shell('courses', courses());
    if (tab === 'course') return shell('courses', courseEditor(parts[1]));
    if (tab === 'students') return shell('students', students());
    if (tab === 'payments') return shell('payments', payments());
    if (tab === 'reports') return shell('reports', reports());
    if (tab === 'notifications') return shell('notifications', notifications());
    if (tab === 'settings') return shell('settings', settings());
    return shell('', overview());
  }

  /* ---------- overview ---------- */
  function overview() {
    var pend = D().payments.filter(function (p) { return p.status === 'pending'; });
    var activeEnr = D().enrollments.filter(function (x) { return x.status === 'active'; });
    var kpi = function (k, v, s) {
      return '<div class="kpi"><div class="k">' + k + '</div><div class="v">' + v + (s ? ' <small>' + s + '</small>' : '') + '</div></div>';
    };
    var rows = D().payments.slice(0, 6).map(function (p) {
      return '<tr><td>' + e(p.studentName) + '</td><td>' + e(p.courseTitle) + '</td><td><b>' + money(p.amount) + '</b></td><td>' + e(p.method) + '</td><td>' + pill(p.status) + '</td>' +
        '<td>' + (p.status === 'pending' ? '<button class="btn sm teal" data-act="a-confirm" data-id="' + p.id + '">تأكيد</button>' : '') + '</td></tr>';
    }).join('') || '<tr><td colspan="6" class="muted">لسه مفيش مدفوعات.</td></tr>';

    return '<div class="kpis">' + kpi('الإيرادات المؤكدة', money(A.revenue())) + kpi('طلاب', D().students.filter(function (s) { return s.role !== 'instructor'; }).length) +
      kpi('اشتراكات مفعّلة', activeEnr.length) + kpi('مدفوعات في الانتظار', pend.length) + '</div>' +
      '<div class="panel" style="margin-bottom:14px"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">آخر المدفوعات</h3>' +
      '<div style="overflow-x:auto"><table><thead><tr><th>الطالب</th><th>الكورس</th><th>المبلغ</th><th>الطريقة</th><th>الحالة</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
      (pend.length ? '<div class="panel" style="border-color:#F6E2B8;background:#FFFBF2"><b>عندك ' + pend.length + ' تحويل مستني تأكيد.</b> <a class="btn-link" href="#/admin/payments">افتح المدفوعات</a></div>' : '');
  }

  /* ---------- departments ---------- */
  function departments() {
    var mains = D().departments.filter(function (d) { return !d.parentId; }).sort(A.byOrder);
    var rows = '';
    mains.forEach(function (m, mi) {
      var kids = A.childrenOf(m.id);
      rows += '<tr style="background:#F8FBFD"><td><b style="color:' + m.color + '">' + e(m.icon) + ' ' + e(m.name) + '</b>' +
        '<div class="tiny muted">' + e(m.desc || '') + '</div></td>' +
        '<td>' + A.coursesOf(m.id).length + '</td><td>' + kids.length + '</td>' +
        '<td>' + (m.hidden ? '<span class="pill gray">مخفي</span>' : '<span class="pill">ظاهر</span>') + '</td>' +
        '<td style="white-space:nowrap">' +
        '<button class="btn sm ghost" data-act="a-dept-up" data-id="' + m.id + '" ' + (mi === 0 ? 'disabled' : '') + '>↑</button> ' +
        '<button class="btn sm ghost" data-act="a-dept-down" data-id="' + m.id + '" ' + (mi === mains.length - 1 ? 'disabled' : '') + '>↓</button> ' +
        '<button class="btn sm ghost" data-act="a-dept-hide" data-id="' + m.id + '">' + (m.hidden ? 'إظهار' : 'إخفاء') + '</button> ' +
        '<button class="btn sm ghost" data-act="a-dept-del" data-id="' + m.id + '">حذف</button>' +
        '</td></tr>';
      kids.forEach(function (k, ki) {
        rows += '<tr><td style="padding-inline-start:34px"><span style="color:' + (k.color || m.color) + '">↳ ' + e(k.icon) + '</span> ' + e(k.name) + '</td>' +
          '<td>' + A.coursesOf(k.id).length + '</td><td>—</td>' +
          '<td>' + (k.hidden ? '<span class="pill gray">مخفي</span>' : '<span class="pill">ظاهر</span>') + '</td>' +
          '<td style="white-space:nowrap">' +
          '<button class="btn sm ghost" data-act="a-dept-up" data-id="' + k.id + '" ' + (ki === 0 ? 'disabled' : '') + '>↑</button> ' +
          '<button class="btn sm ghost" data-act="a-dept-down" data-id="' + k.id + '" ' + (ki === kids.length - 1 ? 'disabled' : '') + '>↓</button> ' +
          '<button class="btn sm ghost" data-act="a-dept-hide" data-id="' + k.id + '">' + (k.hidden ? 'إظهار' : 'إخفاء') + '</button> ' +
          '<button class="btn sm ghost" data-act="a-dept-del" data-id="' + k.id + '">حذف</button>' +
          '</td></tr>';
      });
    });

    var parents = '<option value="">— قسم رئيسي جديد —</option>' +
      mains.map(function (m) { return '<option value="' + m.id + '">داخل: ' + e(m.name) + '</option>'; }).join('');

    return '<div class="panel" style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
      '<h3 style="font-size:16px;color:var(--navy);margin:0">شجرة الأقسام (' + D().departments.length + ')</h3>' +
      '<span class="pill gray">' + mains.length + ' أقسام رئيسية</span></div>' +
      '<div style="overflow-x:auto;margin-top:10px"><table><thead><tr><th>القسم</th><th>كورسات</th><th>فرعية</th><th>الحالة</th><th>إدارة</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
      '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">إضافة قسم</h3>' +
      '<form data-form="add-dept"><div class="row2">' +
      '<div class="field"><label>اسم القسم</label><input id="dp-name" placeholder="مثال: دورات الحاسوب"></div>' +
      '<div class="field"><label>تحت قسم</label><select id="dp-parent">' + parents + '</select></div></div>' +
      '<div class="row2"><div class="field"><label>أيقونة (حرف أو إيموجي)</label><input id="dp-icon" placeholder="ج" value="ج"></div>' +
      '<div class="field"><label>اللون</label><input id="dp-color" type="color" value="#0E2A47" style="height:46px;padding:4px"></div></div>' +
      '<div class="field"><label>وصف قصير</label><input id="dp-desc" placeholder="ابتدائي · إعدادي · ثانوي"></div>' +
      '<button class="btn teal" type="submit">أضف القسم</button></form></div>';
  }

  /* ---------- courses ---------- */
  function courses() {
    var rows = D().courses.map(function (c) {
      var d = A.dept(c.deptId);
      var n = D().enrollments.filter(function (x) { return x.courseId === c.id && x.status === 'active'; }).length;
      return '<tr><td><b>' + e(c.title) + '</b><div class="tiny muted">' + e(c.teacher) + '</div></td>' +
        '<td>' + e(d ? d.name : '—') + '</td><td>' + money(c.price) + '</td><td>' + c.lessons.length + '</td><td>' + n + '</td>' +
        '<td>' + (c.hidden ? '<span class="pill gray">مخفي</span>' : '<span class="pill">منشور</span>') + '</td>' +
        '<td style="white-space:nowrap"><a class="btn sm ghost" href="#/admin/course/' + c.id + '">تحرير</a> ' +
        '<button class="btn sm ghost" data-act="a-course-hide" data-id="' + c.id + '">' + (c.hidden ? 'نشر' : 'إخفاء') + '</button> ' +
        '<button class="btn sm ghost" data-act="a-course-del" data-id="' + c.id + '">حذف</button></td></tr>';
    }).join('');

    var opts = D().departments.sort(A.byOrder).map(function (d) { return '<option value="' + d.id + '">' + (d.parentId ? '— ' : '') + e(d.name) + '</option>'; }).join('');

    return '<div class="panel" style="margin-bottom:14px"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">الكورسات (' + D().courses.length + ')</h3>' +
      '<div style="overflow-x:auto"><table><thead><tr><th>الكورس</th><th>القسم</th><th>السعر</th><th>دروس</th><th>طلاب</th><th>الحالة</th><th>إدارة</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
      '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">إضافة كورس</h3>' +
      '<form data-form="add-course"><div class="row2">' +
      '<div class="field"><label>اسم الكورس</label><input id="nc-title" placeholder="مثال: دورة الإكسل للمحاسبين"></div>' +
      '<div class="field"><label>المدرب</label><input id="nc-teacher" placeholder="اسم المدرب"></div></div>' +
      '<div class="row2"><div class="field"><label>القسم</label><select id="nc-dept">' + opts + '</select></div>' +
      '<div class="field"><label>السعر (ج.م)</label><input id="nc-price" inputmode="numeric" placeholder="500"></div></div>' +
      '<div class="field"><label>وصف قصير</label><input id="nc-desc" placeholder="الكورس ده بيعلّم إيه؟"></div>' +
      '<button class="btn teal" type="submit">أضف الكورس</button></form></div>';
  }

  function courseEditor(id) {
    var c = A.course(id); if (!c) return '<div class="panel">الكورس مش موجود</div>';
    var opts = D().departments.map(function (d) { return '<option value="' + d.id + '"' + (d.id === c.deptId ? ' selected' : '') + '>' + e(d.name) + '</option>'; }).join('');
    var lessons = c.lessons.map(function (l, i) {
      var icons = { video: '▶ فيديو', link: '🔗 لينك', file: '📎 ملف', text: '📝 نص' };
      return '<div class="lesson"><span class="n">' + (i + 1) + '</span>' +
        '<span class="t">' + e(l.t) + ' <span class="tiny muted">' + (icons[l.type] || '') + ' · ' + e(l.dur || '') + (l.free ? ' · مجاني' : '') + '</span></span>' +
        '<button class="btn sm ghost" data-act="a-les-up" data-id="' + c.id + '" data-i="' + i + '">↑</button>' +
        '<button class="btn sm ghost" data-act="a-les-del" data-id="' + c.id + '" data-i="' + i + '">حذف</button></div>';
    }).join('') || '<div class="muted small">مفيش دروس لسه.</div>';

    return '<a class="btn-link" href="#/admin/courses" style="display:inline-block;margin-bottom:10px">→ الكورسات</a>' +
      '<div class="panel" style="margin-bottom:14px"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">بيانات الكورس</h3>' +
      '<form data-form="edit-course"><input type="hidden" id="ec-id" value="' + c.id + '">' +
      '<div class="row2"><div class="field"><label>الاسم</label><input id="ec-title" value="' + e(c.title) + '"></div>' +
      '<div class="field"><label>المدرب</label><input id="ec-teacher" value="' + e(c.teacher) + '"></div></div>' +
      '<div class="row2"><div class="field"><label>القسم</label><select id="ec-dept">' + opts + '</select></div>' +
      '<div class="field"><label>السعر</label><input id="ec-price" inputmode="numeric" value="' + c.price + '"></div></div>' +
      '<div class="field"><label>الوصف</label><textarea id="ec-desc" rows="2">' + e(c.desc) + '</textarea></div>' +
      '<button class="btn teal" type="submit">حفظ</button></form></div>' +
      '<div class="panel" style="margin-bottom:14px"><h3 style="font-size:16px;color:var(--navy);margin-bottom:8px">الدروس (' + c.lessons.length + ')</h3>' + lessons + '</div>' +
      '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">إضافة درس</h3>' +
      '<form data-form="add-lesson"><input type="hidden" id="al-course" value="' + c.id + '">' +
      '<div class="row2"><div class="field"><label>عنوان الدرس</label><input id="al-title" placeholder="اسم الدرس"></div>' +
      '<div class="field"><label>النوع</label><select id="al-type"><option value="video">فيديو</option><option value="link">لينك خارجي</option><option value="file">ملف</option><option value="text">نص</option></select></div></div>' +
      '<div class="row2"><div class="field"><label>المدة (مثال 12:30)</label><input id="al-dur" placeholder="12:30"></div>' +
      '<div class="field"><label>مجاني؟</label><select id="al-free"><option value="0">للمشتركين فقط</option><option value="1">مجاني للتجربة</option></select></div></div>' +
      '<div class="field"><label>لينك الفيديو / الملف (اختياري)</label><input id="al-url" placeholder="https://…" dir="ltr"></div>' +
      '<div class="field"><label>نص الدرس (لو النوع نص)</label><textarea id="al-body" rows="2" placeholder="اكتب محتوى الدرس"></textarea></div>' +
      '<button class="btn teal" type="submit">أضف الدرس</button></form></div>';
  }

  /* ---------- students ---------- */
  function students() {
    var rows = D().students.filter(function (s) { return s.role !== 'instructor'; }).map(function (s) {
      var en = D().enrollments.filter(function (x) { return x.studentId === s.id; });
      var avg = en.length ? Math.round(en.reduce(function (a, x) { return a + A.progressOf(s.id, x.courseId); }, 0) / en.length) : 0;
      return '<tr><td><b>' + e(s.name) + '</b></td><td dir="ltr">' + e(s.phone) + '</td><td class="muted">' + e(s.email || '—') + '</td>' +
        '<td>' + en.length + '</td><td>' + avg + '%</td><td class="muted">' + e(s.date) + '</td></tr>';
    }).join('') || '<tr><td colspan="6" class="muted">مفيش طلاب لسه.</td></tr>';
    return '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">الطلاب</h3>' +
      '<div style="overflow-x:auto"><table><thead><tr><th>الاسم</th><th>الموبايل</th><th>الإيميل</th><th>كورسات</th><th>متوسط التقدم</th><th>تاريخ التسجيل</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  }

  /* ---------- payments ---------- */
  function payments() {
    var rows = D().payments.slice().reverse().map(function (p) {
      return '<tr><td>' + e(p.studentName) + '<div class="tiny muted" dir="ltr">' + e(p.studentPhone || '') + '</div></td>' +
        '<td>' + e(p.courseTitle) + '</td><td><b>' + money(p.amount) + '</b></td><td>' + e(p.method) + '</td>' +
        '<td class="muted tiny">' + e(p.date) + '</td><td>' + pill(p.status) + '</td>' +
        '<td class="tiny muted">' + (p.proofName ? '📎 ' + e(p.proofName) : '—') + '</td>' +
        '<td style="white-space:nowrap">' + (p.status === 'pending'
          ? '<button class="btn sm teal" data-act="a-confirm" data-id="' + p.id + '">تأكيد</button> <button class="btn sm ghost" data-act="a-reject" data-id="' + p.id + '">رفض</button>'
          : '—') + '</td></tr>';
    }).join('') || '<tr><td colspan="8" class="muted">مفيش مدفوعات لسه — اعمل اشتراك نموذجي من الموقع.</td></tr>';
    var pend = D().payments.filter(function (p) { return p.status === 'pending'; }).length;
    return '<div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">' +
      '<h3 style="font-size:16px;color:var(--navy);margin:0">المدفوعات والتحويلات</h3>' +
      '<span class="pill amber">' + pend + ' في الانتظار</span></div>' +
      '<div style="overflow-x:auto"><table><thead><tr><th>الطالب</th><th>الكورس</th><th>المبلغ</th><th>الطريقة</th><th>التاريخ</th><th>الحالة</th><th>الإثبات</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="tiny muted" style="margin-top:10px">التأكيد بيفتح الكورس للطالب فورًا ويولّد إشعار تأكيد.</div></div>';
  }

  /* ---------- reports ---------- */
  function reports() {
    var confirmed = D().payments.filter(function (p) { return p.status === 'confirmed'; });
    var byCourse = {};
    confirmed.forEach(function (p) { byCourse[p.courseId] = byCourse[p.courseId] || { n: 0, sum: 0, title: p.courseTitle }; byCourse[p.courseId].n++; byCourse[p.courseId].sum += p.amount; });
    var top = Object.keys(byCourse).map(function (k) { return byCourse[k]; }).sort(function (a, b) { return b.sum - a.sum; });
    var maxSum = top.length ? top[0].sum : 1;

    var months = {};
    confirmed.forEach(function (p) { months[p.date] = (months[p.date] || 0) + p.amount; });
    var monthRows = Object.keys(months).slice(-6).map(function (k) {
      return '<div class="summary-line"><span>' + e(k) + '</span><b>' + money(months[k]) + '</b></div>';
    }).join('') || '<div class="muted small">مفيش بيانات لسه.</div>';

    var bars = top.map(function (x) {
      return '<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:4px"><span>' + e(x.title) + '</span><b>' + money(x.sum) + ' · ' + x.n + ' اشتراك</b></div>' +
        '<div class="progress"><i style="width:' + Math.round(x.sum / maxSum * 100) + '%"></i></div></div>';
    }).join('') || '<div class="muted small">مفيش مبيعات لسه.</div>';

    var completion = D().courses.map(function (c) {
      var en = D().enrollments.filter(function (x) { return x.courseId === c.id && x.status === 'active'; });
      if (!en.length) return null;
      var avg = Math.round(en.reduce(function (a, x) { return a + A.progressOf(x.studentId, c.id); }, 0) / en.length);
      return '<tr><td>' + e(c.title) + '</td><td>' + en.length + '</td><td><b>' + avg + '%</b></td><td>' + D().certs.filter(function (x) { return x.courseId === c.id; }).length + '</td></tr>';
    }).filter(Boolean).join('') || '<tr><td colspan="4" class="muted">مفيش اشتراكات لسه.</td></tr>';

    return '<div class="kpis"><div class="kpi"><div class="k">إجمالي الإيرادات</div><div class="v">' + money(A.revenue()) + '</div></div>' +
      '<div class="kpi"><div class="k">عدد المدفوعات</div><div class="v">' + confirmed.length + '</div></div>' +
      '<div class="kpi"><div class="k">متوسط قيمة الاشتراك</div><div class="v">' + (confirmed.length ? money(Math.round(A.revenue() / confirmed.length)) : money(0)) + '</div></div>' +
      '<div class="kpi"><div class="k">شهادات صادرة</div><div class="v">' + D().certs.length + '</div></div></div>' +
      '<div class="split" style="grid-template-columns:1fr 1fr">' +
      '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">أكثر الكورسات مبيعًا</h3>' + bars + '</div>' +
      '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">المبيعات</h3>' + monthRows + '</div></div>' +
      '<div class="panel" style="margin-top:14px"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">نسبة الإتمام لكل كورس</h3>' +
      '<div style="overflow-x:auto"><table><thead><tr><th>الكورس</th><th>طلاب</th><th>متوسط الإتمام</th><th>شهادات</th></tr></thead><tbody>' + completion + '</tbody></table></div></div>';
  }

  /* ---------- notifications ---------- */
  function notifications() {
    var rows = D().notifications.slice(0, 40).map(function (n) {
      return '<tr><td><b>' + e(n.subject) + '</b><div class="tiny muted">' + e(n.body.split('\n')[0]) + '</div></td>' +
        '<td dir="ltr" class="tiny">' + e(n.to || '—') + '</td><td class="tiny muted">' + e(n.date) + '</td>' +
        '<td>' + pill(n.status) + '</td>' +
        '<td style="white-space:nowrap"><a class="btn sm ghost" href="' + e(A.notifyText(n)) + '">إرسال</a> ' +
        '<button class="btn sm ghost" data-act="a-notif-sent" data-id="' + n.id + '">تم</button></td></tr>';
    }).join('') || '<tr><td colspan="5" class="muted">مفيش إشعارات لسه.</td></tr>';
    var queued = D().notifications.filter(function (n) { return n.status === 'queued'; }).length;
    return '<div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">' +
      '<h3 style="font-size:16px;color:var(--navy);margin:0">الإشعارات</h3>' +
      '<div style="display:flex;gap:8px"><span class="pill amber">' + queued + ' في الانتظار</span>' +
      '<button class="btn sm teal" data-act="a-notif-all">إرسال الكل</button></div></div>' +
      '<div style="overflow-x:auto"><table><thead><tr><th>الإشعار</th><th>المستلم</th><th>التاريخ</th><th>الحالة</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="tiny muted" style="margin-top:10px">الإرسال بيفتح الإيميل جاهز بضغطة، أو بيتبعت أوتوماتيك لو ربطت مزوّد من الإعدادات.</div></div>';
  }

  /* ---------- settings ---------- */
  function settings() {
    var s = D().settings;
    var f = function (id, label, val, type) {
      return '<div class="field"><label>' + label + '</label><input id="' + id + '" value="' + e(val || '') + '" ' + (type === 'ltr' ? 'dir="ltr"' : '') + '></div>';
    };
    return '<div class="panel" style="margin-bottom:14px"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">بيانات الأكاديمية</h3>' +
      '<form data-form="save-settings"><div class="row2">' + f('st-academy', 'اسم الأكاديمية', s.academy) + f('st-academyEn', 'الاسم بالإنجليزي', s.academyEn, 'ltr') + '</div>' +
      '<div class="row2">' + f('st-logo', 'حرف اللوجو', s.logoText) + f('st-whatsapp', 'واتساب (بصيغة دولية)', s.whatsapp, 'ltr') + '</div>' +
      '<div class="row2">' + f('st-vodafone', 'فودافون كاش', s.vodafone, 'ltr') + f('st-instapay', 'إنستاباي', s.instapay, 'ltr') + '</div>' +
      f('st-bank', 'حساب البنك', s.bank) +
      '<div class="field"><label>ملاحظة الدفع بالكارت</label><textarea id="st-cardNote" rows="2">' + e(s.cardNote) + '</textarea></div>' +
      '<div class="field"><label>مزوّد الإشعارات (Webhook)</label><input id="st-webhook" dir="ltr" value="' + e(s.webhook) + '">' +
      '<div class="hint">FormSubmit جاهز: https://formsubmit.co/ajax/ — أو أي مزوّد (Resend/Brevo) بيقبل POST بنفس الشكل.</div></div>' +
      '<button class="btn teal" type="submit">حفظ الإعدادات</button></form></div>' +
      '<div class="panel"><h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">بيانات النسخة</h3>' +
      '<p class="small muted">النسخة دي نسخة عرض وبياناتها محفوظة على المتصفح. في النسخة المسلّمة للعميل بتربط على قاعدة بيانات (Supabase) عشان كل الأجهزة تشوف نفس البيانات.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm ghost" data-act="a-export">تصدير البيانات JSON</button>' +
      '<button class="btn sm ghost" data-act="a-reset">إعادة ضبط البيانات النموذجية</button></div></div>';
  }

  /* ---------- handlers ---------- */
  function handleClick(act, el) {
    var id = el.getAttribute('data-id');
    var i = parseInt(el.getAttribute('data-i'), 10);
    var d = D();

    if (act === 'a-logout') { d.admin = false; d.user = null; A.save(); go('/'); return true; }
    if (act === 'a-confirm') {
      var p = d.payments.filter(function (x) { return x.id === id; })[0]; if (!p) return true;
      p.status = 'confirmed';
      var en = A.enrollOf(p.studentId, p.courseId);
      if (en) en.status = 'active'; else d.enrollments.push({ studentId: p.studentId, courseId: p.courseId, date: A.today(), status: 'active' });
      var st = A.student(p.studentId) || {};
      A.notify('payment_confirmed', { name: p.studentName, course: p.courseTitle, link: A.siteLink('/learn/' + p.courseId) }, st.email || '');
      A.save(); App.render(); return true;
    }
    if (act === 'a-reject') {
      var pr = d.payments.filter(function (x) { return x.id === id; })[0]; if (!pr) return true;
      pr.status = 'rejected';
      var enr = A.enrollOf(pr.studentId, pr.courseId); if (enr) enr.status = 'pending';
      var st2 = A.student(pr.studentId) || {};
      A.notify('payment_rejected', { name: pr.studentName, course: pr.courseTitle, link: A.siteLink('/student') }, st2.email || '');
      A.save(); App.render(); return true;
    }
    if (act === 'a-dept-hide') { var dp = A.dept(id); dp.hidden = !dp.hidden; A.save(); App.render(); return true; }
    if (act === 'a-dept-del') {
      if (A.coursesOf(id).length) { alert('القسم فيه كورسات — انقلها أو احذفها الأول.'); return true; }
      if (A.childrenOf(id).length) { alert('القسم فيه أقسام فرعية — احذفها الأول.'); return true; }
      d.departments = d.departments.filter(function (x) { return x.id !== id; }); A.save(); App.render(); return true;
    }
    if (act === 'a-dept-up' || act === 'a-dept-down') {
      var me = A.dept(id);
      var list = d.departments.filter(function (x) { return (x.parentId || null) === ((me && me.parentId) || null); }).sort(A.byOrder);
      var idx = list.findIndex(function (x) { return x.id === id; });
      var swap = act === 'a-dept-up' ? idx - 1 : idx + 1;
      if (swap >= 0 && swap < list.length) {
        var t = list[idx].order; list[idx].order = list[swap].order; list[swap].order = t;
        A.save(); App.render();
      }
      return true;
    }
    if (act === 'a-course-hide') { var c = A.course(id); c.hidden = !c.hidden; A.save(); App.render(); return true; }
    if (act === 'a-course-del') {
      if (!confirm('حذف الكورس نهائي؟')) return true;
      d.courses = d.courses.filter(function (x) { return x.id !== id; }); A.save(); App.render(); return true;
    }
    if (act === 'a-les-del') { var cc = A.course(id); cc.lessons.splice(i, 1); A.save(); App.render(); return true; }
    if (act === 'a-les-up') {
      var c2 = A.course(id); if (i > 0) { var tmp = c2.lessons[i - 1]; c2.lessons[i - 1] = c2.lessons[i]; c2.lessons[i] = tmp; A.save(); App.render(); }
      return true;
    }
    if (act === 'a-notif-sent') {
      var n = d.notifications.filter(function (x) { return x.id === id; })[0];
      if (n) { n.status = 'sent'; A.save(); App.render(); }
      return true;
    }
    if (act === 'a-notif-all') { sendAll(); return true; }
    if (act === 'a-export') {
      var blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'academy-data.json'; a.click();
      return true;
    }
    if (act === 'a-reset') {
      if (!confirm('إعادة ضبط كل البيانات النموذجية؟')) return true;
      AC.reset(); App.render(); return true;
    }
    return false;
  }

  function sendAll() {
    var d = D();
    var queued = d.notifications.filter(function (n) { return n.status === 'queued'; });
    if (!queued.length) { alert('مفيش إشعارات في الانتظار.'); return; }
    var base = (d.settings.webhook || '').trim();
    if (!base) { alert('مفيش مزوّد مربوط. من الإعدادات اكتب رابط الـ Webhook، أو ابعت فردي بالضغط على «إرسال».'); return; }
    var done = 0, failed = 0;
    queued.forEach(function (n) {
      var url = base;
      if (/\/$/.test(url)) url = url + encodeURIComponent(n.to || d.settings.academy);
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ _subject: n.subject, name: d.settings.academy, email: n.to || '', message: n.body, subject: n.subject })
      }).then(function (r) {
        if (r.ok) { n.status = 'sent'; done++; } else { failed++; }
      }).catch(function () { failed++; }).then(function () {
        if (done + failed === queued.length) { A.save(); App.render(); alert('تم إرسال ' + done + ' — فشل ' + failed); }
      });
    });
  }

  function handleSubmit(f, ev) {
    var d = D();
    if (f === 'admin-login') {
      var ph = (document.getElementById('ad-phone').value || '').trim();
      var pw = document.getElementById('ad-pass').value || '';
      var s = d.students.filter(function (x) { return x.phone === ph && x.role === 'instructor'; })[0];
      if (!s || s.pass !== pw) { document.getElementById('ad-err').textContent = 'بيانات غلط.'; return true; }
      d.admin = true; d.user = s; A.save(); App.render(); return true;
    }
    if (f === 'add-dept') {
      var name = (document.getElementById('dp-name').value || '').trim();
      if (name.length < 2) { alert('اكتب اسم القسم.'); return true; }
      var parent = document.getElementById('dp-parent').value || null;
      var siblings = d.departments.filter(function (x) { return (x.parentId || null) === parent; });
      var color = (document.getElementById('dp-color').value || '#0E2A47');
      d.departments.push({
        id: A.uid('d'), name: name, nameEn: name,
        icon: (document.getElementById('dp-icon').value || 'ج'),
        color: parent ? (A.dept(parent) || {}).color || color : color,
        parentId: parent,
        desc: (document.getElementById('dp-desc').value || ''),
        order: siblings.length + 1, hidden: false
      });
      A.save(); App.render(); return true;
    }
    if (f === 'add-course') {
      var title = (document.getElementById('nc-title').value || '').trim();
      var price = parseInt(document.getElementById('nc-price').value, 10) || 0;
      if (title.length < 3 || !price) { alert('اكتب اسم الكورس والسعر.'); return true; }
      d.courses.push({
        id: A.uid('c'), deptId: document.getElementById('nc-dept').value, title: title,
        teacher: (document.getElementById('nc-teacher').value || '').trim() || 'إدارة الأكاديمية',
        level: 'كل المستويات', price: price, old: 0, hidden: false,
        desc: (document.getElementById('nc-desc').value || '').trim() || 'كورس جديد.',
        learn: ['محتوى الكورس هيتحدد من لوحة التحكم'], lessons: []
      });
      var deptId = document.getElementById('nc-dept').value;
      d.students.filter(function (s) { return s.role !== 'instructor'; }).forEach(function (s) {
        if (d.enrollments.some(function (x) { return x.studentId === s.id && A.course(x.courseId) && A.course(x.courseId).deptId === deptId; })) {
          A.notify('new_course', { name: s.name, dept: (A.dept(deptId) || {}).name, course: title, link: A.siteLink('/courses') }, s.email);
        }
      });
      A.save(); App.render(); return true;
    }
    if (f === 'edit-course') {
      var c = A.course(document.getElementById('ec-id').value); if (!c) return true;
      c.title = (document.getElementById('ec-title').value || '').trim() || c.title;
      c.teacher = (document.getElementById('ec-teacher').value || '').trim() || c.teacher;
      c.deptId = document.getElementById('ec-dept').value;
      c.price = parseInt(document.getElementById('ec-price').value, 10) || c.price;
      c.desc = (document.getElementById('ec-desc').value || '').trim() || c.desc;
      A.save(); App.render(); return true;
    }
    if (f === 'add-lesson') {
      var cid = document.getElementById('al-course').value;
      var c3 = A.course(cid); if (!c3) return true;
      var lt = document.getElementById('al-title').value || '';
      if (lt.trim().length < 2) { alert('اكتب عنوان الدرس.'); return true; }
      var type = document.getElementById('al-type').value;
      c3.lessons.push({
        t: lt.trim(), type: type, dur: (document.getElementById('al-dur').value || '').trim() || '—',
        free: document.getElementById('al-free').value === '1',
        url: (document.getElementById('al-url').value || '').trim(),
        body: (document.getElementById('al-body').value || '').trim(),
        fileName: type === 'file' ? ((document.getElementById('al-url').value || 'file.pdf').split('/').pop()) : ''
      });
      A.save(); App.render(); return true;
    }
    if (f === 'save-settings') {
      var s2 = d.settings;
      s2.academy = document.getElementById('st-academy').value || s2.academy;
      s2.academyEn = document.getElementById('st-academyEn').value || s2.academyEn;
      s2.logoText = document.getElementById('st-logo').value || s2.logoText;
      s2.whatsapp = document.getElementById('st-whatsapp').value || s2.whatsapp;
      s2.vodafone = document.getElementById('st-vodafone').value || s2.vodafone;
      s2.instapay = document.getElementById('st-instapay').value || s2.instapay;
      s2.bank = document.getElementById('st-bank').value || s2.bank;
      s2.cardNote = document.getElementById('st-cardNote').value || s2.cardNote;
      s2.webhook = document.getElementById('st-webhook').value || '';
      A.save(); App.render(); return true;
    }
    return false;
  }

  return { view: view, handleClick: handleClick, handleSubmit: handleSubmit };
})();
