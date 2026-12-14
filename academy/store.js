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
        { id: 'd1', name: 'تعليم عام', nameEn: 'General Education', icon: 'ت', color: '#1D4E89', parentId: null, order: 1, hidden: false, desc: 'ابتدائي · إعدادي · ثانوي' },
        { id: 'd1-1', name: 'ابتدائي', nameEn: 'ابتدائي', icon: 'ا', color: '#1D4E89', parentId: 'd1', order: 1, hidden: false, desc: '' },
        { id: 'd1-2', name: 'إعدادي', nameEn: 'إعدادي', icon: 'ع', color: '#1D4E89', parentId: 'd1', order: 2, hidden: false, desc: '' },
        { id: 'd1-3', name: 'ثانوي', nameEn: 'ثانوي', icon: 'ث', color: '#1D4E89', parentId: 'd1', order: 3, hidden: false, desc: '' },
        { id: 'd2', name: 'قرآن وعلوم شرعية', nameEn: 'Quran & Islamic Studies', icon: 'ق', color: '#0E7C66', parentId: null, order: 2, hidden: false, desc: 'تحفيظ · تجويد · تفسير' },
        { id: 'd2-1', name: 'تحفيظ', nameEn: 'تحفيظ', icon: 'ح', color: '#0E7C66', parentId: 'd2', order: 1, hidden: false, desc: '' },
        { id: 'd2-2', name: 'تجويد', nameEn: 'تجويد', icon: 'ج', color: '#0E7C66', parentId: 'd2', order: 2, hidden: false, desc: '' },
        { id: 'd2-3', name: 'تفسير', nameEn: 'تفسير', icon: 'ف', color: '#0E7C66', parentId: 'd2', order: 3, hidden: false, desc: '' },
        { id: 'd2-4', name: 'علوم شرعية', nameEn: 'علوم شرعية', icon: 'ش', color: '#0E7C66', parentId: 'd2', order: 4, hidden: false, desc: '' },
        { id: 'd3', name: 'لغات', nameEn: 'Languages', icon: 'ل', color: '#7A4FA3', parentId: null, order: 3, hidden: false, desc: 'إنجليزي · فرنساوي · ألماني' },
        { id: 'd3-1', name: 'إنجليزي', nameEn: 'إنجليزي', icon: 'E', color: '#7A4FA3', parentId: 'd3', order: 1, hidden: false, desc: '' },
        { id: 'd3-2', name: 'فرنساوي', nameEn: 'فرنساوي', icon: 'F', color: '#7A4FA3', parentId: 'd3', order: 2, hidden: false, desc: '' },
        { id: 'd3-3', name: 'ألماني', nameEn: 'ألماني', icon: 'D', color: '#7A4FA3', parentId: 'd3', order: 3, hidden: false, desc: '' },
        { id: 'd3-4', name: 'إسباني', nameEn: 'إسباني', icon: 'S', color: '#7A4FA3', parentId: 'd3', order: 4, hidden: false, desc: '' },
        { id: 'd3-5', name: 'إيطالي', nameEn: 'إيطالي', icon: 'I', color: '#7A4FA3', parentId: 'd3', order: 5, hidden: false, desc: '' },
        { id: 'd3-6', name: 'تركي', nameEn: 'تركي', icon: 'T', color: '#7A4FA3', parentId: 'd3', order: 6, hidden: false, desc: '' },
        { id: 'd3-7', name: 'عربي لغير الناطقين', nameEn: 'عربي لغير الناطقين', icon: 'ع', color: '#7A4FA3', parentId: 'd3', order: 7, hidden: false, desc: '' },
        { id: 'd4', name: 'برمجة وتصميم', nameEn: 'Programming & Design', icon: 'ب', color: '#B4552B', parentId: null, order: 4, hidden: false, desc: 'تطوير · موبايل · تصميم' },
        { id: 'd4-1', name: 'تطوير ويب', nameEn: 'تطوير ويب', icon: 'W', color: '#B4552B', parentId: 'd4', order: 1, hidden: false, desc: '' },
        { id: 'd4-2', name: 'موبايل', nameEn: 'موبايل', icon: 'M', color: '#B4552B', parentId: 'd4', order: 2, hidden: false, desc: '' },
        { id: 'd4-3', name: 'UI/UX', nameEn: 'UI/UX', icon: 'U', color: '#B4552B', parentId: 'd4', order: 3, hidden: false, desc: '' },
        { id: 'd4-4', name: 'جرافيك', nameEn: 'جرافيك', icon: 'G', color: '#B4552B', parentId: 'd4', order: 4, hidden: false, desc: '' },
        { id: 'd4-5', name: 'علم بيانات', nameEn: 'علم بيانات', icon: 'D', color: '#B4552B', parentId: 'd4', order: 5, hidden: false, desc: '' },
        { id: 'd5', name: 'محاسبة وإدارة أعمال', nameEn: 'Accounting & Business', icon: 'م', color: '#146B8C', parentId: null, order: 5, hidden: false, desc: 'محاسبة · إدارة · تسويق' },
        { id: 'd5-1', name: 'محاسبة', nameEn: 'محاسبة', icon: 'ح', color: '#146B8C', parentId: 'd5', order: 1, hidden: false, desc: '' },
        { id: 'd5-2', name: 'ضرائب', nameEn: 'ضرائب', icon: 'ض', color: '#146B8C', parentId: 'd5', order: 2, hidden: false, desc: '' },
        { id: 'd5-3', name: 'إدارة', nameEn: 'إدارة', icon: 'إ', color: '#146B8C', parentId: 'd5', order: 3, hidden: false, desc: '' },
        { id: 'd5-4', name: 'تسويق', nameEn: 'تسويق', icon: 'س', color: '#146B8C', parentId: 'd5', order: 4, hidden: false, desc: '' },
        { id: 'd5-5', name: 'تجارة إلكترونية', nameEn: 'تجارة إلكترونية', icon: 'ت', color: '#146B8C', parentId: 'd5', order: 5, hidden: false, desc: '' },
        { id: 'd6', name: 'مهارات وتطوير ذات', nameEn: 'Skills & Self Development', icon: 'ه', color: '#A8791C', parentId: null, order: 6, hidden: false, desc: 'خطابة · قيادة · تفاوض' },
        { id: 'd6-1', name: 'خطابة', nameEn: 'خطابة', icon: 'خ', color: '#A8791C', parentId: 'd6', order: 1, hidden: false, desc: '' },
        { id: 'd6-2', name: 'إدارة وقت', nameEn: 'إدارة وقت', icon: 'و', color: '#A8791C', parentId: 'd6', order: 2, hidden: false, desc: '' },
        { id: 'd6-3', name: 'قيادة', nameEn: 'قيادة', icon: 'ق', color: '#A8791C', parentId: 'd6', order: 3, hidden: false, desc: '' },
        { id: 'd6-4', name: 'تفاوض', nameEn: 'تفاوض', icon: 'ف', color: '#A8791C', parentId: 'd6', order: 4, hidden: false, desc: '' },
        { id: 'd7', name: 'دورات مؤهلة لشهادة', nameEn: 'Certificate Programs', icon: 'ش', color: '#6B3FA0', parentId: null, order: 7, hidden: false, desc: 'PMP · ICDL · CMA' },
        { id: 'd7-1', name: 'PMP', nameEn: 'PMP', icon: 'P', color: '#6B3FA0', parentId: 'd7', order: 1, hidden: false, desc: '' },
        { id: 'd7-2', name: 'ICDL', nameEn: 'ICDL', icon: 'I', color: '#6B3FA0', parentId: 'd7', order: 2, hidden: false, desc: '' },
        { id: 'd7-3', name: 'CMA', nameEn: 'CMA', icon: 'C', color: '#6B3FA0', parentId: 'd7', order: 3, hidden: false, desc: '' },
        { id: 'd7-4', name: 'IELTS / TOEFL', nameEn: 'IELTS / TOEFL', icon: 'T', color: '#6B3FA0', parentId: 'd7', order: 4, hidden: false, desc: '' },
        { id: 'd8', name: 'صحة ولياقة', nameEn: 'Health & Fitness', icon: 'ص', color: '#B03A48', parentId: null, order: 8, hidden: false, desc: 'تغذية · لياقة · إسعافات' },
        { id: 'd8-1', name: 'تغذية', nameEn: 'تغذية', icon: 'غ', color: '#B03A48', parentId: 'd8', order: 1, hidden: false, desc: '' },
        { id: 'd8-2', name: 'لياقة', nameEn: 'لياقة', icon: 'ي', color: '#B03A48', parentId: 'd8', order: 2, hidden: false, desc: '' },
        { id: 'd8-3', name: 'إسعافات أولية', nameEn: 'إسعافات أولية', icon: 'إ', color: '#B03A48', parentId: 'd8', order: 3, hidden: false, desc: '' },
        { id: 'd9', name: 'حرف ومهن', nameEn: 'Trades & Crafts', icon: 'ح', color: '#7A5C2E', parentId: null, order: 9, hidden: false, desc: 'كهرباء · خياطة · صيانة' },
        { id: 'd9-1', name: 'كهرباء', nameEn: 'كهرباء', icon: 'ك', color: '#7A5C2E', parentId: 'd9', order: 1, hidden: false, desc: '' },
        { id: 'd9-2', name: 'نجارة', nameEn: 'نجارة', icon: 'ن', color: '#7A5C2E', parentId: 'd9', order: 2, hidden: false, desc: '' },
        { id: 'd9-3', name: 'خياطة', nameEn: 'خياطة', icon: 'خ', color: '#7A5C2E', parentId: 'd9', order: 3, hidden: false, desc: '' },
        { id: 'd9-4', name: 'صيانة موبايل', nameEn: 'صيانة موبايل', icon: 'ص', color: '#7A5C2E', parentId: 'd9', order: 4, hidden: false, desc: '' },
        { id: 'd10', name: 'رياضيات وعلوم', nameEn: 'Math & Science', icon: 'ر', color: '#2C6E49', parentId: null, order: 10, hidden: false, desc: 'رياضيات · فيزياء · كيمياء' },
        { id: 'd10-1', name: 'رياضيات', nameEn: 'رياضيات', icon: 'ر', color: '#2C6E49', parentId: 'd10', order: 1, hidden: false, desc: '' },
        { id: 'd10-2', name: 'فيزياء', nameEn: 'فيزياء', icon: 'ف', color: '#2C6E49', parentId: 'd10', order: 2, hidden: false, desc: '' },
        { id: 'd10-3', name: 'كيمياء', nameEn: 'كيمياء', icon: 'ك', color: '#2C6E49', parentId: 'd10', order: 3, hidden: false, desc: '' },
        { id: 'd10-4', name: 'أحياء', nameEn: 'أحياء', icon: 'أ', color: '#2C6E49', parentId: 'd10', order: 4, hidden: false, desc: '' },
        { id: 'd11', name: 'قدرات وتأهيل جامعي', nameEn: 'Aptitude & University Prep', icon: 'ق', color: '#3A4A7A', parentId: null, order: 11, hidden: false, desc: 'قدرات · تحصيلي · تأهيل' },
        { id: 'd11-1', name: 'قدرات', nameEn: 'قدرات', icon: 'ق', color: '#3A4A7A', parentId: 'd11', order: 1, hidden: false, desc: '' },
        { id: 'd11-2', name: 'تحصيلي', nameEn: 'تحصيلي', icon: 'ت', color: '#3A4A7A', parentId: 'd11', order: 2, hidden: false, desc: '' },
        { id: 'd11-3', name: 'تأهيل جامعي', nameEn: 'تأهيل جامعي', icon: 'ج', color: '#3A4A7A', parentId: 'd11', order: 3, hidden: false, desc: '' }
      ],
      courses: [
        {
          id: 'c1', deptId: 'd4-1', title: 'أساسيات البرمجة من الصفر', teacher: 'م. أحمد سيد',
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
          id: 'c2', deptId: 'd2-1', title: 'تحفيظ جزء عمّ بالتجويد', teacher: 'الشيخ محمود عبد الرحمن',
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
          id: 'c3', deptId: 'd3-1', title: 'اللغة الإنجليزية — مستوى A1', teacher: 'أ. منى فؤاد',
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
          id: 'c4', deptId: 'd1-3', title: 'رياضيات — الصف الثالث الثانوي', teacher: 'أ. هشام عبد الحميد',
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
          id: 'c5', deptId: 'd5-1', title: 'محاسبة للمبتدئين + إدارة مشروع صغير', teacher: 'أ. كريم منصور',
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
          id: 'c6', deptId: 'd6-1', title: 'مهارات العرض والتحدث أمام الجمهور', teacher: 'أ. سارة حسن',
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
          id: 'c7', deptId: 'd7-2', title: 'أساسيات الأمن السيبراني (بشهادة)', teacher: 'م. عمر فتحي',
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
  function byOrder(a, b) { return (a.order || 0) - (b.order || 0); }
  function mainDepts() { return db.departments.filter(function (d) { return !d.parentId && !d.hidden; }).sort(byOrder); }
  function childrenOf(id) { return db.departments.filter(function (d) { return d.parentId === id; }).sort(byOrder); }
  function deptPath(id) {
    var d = dept(id); if (!d) return [];
    return d.parentId ? [dept(d.parentId), d] : [d];
  }
  function coursesOf(deptId) {
    if (!deptId) return db.courses.filter(function (c) { return !c.hidden; });
    var ids = [deptId].concat(childrenOf(deptId).map(function (c) { return c.id; }));
    return db.courses.filter(function (c) { return !c.hidden && ids.indexOf(c.deptId) > -1; });
  }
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
    coursesOf: coursesOf, revenue: revenue, mainDepts: mainDepts, childrenOf: childrenOf, deptPath: deptPath, byOrder: byOrder,
    t: t, isEn: isEn, notify: notify, notifyText: notifyText, siteLink: siteLink
  };
})();
