/* Intro to Computer Science (ICS) — Arabic study glossary (course-wide).
   Read by assets/glossary-ui.js when the student switches on "عربي". */
window.GLOSSARY = { terms: [
  /* ---- Lecture 1 · Computer Fundamentals ---- */
  { en:['hardware'], ar:'المكونات المادية (الهاردوير)' },
  { en:['software'], ar:'البرمجيات (السوفتوير)' },
  { en:['data'], ar:'بيانات (حقائق خام غير منظمة)' },
  { en:['information'], ar:'معلومات (بيانات تمت معالجتها)' },
  { en:['CPU','processor'], ar:'وحدة المعالجة المركزية (المعالج)' },
  { en:['memory','RAM'], ar:'الذاكرة العشوائية (الرام)' },
  /* ---- Lecture 2 · Data Representation (Part 1) ---- */
  { en:['bit','bits'], ar:'بت (أصغر وحدة بيانات: 0 أو 1)' },
  { en:['byte','bytes'], ar:'بايت (8 بت = حرف واحد)', sym:'1\\text{ B} = 8\\text{ bits}' },
  { en:['binary','binary number','binary numbers'], ar:'النظام الثنائي (الأساس 2)', sym:'(\\dots)_2' },
  { en:['decimal','decimal number'], ar:'النظام العشري (الأساس 10)', sym:'(\\dots)_{10}' },
  { en:['hexadecimal','hex'], ar:'النظام الست عشري (الأساس 16)', sym:'(\\dots)_{16}' },
  { en:['weight','weights'], ar:'وزن الخانة (قوة الأساس)' },
  { en:['least significant bit','LSB'], ar:'البت الأقل أهمية (أقصى اليمين)', sym:'2^0' },
  { en:['most significant bit','MSB'], ar:'البت الأكثر أهمية (أقصى اليسار)' },
  { en:['remainder','remainders'], ar:'باقي القسمة' },
  { en:['ASCII'], ar:'جدول ترميز الحروف القياسي (7 بت / 8 بت)' },
  { en:['pixel','pixels'], ar:'بكسل (أصغر نقطة في الصورة الرقمية)' },
  { en:['color depth','RGB'], ar:'عمق الألوان (أحمر وأخضر وأزرق · 24 بت)' },
  /* ---- Lecture 3 · Data Representation (Part 2) ---- */
  { en:['carry','carries'], ar:'الباقي المرحّل للخانة التالية' },
  { en:['signed','signed number','signed numbers'], ar:'أرقام بإشارة (موجبة وسالبة)' },
  { en:['unsigned'], ar:'أرقام بدون إشارة (موجبة فقط)' },
  { en:['sign bit'], ar:'بت الإشارة (0 موجب · 1 سالب)' },
  { en:['magnitude'], ar:'القيمة المطلقة (المقدار)' },
  { en:['sign-magnitude'], ar:'تمثيل الإشارة والمقدار' },
  { en:["1's complement"], ar:'المتمم الأول (قلب كل البتات)' },
  { en:["2's complement"], ar:'المتمم الثاني (التمثيل القياسي للأعداد السالبة)' },
  /* ---- Lecture 4 · Problem Solving (Part 1) ---- */
  { en:['algorithm','algorithms'], ar:'خوارزمية (خطوات مرتبة لحل مشكلة)' },
  { en:['flowchart','flowcharts'], ar:'خريطة تدفق (تمثيل رسومي للخوارزمية)' },
  { en:['pseudocode','pseudo-code'], ar:'شيفرة زائفة (كتابة خطوات الحل بلغة إنجليزية مبسطة)' },
  { en:['control structure','control structures'], ar:'بنية التحكم (ترتيب تنفيذ الخطوات)' },
  { en:['sequence'], ar:'تسلسل (تنفيذ الخطوات واحدة تلو الأخرى)' },
  { en:['selection','decision'], ar:'اختيار / قرار (تنفيذ حسب شرط)' },
  { en:['repetition'], ar:'تكرار (حلقات تكرارية)' },
  { en:['condition','conditional'], ar:'شرط (نتيجته صواب أو خطأ)' },
  { en:['nested if'], ar:'شرط متداخل (IF داخل IF أخرى)' },
  { en:['trace'], ar:'تتبع خطوات الخوارزمية على بيانات تجريبية' },
  /* ---- Lecture 5 · Problem Solving (Part 2 · Loops) ---- */
  { en:['iteration','iterations'], ar:'تكرار واحد (دورة واحدة لتنفيذ جسم الحلقة)' },
  { en:['loop body'], ar:'جسم الحلقة (الأوامر التي تتكرر داخل الحلقة)' },
  { en:['counter','counter-controlled'], ar:'عداد / حلقة محددة بعدد تكرارات معروف' },
  { en:['sentinel','sentinel value'], ar:'قيمة التوقف (قيمة خاصة لإنهاء الحلقة)' },
  { en:['increment'], ar:'زيادة قيمة العداد (عادة +1)' },
  { en:['decrement'], ar:'إنقاص قيمة العداد (عادة −1)' },
  { en:['infinite loop'], ar:'حلقة لا نهائية (شرطها يظل صحيحاً للأبد)' },
  { en:['accumulator'], ar:'متغير تجميعي (مثل sum يبدأ بـ 0 أو product يبدأ بـ 1)' }
]};
