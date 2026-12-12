/* Probability & Statistics (BSC123) — Arabic study glossary (course-wide).
   Read by assets/glossary-ui.js when the student switches on "عربي". */
window.GLOSSARY = { terms: [
  { en:['sample space'], ar:'فضاء العينة', sym:'S' },
  { en:['sample points','sample point','outcome','outcomes'], ar:'نقاط العينة / النواتج' },
  { en:['event','events'], ar:'حدث', sym:'A, B' },
  { en:['complement'], ar:'المكمّل', sym:"A'" },
  { en:['intersection'], ar:'التقاطع', sym:'A \\cap B' },
  { en:['union'], ar:'الاتحاد', sym:'A \\cup B' },
  { en:['mutually exclusive','disjoint'], ar:'متنافيان', sym:'A \\cap B = \\varnothing' },
  { en:['multiplication rule'], ar:'قاعدة الضرب', sym:'n_1 \\times n_2 \\times \\cdots \\times n_k' },
  { en:['permutation','permutations'], ar:'التباديل', sym:'{}_nP_r = \\frac{n!}{(n-r)!}', note:'Order matters.' },
  { en:['without repetition','distinct'], ar:'بدون تكرار', also:'مختلفة' },
  { en:['with repetition'], ar:'مع التكرار', sym:'n^r' },
  { en:['circular permutation','circular permutations','round table','in a circle'], ar:'التباديل الدائرية', sym:'(n-1)!' },
  { en:['combination','combinations'], ar:'التوافيق', sym:'\\binom{n}{r} = \\frac{n!}{r!(n-r)!}', note:'Order does NOT matter.' },
  { en:['multinomial coefficient','grouping method','partitioning'], ar:'معامل متعدد الحدود / التقسيم لمجموعات', sym:'\\frac{n!}{n_1! n_2! \\cdots n_k!}' },
  { en:['no restrictions'], ar:'بدون قيود' },
  { en:['serve together','sit together','following each other'], ar:'معًا / متجاورين', note:'Treat the group as one block, then arrange inside it.' },
  { en:['refuse to follow each other','not serve together'], ar:'لا يتجاوران / لا يعملان معًا', note:'Total minus "together".' },
  { en:['alternate'], ar:'بالتناوب' },
  { en:['even'], ar:'زوجي' },
  { en:['odd'], ar:'فردي' },
  { en:['lottery tickets','lottery'], ar:'تذاكر يانصيب' },
  { en:['true-false'], ar:'صح أو خطأ' },
  { en:['multiple-choice'], ar:'اختيار من متعدد' },
  { en:['sightseeing tours'], ar:'جولات سياحية' }
] };
