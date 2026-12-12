/* Calculus 1 — every real file from the course Google Drive, organised by lecture.
   Course folder: "Calculus I_Students2026-2027" (1mBcT_XoLk2z7BNAPh-SHzhN92PA_ELep).
   Only real Drive files. Anything missing is simply left out (never invent a link).
   The Records videos are dated 2023 (an earlier year), so they are labelled "Recording (earlier year)".
   Sections 3–9 are handwritten PDFs (no separate question sheet), so they sit under `answers`. */
window.COURSE = {
  code: "CAL1", title: "Calculus 1", year: 1,
  lectures: [
    { n: 1, title: "Inequalities, Functions, Domain & Range", ch: "Ch. 1", page: "calc1/lecture-01/",
      files: { video: ["1nOjJ3aBb_Lps4mJXeeDffb4g3yoOS8Hq", "Recording (earlier year)"], slides: ["1N01cRTn6N4h4EISEujjjTQCDyDA1EZAi", "Slides"],
               tutorial: ["1raPENVeSi_MMwDMNYOEOeY6643empAXq", "Section 1"], answers: ["1Ki1OmAfVZIvPqoJHoAH69dTRucfn9F6C", "Section 1 · handwritten solutions"] },
      topics: [ ["t-sets", "Calculus, number sets & symbols"], ["t-ineq", "Inequality rules: linear & absolute value"], ["t-quad", "Quadratic inequalities: test the intervals"],
                ["t-func", "Functions & the vertical line test"], ["t-domain", "Finding domain & range"], ["t-section", "Section 1 · step by step"] ] },
    { n: 2, title: "Representing Functions", ch: "Ch. 1", page: "calc1/lecture-02/",
      files: { video: ["1yvr7sAtXu4ozla4EFRf2dJL3V-_8xPkw", "Recording (earlier year)"], video2: ["14N-fjB7pOAuZ1lpJ08XDBYFhOcOHm0_f", "Section 2 recording"], slides: ["1mwaYjIF7FhSgDPDbzrSD1yENUGYOqt6P", "Slides"],
               tutorial: ["1Z9NJSCu_fxpHLQZRTUWSJRe6O1JEpBEi", "Section 2"], answers: ["161ZMxAEdiMBul09sRtcOW0OB3c1agJMS", "Section 2 · handwritten solutions"] },
      topics: [ ["t-types", "Representing & classifying functions"], ["t-exp", "Exponential & logarithmic functions"],
                ["t-comp", "Composite functions & their domain"], ["t-trans", "Graph transformations"], ["t-section", "Section 2 · step by step"] ] },
    { n: 3, title: "Trigonometric & Inverse Trig Functions", ch: "Ch. 1", page: "calc1/lecture-03/",
      files: { video: ["13YfD0DyDQqL9AtbMiWEQNFql6Yky_Kkm", "Recording · Part 1 (trig)"], video2: ["1f1tXnU2yQBssUfq0Wp5tu_H-CFVb2KnW", "Recording · Part 2 (inverse trig)"],
               slides: ["1wVXQdf0KWSvrCT50UqfGoh0j3XZMQ14V", "Slides"], answers: ["1LyyRc2m_VNQnDuS-WfmIO89hbCmoaND0", "Section 3 · handwritten solutions"] },
      topics: [ ["t-unit", "Radian measure & the unit circle"], ["t-id", "Trig identities, domains, ranges & periods"],
                ["t-inv", "One-to-one & inverse trig functions"], ["t-tri", "Right-triangle simplifications"], ["t-section", "Section 3 · step by step"] ] },
    { n: 4, title: "Limits: Definitions, Laws & Techniques", ch: "Ch. 2", page: "calc1/lecture-04/",
      files: { video: ["1Nv_AbOOAGwrwyqfcDy1IIKctaNQzEsqZ", "Recording · Part 1 (earlier year)"], video2: ["1kyMgq8MFm-p01wMvK8s4rRMYPkSQqI-n", "Recording · Part 2 (earlier year)"],
               slides: ["12DhNBiKD0jy3Cq0z3FmjPdOvVXYJAxSB", "Slides"], answers: ["1C6KDilqktd6ku_4NFipEuSKn5fy4JrMm", "Section 4 · handwritten solutions"] },
      topics: [ ["t-def", "Limits & one-sided limits"], ["t-laws", "Limit laws, factoring & conjugates"],
                ["t-squeeze", "The Squeeze Theorem"], ["t-inf", "Infinite limits & vertical asymptotes"], ["t-section", "Section 4 · step by step"] ] },
    { n: 5, title: "Limits at Infinity & Continuity", ch: "Ch. 2", page: "calc1/lecture-05/",
      files: { video: ["1wY3hctA6k8EvBM19GUXlmoAbgo1KrnbY", "Recording (earlier year)"], slides: ["1mpbCh69pQqHfHVEymOTzfZ3573CJqWmh", "Slides"],
               answers: ["1JJeGR2Vhkt1fqSlV8vSc0GNmUUKrXWDa", "Section 5 · handwritten solutions"] },
      topics: [ ["t-inf", "Limits at infinity & horizontal asymptotes"], ["t-cont", "Continuity at a point & discontinuities"],
                ["t-int", "Continuity on intervals & roots"], ["t-ivt", "Intermediate Value Theorem (IVT)"], ["t-section", "Section 5 · step by step"] ] },
    { n: 6, title: "The Derivative & Rules of Differentiation", ch: "Ch. 3", page: "calc1/lecture-06/",
      files: { video: ["1y57F79fLaSpqiLCk8TgmIQwDfwk6Zdxm", "Recording (earlier year)"], slides: ["1OCCC-8KcacrGMr62B67DzazINAq6-upq", "Slides"],
               answers: ["1zKEst56QGJbohsN8rS1XcXlQzhHpYHIY", "Section 6 · handwritten solutions"] },
      topics: [ ["t-def", "Definition of the derivative & tangent line"], ["t-rules", "Power, constant, sum & higher-order rules"],
                ["t-pq", "Product & quotient rules"], ["t-trig", "Trig limits & trig derivatives"], ["t-section", "Section 6 · step by step"] ] },
    { n: 7, title: "Chain Rule, Implicit & Logarithmic Derivatives", ch: "Ch. 3", page: "calc1/lecture-07/",
      files: { video: ["14LB5fh3nv7kqPRFciDFi0eh99JuqA5RC", "Recording (earlier year)"], slides: ["1RK2dvRLKZMmDITIocBBAnsiuU3jGqbiI", "Slides"],
               answers: ["1sd_pgBBbOaYruBJfug9n6_hwxB2tFnDP", "Section 7 · handwritten solutions"] },
      topics: [ ["t-chain", "The Chain Rule"], ["t-imp", "Implicit differentiation"],
                ["t-exp", "Exponential & logarithmic derivatives"], ["t-logdiff", "Tower functions & logarithmic differentiation"], ["t-section", "Section 7 · step by step"] ] },
    { n: 8, title: "Maxima, Minima & What Derivatives Tell Us", ch: "Ch. 4",
      files: { video: ["191mfMhhjA-c5D91OvtNMbMZYxCwGVQzS", "Recording (earlier year)"], slides: ["1dpPvnCbERRKvnTolgRqb4oLCdRs6KJBZ", "Slides"],
               answers: ["1wHC-rMogjLRDyOHpbho--eMbZUSJRlO-", "Section 8 · handwritten solutions"] } },
    { n: 9, title: "Symmetry & Graphing Functions", ch: "Ch. 4",
      files: { video: ["1w0OuUOYq6raUROK2EnIBMl7P169RbDCP", "Recording (earlier year)"], slides: ["1MzOPvJME1auExh6aYI1iVr9KxSrSMkKK", "Slides"],
               answers: ["1C6JfDC5__wkyCJ0MwgKxx1OcsP-UuE44", "Section 9 · handwritten solutions"] } }
  ],
  pastExams: [ ["1T6Kcpl1N7uatP32ERxcvzgpexB2W49E_", "Midterm 2027 (no answers)"] ],
  extrasTitle: "Assignment",
  extras: [ ["1QNbQZOr4JB4VWFoCoXFOf7nAKRLLpej3", "Assignment 27"] ]
};
