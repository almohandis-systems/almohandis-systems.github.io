/* ALMOHANDIS ACADEMY — data store, helpers, notifications (v3) */
window.AC = (function () {
  'use strict';

  var KEY = 'alm_academy_v3';

  function seed() {
    return {
      settings: {
        academy: 'أكاديمية النور',
        academyEn: 'Al Noor Academy',
        logoText: 'ن',
        whatsapp: '201013376681',
        vodafone: '0101 337 6681',
        instapay: 'noor.academy@instapay',
        bank: 'بنك مصر — أكاديمية النور — 1234 5678 9012 3456',
        cardNote: 'الدفع بالكارت (باي موب / فوري) بيشتغل بعد ما الأكاديمية تفتح حساب تاجر — بنجهزه في نفس اليوم.',
        webhook: 'https://formsubmit.co/ajax/',
        currency: 'ج.م'
      },
      departments: [
        { id: 'd1', name: 'تعليم عام', nameEn: 'General Education', icon: 'ت', desc: 'ابتدائي · إعدادي · ثانوي', order: 1, hidden: false },
        { id: 'd2', name: 'تحفيظ قرآن وتجويد', nameEn: 'Quran & Tajweed', icon: 'ق', desc: 'تحفيظ · تجويد · تفسير', order: 2, hidden: false },
        { id: 'd3', name: 'لغات', nameEn: 'Languages', icon: 'ل', desc: 'إنجليزي · فرنساوي · ألماني', order: 3, hidden: false },
        { id: 'd4', name: 'برمجة وتصميم', nameEn: 'Programming & Design', icon: 'ب', desc: 'برمجة · تصميم · كمبيوتر', order: 4, hidden: false },
        { id: 'd5', name: 'محاسبة وإدارة أعمال', nameEn: 'Accounting & Business', icon: 'م', desc: 'محاسبة · إدارة · تسويق', order: 5, hidden: false },
        { id: 'd6', name: 'مهارات وتطوير ذات', nameEn: 'Skills & Self Development', icon: 'ه', desc: 'تحدث · إدارة وقت · قيادة', order: 6, hidden: false },
        { id: 'd7', name: 'دورات مؤهلة لشهادة', nameEn: 'Certificate Programs', icon: 'ش', desc: 'دورات بشهادة معتمدة', order: 7, hidden: false }
      ],
      courses: [
        {
          id: 'c1', deptId: 'd4', title: 'أساسيات البرمجة من الصفر', teacher: 'م. أحمد سيد',
          level: 'مبتدئ', price: 750, old: 1200, hidden: false,
          desc: 'كورس عملي من أول سطر كود لحد أول مشروع كامل. مناسب لطلاب الثانوي والجامعة وأي حد عايز يبدأ.',
          learn: ['تفكر بطريقة المبرمج', 'تكتب كود Python من الصفر', 'تبني 3 مشاريع صغيرة', 'تجهز ملف أعمالك'],
          lessons: [
            { t: 'مقدمة: يعني إيه برمجة؟', type: 'video', dur: '12:30', free: true, url: '' },
            { t: 'تنصيب الأدوات وأول برنامج', type: 'video', dur: '18:10', free: true, url: '' },
            { t: 'ملف ملخص المتغيرات (PDF)', type: 'file', dur: 'ملف', fileName: 'variables-summary.pdf' },
            { t: 'المتغيرات وأنواع البيانات', type: 'video', dur: '22:05', url: '' },
            { t: 'شرح المشروع خطوة بخطوة', type: 'text', dur: 'قراءة', body: 'هنبني حاسبة بسيطة: 1) اطلب رقمين من المستخدم. 2) اطلب العملية. 3) اطبع الناتج. 4) جرّب حالات غلط وشوف الأخطاء.' }
          ]
        },
        {
          id: 'c2', deptId: 'd2', title: 'تحفيظ جزء عمّ بالتجويد', teacher: 'الشيخ محمود عبد الرحمن',
          level: 'كل المستويات', price: 400, old: 650, hidden: false,
          desc: 'برنامج تحفيظ مرتب سورة سورة مع تصحيح تلاوة وأحكام التجويد ومتابعة أسبوعية لحد ختم الجزء.',
          learn: ['تحفظ جزء عمّ كامل', 'تعرف أحكام التجويد الأساسية', 'تقرأ قراءة صحيحة', 'تتابع خطة أسبوعية'],
          lessons: [
            { t: 'خطة الحفظ وكيف تبدأ', type: 'video', dur: '10:20', free: true, url: '' },
            { t: 'سورة النبأ — تلاوة وتصحيح', type: 'video', dur: '26:40', url: '' },
            { t: 'أحكام التجويد الأساسية', type: 'video', dur: '18:55', url: '' },
            { t: 'مصحف الجزء للقراءة (PDF)', type: 'file', dur: 'ملف', fileName: 'juz-amma.pdf' },
            { t: 'المراجعة النهائية', type: 'video', dur: '20:00', url: '' }
          ]
        },
        {
          id: 'c3', deptId: 'd3', title: 'اللغة الإنجليزية — مستوى A1', teacher: 'أ. منى فؤاد',
          level: 'مبتدئ', price: 550, old: 800, hidden: false,
          desc: 'تأسيس إنجليزي من الحروف والنطق لحد تكوين جمل كاملة، بمحادثات صوتية وتمارين بعد كل درس.',
          learn: ['تعرّف نفسك وتتكلم في مواقف يومية', 'قواعد الأساسية ببساطة', '500 كلمة مستخدمة', 'تكتب فقرات قصيرة'],
          lessons: [
            { t: 'الحروف والنطق', type: 'video', dur: '15:10', free: true, url: '' },
            { t: 'التحيات والتعريف بالنفس', type: 'video', dur: '18:00', url: '' },
            { t: 'قائمة أهم 100 كلمة (PDF)', type: 'file', dur: 'ملف', fileName: 'top-100-words.pdf' },
            { t: 'الضمائر والجمل الأساسية', type: 'video', dur: '20:35', url: '' },
            { t: 'اختبار المستوى والمراجعة', type: 'text', dur: 'اختبار', body: 'اختبار قصير: 10 أسئلة اختيار من متعدد + قطعة قراءة. النجاح من 6 إجابات صح.' }
          ]
        },
        {
          id: 'c4', deptId: 'd1', title: 'رياضيات — الصف الثالث الثانوي', teacher: 'أ. هشام عبد الحميد',
          level: 'ثانوي', price: 900, old: 1300, hidden: false,
          desc: 'مراجعة شاملة على منهج الثالث الثانوي بشرح مبسط وحل امتحانات سنوات سابقة.',
          learn: ['تغطية المنهج كامل', 'حل امتحانات سنوات سابقة', 'إدارة وقت الامتحان'],
          lessons: [
            { t: 'خطة المراجعة', type: 'video', dur: '09:30', free: true, url: '' },
            { t: 'التفاضل — الجزء الأول', type: 'video', dur: '34:20', url: '' },
            { t: 'ملزمة المراجعة (PDF)', type: 'file', dur: 'ملف', fileName: 'math-revision.pdf' },
            { t: 'حل امتحان 2025', type: 'video', dur: '41:00', url: '' }
          ]
        },
        {
          id: 'c5', deptId: 'd5', title: 'محاسبة للمبتدئين + إدارة مشروع صغير', teacher: 'أ. كريم منصور',
          level: 'متوسط', price: 600, old: 900, hidden: false,
          desc: 'قيود وميزانيات بسيطة، وتسعير وتكاليف ومخزون — على إكسل تشغله من أول يوم.',
          learn: ['تعمل قيود يومية صح', 'تحسب تكلفتك الحقيقية', 'تسعّر بهامش ربح واضح', 'تتابع مخزونك'],
          lessons: [
            { t: 'يعني إيه محاسبة؟', type: 'video', dur: '13:20', free: true, url: '' },
            { t: 'شيت التكاليف (إكسل)', type: 'file', dur: 'ملف', fileName: 'costing-sheet.xlsx' },
            { t: 'التسعير والهامش', type: 'video', dur: '16:10', url: '' },
            { t: 'متابعة المخزون', type: 'text', dur: 'قراءة', body: 'ابدأ بجدول بسيط: الصنف، الكمية، سعر الشراء، سعر البيع. راجع الجدول كل يومين قبل ما تطلب بضاعة.' }
          ]
        },
        {
          id: 'c6', deptId: 'd6', title: 'مهارات العرض والتحدث أمام الجمهور', teacher: 'أ. سارة حسن',
          level: 'كل المستويات', price: 350, old: 0, hidden: false,
          desc: 'تخلص رهبة المنصة، تبني عرض واضح، وتتكلم بثقة في المقابلة أو الاجتماع.',
          learn: ['تتحكم في التوتر', 'تبني عرض في 5 خطوات', 'تجاوب على الأسئلة بثقة'],
          lessons: [
            { t: 'ليه بنخاف من الكلام؟', type: 'video', dur: '11:40', free: true, url: '' },
            { t: 'هيكل العرض', type: 'video', dur: '17:20', url: '' },
            { t: 'قالب عرض جاهز', type: 'file', dur: 'ملف', fileName: 'presentation-template.pptx' },
            { t: 'تدريب عملي', type: 'text', dur: 'تمرين', body: 'سجّل نفسك دقيقتين وأنت بتشرح فكرة، وبعدين اسمع التسجيل واكتب 3 حاجات تتحسن.' }
          ]
        },
        {
          id: 'c7', deptId: 'd7', title: 'أساسيات الأمن السيبراني (بشهادة)', teacher: 'م. عمر فتحي',
          level: 'متوسط', price: 1200, old: 1800, hidden: false,
          desc: 'مسار تأسيسي في الأمن السيبراني ينتهي باختبار وشهادة إتمام برقم تحقق.',
          learn: ['تفهم أساسيات الشبكات', 'تتعرف على أنواع الهجمات', 'تطبّق خطوات حماية عملية'],
          lessons: [
            { t: 'مقدمة في الأمن السيبراني', type: 'video', dur: '14:00', free: true, url: '' },
            { t: 'الشبكات والبروتوكولات', type: 'video', dur: '23:30', url: '' },
            { t: 'أنواع الهجمات الشائعة', type: 'video', dur: '19:10', url: '' },
            { t: 'دليل الحماية العملي (PDF)', type: 'file', dur: 'ملف', fileName: 'security-basics.pdf' },
            { t: 'الاختبار النهائي', type: 'text', dur: 'اختبار', body: '20 سؤال اختيار من متعدد — النجاح من 70%.' }
          ]
        }
      ],
      students: [
        { id: 'st-teacher', name: 'أ. محمد عبد الله', phone: '01000000000', email: 'teacher@noor.academy', pass: 'teacher123', role: 'instructor', date: '1 ديسمبر 2026' },
        { id: 'st-demo', name: 'طالب تجريبي', phone: '01100000000', email: 'student@example.com', pass: '123456', role: 'student', date: '10 ديسمبر 2026' }
      ],
      enrollments: [],
      payments: [],
      progress: {},
      certs: [],
      notifications: [],
      user: null,
      admin: false,
      lang: 'ar'
    };
  }

  var db = (function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var d = JSON.parse(raw); if (d && d.courses && d.settings) return d; }
    } catch (e) {}
    return seed();
  })();

  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }
  function reset() { db = seed(); save(); return db; }

  function money(n) { return Number(n || 0).toLocaleString('en-US') + ' ' + (db.settings.currency || 'ج.م'); }
  function today() { return new Date().toLocaleDateString(db.lang === 'en' ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function monthKey(d) { var x = d || new Date(); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0'); }
  function uid(p) { return (p || 'id') + '-' + Math.random().toString(36).slice(2, 8); }
  function certCode() { return 'ALM-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  function dept(id) { return db.departments.filter(function (d) { return d.id === id; })[0]; }
  function course(id) { return db.courses.filter(function (c) { return c.id === id; })[0]; }
  function student(id) { return db.students.filter(function (s) { return s.id === id; })[0]; }
  function certByCode(code) { return db.certs.filter(function (x) { return String(x.code).toUpperCase() === String(code).toUpperCase(); })[0]; }
  function certOf(sid, cid) { return db.certs.filter(function (x) { return x.studentId === sid && x.courseId === cid; })[0]; }
  function enrollOf(sid, cid) { return db.enrollments.filter(function (e) { return e.studentId === sid && e.courseId === cid; })[0]; }
  function enrolled(cid) { return !!(db.user && enrollOf(db.user.id, cid)); }
  function hoursOf(c) {
    var mins = c.lessons.reduce(function (a, l) { var p = String(l.dur || '').split(':'); return a + (p.length === 2 ? (+p[0] + (+p[1]) / 60) : 0); }, 0);
    return Math.max(1, Math.round(mins / 60));
  }
  function progressOf(sid, cid) {
    var c = course(cid); if (!c) return 0;
    var done = (db.progress[sid + ':' + cid] || []).length;
    return Math.min(100, Math.round(done / c.lessons.length * 100));
  }
  function coursesOf(deptId) { return db.courses.filter(function (c) { return !deptId || c.deptId === deptId; }); }
  function revenue() { return db.payments.filter(function (p) { return p.status === 'confirmed'; }).reduce(function (a, p) { return a + p.amount; }, 0); }

  var DICT = {
    ar: {
      home: 'الرئيسية', courses: 'الكورسات', mine: 'كورساتي', admin: 'لوحة التحكم', verify: 'التحقق',
      login: 'دخول / تسجيل', logout: 'خروج', browse: 'تصفح الكورسات', enroll: 'اشترك دلوقتي',
      continue: 'كمّل الكورس', start: 'ابدأ', details: 'التفاصيل', lessons: 'دروس', hours: 'ساعة',
      price: 'السعر', total: 'الإجمالي', method: 'طريقة الدفع', date: 'التاريخ', status: 'الحالة',
      student: 'الطالب', amount: 'المبلغ', course: 'الكورس', name: 'الاسم', phone: 'الموبايل',
      email: 'الإيميل', password: 'كلمة السر', submit: 'تأكيد', cancel: 'إلغاء', save: 'حفظ',
      departments: 'الأقسام', students: 'الطلاب', payments: 'المدفوعات', reports: 'التقارير',
      notifications: 'الإشعارات', settings: 'الإعدادات', overview: 'نظرة عامة', add: 'إضافة',
      certificate: 'الشهادة', my_courses: 'كورساتي', progress: 'نسبة الإتمام', done: 'تم',
      pending: 'قيد المراجعة', confirmed: 'مؤكد', rejected: 'مرفوض', active: 'مفعّل',
      demo_note: 'نسخة تجريبية — البيانات محفوظة على جهازك، والدفع محاكاة بدون أي مبالغ حقيقية.',
      currency: 'ج.م'
    },
    en: {
      home: 'Home', courses: 'Courses', mine: 'My Courses', admin: 'Dashboard', verify: 'Verify',
      login: 'Login / Sign up', logout: 'Log out', browse: 'Browse courses', enroll: 'Enroll now',
      continue: 'Continue', start: 'Start', details: 'Details', lessons: 'lessons', hours: 'hours',
      price: 'Price', total: 'Total', method: 'Payment method', date: 'Date', status: 'Status',
      student: 'Student', amount: 'Amount', course: 'Course', name: 'Name', phone: 'Phone',
      email: 'Email', password: 'Password', submit: 'Confirm', cancel: 'Cancel', save: 'Save',
      departments: 'Departments', students: 'Students', payments: 'Payments', reports: 'Reports',
      notifications: 'Notifications', settings: 'Settings', overview: 'Overview', add: 'Add',
      certificate: 'Certificate', my_courses: 'My courses', progress: 'Progress', done: 'Done',
      pending: 'Pending', confirmed: 'Confirmed', rejected: 'Rejected', active: 'Active',
      demo_note: 'Demo build — data stays on this device and payments are simulated, no real money moves.',
      currency: 'EGP'
    }
  };
  function t(k) { var d = DICT[db.lang] || DICT.ar; return d[k] || DICT.ar[k] || k; }
  function isEn() { return db.lang === 'en'; }

  var TPL = {
    welcome: { subj: 'أهلاً بيك في {academy}', body: 'أهلاً {name}،\nتم إنشاء حسابك في {academy} بنجاح.\nرقم الموبايل: {phone}\nتقدر تدخل دلوقتي تختار كورسك وتبدأ.\n{link}' },
    payment_received: { subj: 'طلب اشتراك في انتظار المراجعة — {course}', body: 'أهلاً {name}،\nوصلنا طلب اشتراكك في كورس «{course}» بمبلغ {amount}.\nطلبك في المراجعة وهيتفعل خلال 24 ساعة بعد تأكيد التحويل.\n{link}' },
    payment_confirmed: { subj: 'تم تأكيد اشتراكك — {course}', body: 'أهلاً {name}،\nتم تأكيد دفعتك وتفعيل اشتراكك في «{course}».\nابدأ من هنا: {link}' },
    payment_rejected: { subj: 'محتاجين توضيح بخصوص التحويل — {course}', body: '{name}،\nمش قادرين نأكد تحويلك لكورس «{course}». كلمنا على واتساب أو ارفع صورة أوضح.\n{link}' },
    lesson_done: { subj: 'إتمام درس — {course}', body: '{name}، خلصت درس «{lesson}» في كورس «{course}».\nنسبة إتمامك: {progress}%\n{link}' },
    course_done: { subj: 'مبروك! شهادتك جاهزة — {course}', body: '{name}، خلصت كورس «{course}» بالكامل.\nشهادتك رقم: {code}\nتقدر تطبعها من صفحة كورساتي.\n{link}' },
    new_course: { subj: 'كورس جديد في قسم {dept}', body: 'أهلاً {name}،\nنزل كورس جديد في قسم «{dept}»: {course}\nشوف تفاصيله: {link}' },
    admin_new_enrollment: { subj: 'اشتراك جديد في انتظار التأكيد — {course}', body: 'الطالب: {name}\nالموبايل: {phone}\nالكورس: {course}\nالمبلغ: {amount}\nادخل لوحة التحكم لتأكيد الدفع.' },
    admin_new_student: { subj: 'طالب جديد سجّل في {academy}', body: 'الاسم: {name}\nالموبايل: {phone}\nالإيميل: {email}' },
    admin_course_done: { subj: 'طالب خلّص كورس — {course}', body: 'الطالب: {name}\nالكورس: {course}\nالشهادة: {code}' }
  };
  function notify(type, data, to) {
    var tpl = TPL[type]; if (!tpl) return;
    var fill = function (s) { return s.replace(/\{(\w+)\}/g, function (_, k) { return data[k] != null ? data[k] : ''; }); };
    db.notifications.unshift({
      id: uid('nt'), type: type, to: to || '', subject: fill(tpl.subj), body: fill(tpl.body),
      date: today(), status: 'queued'
    });
    save();
  }
  function notifyText(n) { return 'mailto:' + encodeURIComponent(n.to || '') + '?subject=' + encodeURIComponent(n.subject) + '&body=' + encodeURIComponent(n.body); }
  function siteLink(hash) {
    var base = location.origin + location.pathname;
    return base + (hash ? '#' + hash : '');
  }

  return {
    get db() { return db; }, set db(v) { db = v; },
    save: save, reset: reset, seed: seed,
    money: money, today: today, monthKey: monthKey, uid: uid, certCode: certCode, esc: esc,
    dept: dept, course: course, student: student, certByCode: certByCode, certOf: certOf,
    enrollOf: enrollOf, enrolled: enrolled, hoursOf: hoursOf, progressOf: progressOf,
    coursesOf: coursesOf, revenue: revenue,
    t: t, isEn: isEn, notify: notify, notifyText: notifyText, siteLink: siteLink
  };
})();
