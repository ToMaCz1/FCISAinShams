/* FCIS Study Hub — what exists on the site. Edit this file to add subjects or finished lessons.
   Subject format: "CODE|Name|Departments" (departments only for years 3–4; empty = all).
   Lessons: CATALOG.lessons["YEAR:CODE"] = [{n, title, href}] — href is relative to the site root. */
window.CATALOG = {
  departments: ["CS", "IS", "CSys", "SC"],
  years: [
    { n: 1, terms: [
      ["PHY1|Physics 1", "ICS|Intro to Computer Science", "CAL1|Calculus 1", "ENG1|English 1", "P&S|Probability & Statistics", "PSYC|Psychology"],
      ["PHY2|Physics 2", "SP|Structured Programming", "CAL2|Calculus 2", "BUS|Business Administration", "ETH|Professional Ethics", "ELEC|Electronics", "ENG2|English 2", "HR|Human Rights"]
    ]},
    { n: 2, terms: [
      ["OOP|Object-Oriented Programming", "STAT|Statistical Analysis", "DISC|Discrete Math", "LD|Logic Design", "RW|Report Writing", "DB|Database Management Systems"],
      ["AI|Artificial Intelligence", "DS|Data Structures", "ARCH|Computer Architecture & Organization", "OR|Operations Research", "LA|Linear Algebra"]
    ]},
    { n: 3, terms: [
      ["NET|Computer Networks|", "OS|Operating Systems|", "SAAD|System Analysis & Design|", "ASM|Assembly Language|", "DM|Data Mining|CS,IS", "COMP|Compiler Theory|CS",
       "NUM|Numerical Computing|SC", "DSP|Digital Signal Processing|SC,CSys", "SINF|Statistical Inference|IS", "MP|Microprocessors & Interfacing|CSys"],
      ["SWE|Software Engineering|", "ALGO|Algorithms Analysis & Design|", "CG|Computer Graphics|CS,SC", "NLP|Natural Language Processing|CS", "ML|Machine Learning & Pattern Recognition|CS,SC",
       "PL|Concepts of Programming Languages|CS,SC", "HPC|High Performance Computing|SC,CSys", "CM|Crisis Management|IS", "DA|Data Analytics|IS", "DMM|Digital Multimedia|IS",
       "DSEC|Data Security|IS", "EMB|Embedded Systems|CSys", "DCOM|Data Communication|CSys", "CNS|Computer & Network Security|CSys"]
    ]},
    { n: 4, terms: [
      ["IOT|Internet of Things|CS,CSys", "DSP|Digital Signal Processing|CS", "NN|Neural Networks & Deep Learning|CS,SC", "LP|Logic Programming|CS", "IP|Image Processing|CS",
       "QC|Quantum Computing|SC", "CGEO|Computational Geometry|SC", "SIM|Modeling & Simulation|SC", "CV|Computer Vision|SC", "DP|Software Design Patterns|IS",
       "SEC|Cyber Security|IS", "MOB|Mobile Computing|IS,CSys", "DSCI|Data Science|IS", "HCI|Human-Computer Interaction|IS", "PERV|Pervasive Computing|CSys",
       "RTS|Real-Time Systems|CSys", "PDA|Parallel & Distributed Architectures|CSys"],
      ["SQA|Software Quality Assurance|CS,IS", "TOC|Theory of Computing|CS", "DC|Distributed Computing|CS", "ANIM|Computer Animation|CS", "IOT|Internet of Things|SC",
       "NLP|Natural Language Processing|SC", "HCI|Human-Computer Interaction|SC,CSys", "GIS|Geographic Information Systems|IS", "SMA|Social Media Analytics|IS",
       "ERP|Enterprise Resource Planning|IS", "CLD|Cloud Computing|IS,CSys", "CV|Computer Vision|CSys", "ROB|Computational Robotics|CSys"]
    ]}
  ],
  lessons: {
    "1:PHY1": [ { n: 1, title: "Motion in One Dimension", href: "physics/lecture-01/" }, { n: 2, title: "Vectors", href: "physics/lecture-02/" }, { n: 3, title: "Motion in Two Dimensions", href: "physics/lecture-03/" }, { n: 4, title: "The Laws of Motion", href: "physics/lecture-04/" }, { n: 5, title: "Circular Motion + Revision", href: "physics/lecture-05/" }, { n: 6, title: "Newton's Laws in Circular Motion", href: "physics/lecture-06/" }, { n: 7, title: "Work and Energy", href: "physics/lecture-07/" }, { n: 8, title: "Conservation of Energy", href: "physics/lecture-08/" }, { n: 9, title: "Conservation of Energy (2) & Power", href: "physics/lecture-09/" } ],
    "1:CAL1": [ { n: 1, title: "Inequalities, Functions, Domain & Range", href: "calc1/lecture-01/" }, { n: 2, title: "Representing Functions", href: "calc1/lecture-02/" }, { n: 3, title: "Trigonometric & Inverse Trig Functions", href: "calc1/lecture-03/" }, { n: 4, title: "Limits: Definitions, Laws & Techniques", href: "calc1/lecture-04/" }, { n: 5, title: "Limits at Infinity & Continuity", href: "calc1/lecture-05/" }, { n: 6, title: "The Derivative & Rules of Differentiation", href: "calc1/lecture-06/" }, { n: 7, title: "Chain Rule, Implicit & Logarithmic Derivatives", href: "calc1/lecture-07/" }, { n: 8, title: "Maxima, Minima & What Derivatives Tell Us", href: "calc1/lecture-08/" }, { n: 9, title: "Symmetry, Graphing & L'Hôpital's Rule", href: "calc1/lecture-09/" } ],
    "1:ICS":  [ { n: 1, title: "Computer Fundamentals", href: "ics/lecture-01/" }, { n: 2, title: "Data Representation · Part 1", href: "ics/lecture-02/" }, { n: 3, title: "Data Representation · Part 2", href: "ics/lecture-03/" }, { n: 4, title: "Problem Solving · Part 1", href: "ics/lecture-04/" }, { n: 5, title: "Problem Solving · Part 2", href: "ics/lecture-05/" }, { n: 6, title: "Introduction to C++", href: "ics/lecture-06/" }, { n: 7, title: "Conditional Statements · Part 1", href: "ics/lecture-07/" }, { n: 8, title: "Conditional Statements · Part 2", href: "ics/lecture-08/" }, { n: 9, title: "Loops · Part 1", href: "ics/lecture-09/" }, { n: 10, title: "Loops · Part 2", href: "ics/lecture-10/" } ],
    "1:P&S":  [ { n: 1, title: "Sample Space & Events", href: "ps/lecture-01/" }, { n: 2, title: "Counting Sample Points", href: "ps/lecture-02/" }, { n: 3, title: "Probability of an Event & Additive Rules", href: "ps/lecture-03/" }, { n: 4, title: "Conditional Probability & Bayes' Rule", href: "ps/lecture-04/" }, { n: 5, title: "Random Variables & Probability Distributions", href: "ps/lecture-05/" }, { n: 6, title: "Mathematical Expectation", href: "ps/lecture-06/" }, { n: 7, title: "Some Discrete Probability Distributions", href: "ps/lecture-07/" }, { n: 8, title: "Normal Distribution", href: "ps/lecture-08/" }, { n: 9, title: "Uniform & Exponential Distributions", href: "ps/lecture-09/" }, { n: 10, title: "Joint Probability Distributions", href: "ps/lecture-10/" } ]
  }
};
