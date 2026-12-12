/* Intro to Computer Science — every real file from the course Google Drive, organised by lecture.
   Course folder: "[Students Intro'26]" (10_OR5l-B_jmeeMr_reaRuzMu1g-dh_Ug).
   Only real Drive files. Anything missing is simply left out (never invent a link).
   The recordings are from 2026, so they are labelled "Recording (2026)".
   Labs do not match lecture numbers (Lab N is not Lecture N), so all labs sit under `extras`.
   Lectures 2–10 "with notes" PDFs (handwritten notes, transcribed in fcis-notes/ics) are under `slides2`.
   Sheet 1 (Numbering Systems) is attached to Lecture 2; Sheet 2 has answers only (no question sheet in Drive). */
window.COURSE = {
  code: "ICS", title: "Intro to Computer Science", year: 1,
  lectures: [
    { n: 1, title: "Computer Fundamentals", ch: "Fundamentals", page: "ics/lecture-01/",
      files: { video: ["1foZX-nCiKFXp1KKYkqf72P_xRZ0NPywb", "Recording (2026)"], slides: ["136X-jXqRzHEGcj-uO-NoF6rPCZzHmvrE", "Slides"],
               tutorial: ["1EvlCrooH6hbVXoiGKzXc8KDj3ksGnPMZ", "Lab 1 · Word, Drive & Gmail"] },
      topics: [ ["t-what", "What computers do"], ["t-hardware", "Hardware: the five blocks"], ["t-memory", "Memory & storage"], ["t-software", "Software"],
                ["t-click", "From your click to the screen"], ["t-types", "Types of computers & choosing a laptop"], ["t-steps", "Midterm Q1 + Lab 1 · step by step"] ] },
    { n: 2, title: "Data Representation · Part 1", ch: "Numbering systems", page: "ics/lecture-02/",
      files: { video: ["128FSNmzIHgrcWLSGT04wd-Vr0-spLAny", "Recording (2026)"], slides: ["12jKJIC9YTelHTDBs-6Lobha0blA7mVaY", "Slides"],
               slides2: ["1bW8p6vlLBz7aS8qBeB9B43EKUsZJvVjg", "Slides (with notes)"],
               tutorial: ["1u7lmrVibdvee1g_MElOg5-P1NUrXZt7l", "Sheet 1 · Numbering systems"], answers: ["1nzDmp3tE-OzIwX0nPVeND6dGjbV3xza6", "Sheet 1 · answers"] },
      topics: [ ["t-units", "Data & storage units"], ["t-bin", "Decimal & Binary"], ["t-hex", "Hexadecimal"], ["t-hexbin", "Hex ↔ Binary (4-bit)"], ["t-media", "Text (ASCII) & Images (RGB)"], ["t-sheet1", "Sheet 1 (Q1–Q3) · step by step"] ] },
    { n: 3, title: "Data Representation · Part 2", ch: "Numbering systems", page: "ics/lecture-03/",
      files: { video: ["1qb5DgZg_L0FqBx5oFoXwCkucsaZUjJ3X", "Recording (2026)"], slides: ["1cjXrf4apRExT00UDHjoYz6OVvHxAVrPr", "Slides"],
               slides2: ["19-7m4QS8rEOnoQvSdx4nwGctI8Lx5Otn", "Slides (with notes)"],
               tutorial: ["1u7lmrVibdvee1g_MElOg5-P1NUrXZt7l", "Sheet 1 · Numbering systems"], answers: ["1nzDmp3tE-OzIwX0nPVeND6dGjbV3xza6", "Sheet 1 · answers"] },
      topics: [ ["t-binadd", "Binary addition"], ["t-hexadd", "Hexadecimal addition"], ["t-signmag", "Negative numbers: Sign-magnitude"], ["t-twos", "Negative numbers: 2's complement"], ["t-sub", "Binary subtraction (2's complement)"], ["t-sheet1b", "Sheet 1 (Q4–Q8) · step by step"] ] },
    { n: 4, title: "Problem Solving · Part 1", ch: "Problem solving", page: "ics/lecture-04/",
      files: { video: ["19hZjhWnZK0s2wN6pLWbv9FhOi7x4v3PK", "Recording (2026)"], slides: ["15QgIRmDh5lB-ThwzcglWNndj4e1Zcloq", "Slides"],
               slides2: ["1nGGN64GspUyxX28aR4OzDbnjtGTXTnIl", "Slides (with notes)"],
               answers: ["15ceHf5GU2vILg9OrD-1fybdDP-M4KdPM", "Sheet 2 · answers"] },
      topics: [ ["t-steps", "Problem solving & algorithms"], ["t-flow", "Flowchart symbols & pseudocode"], ["t-seq", "Control structures & Sequence"], ["t-sel", "Selection: IF–ELSE & Ladder"], ["t-nest", "Nested IF & largest of 3"], ["t-sheet2a", "Sheet 2 · Part A (Q1–Q4)"] ] },
    { n: 5, title: "Problem Solving · Part 2", ch: "Problem solving", page: "ics/lecture-05/",
      files: { video: ["1fOoC3G55fankC63yKiswQ6hqIKwsRH2S", "Recording (2026)"], slides: ["1JRUJrbd5ddane7QWoPAr-taKt_CseS7Q", "Slides"],
               slides2: ["1Onndrt0VMagHxqzm0s3yJUw3cnTLNGGI", "Slides (with notes)"],
               answers: ["15ceHf5GU2vILg9OrD-1fybdDP-M4KdPM", "Sheet 2 · answers"] },
      topics: [ ["t-loops", "Counter vs. Sentinel loops"], ["t-while", "WHILE loop & infinite trap"], ["t-dowhile", "DO–WHILE loop"], ["t-for", "FOR loop & choosing a loop"], ["t-sheet2b", "Sheet 2 · Part B (Q5–Q7)"] ] },
    { n: 6, title: "Introduction to C++", ch: "C++", page: "ics/lecture-06/",
      files: { video: ["1NjIAtmx9vnYOC_vhPTPvxl2gRDbfVmyJ", "Recording (2026)"], slides: ["1LiJ_NJk7pwAM88UAKzFzhaughcdqE8Cd", "Slides"],
               slides2: ["15kP36GICAt51NUmIezjxfqJw77rXVZyH", "Slides (with notes)"] },
      topics: [ ["t-env", "C++ environment & build phases"], ["t-hello", "Program anatomy & escapes"], ["t-vars", "Variables, types & scope"], ["t-ops", "Arithmetic, precedence & cin"], ["t-tutorial", "Slide exercises · step by step"] ] },
    { n: 7, title: "Conditional Statements · Part 1", ch: "C++",
      files: { video: ["1Bmmnv87K1EoHCcRRpXR0HHJnX2-EKMLV", "Recording (2026)"], slides: ["1oq_lyPX6CYqT_PGobetLRNmNKFOLqOD9", "Slides"],
               slides2: ["1mK7FsSX2OsCyaot6rWTHqZ-ATmFMY3t_", "Slides (with notes)"] },
      page: "ics/lecture-07/",
      topics: [ ["t-errors", "Three kinds of errors"], ["t-if", "if and if … else"], ["t-logic", "Logical operators"], ["t-ladder", "else if ladder & pow"], ["t-switch", "The switch statement"], ["t-tutorial", "Slide exercises · step by step"] ] },
    { n: 8, title: "Conditional Statements · Part 2", ch: "C++",
      files: { video: ["1GkEht6atUUc1xVR9THhWXa-s8ufBwpIt", "Recording (2026)"], slides: ["1P60f-JniNzcD74Kcz3G0w9rC59yQom4I", "Slides"],
               slides2: ["1Jn0-iZHgznYQ3nlyh8zh0StoRCDXeS6K", "Slides (with notes)"] },
      page: "ics/lecture-08/",
      topics: [ ["t-incdec", "++ and −−"], ["t-ternary", "The ? : operator"], ["t-leap", "Leap year & precedence"], ["t-nested", "Nested if & traps"], ["t-bool", "Boolean values"], ["t-tutorial", "Slide exercises · step by step"] ] },
    { n: 9, title: "Loops · Part 1", ch: "C++",
      files: { video: ["1VLtAyat148wQVqNZ2rq4EyTZuHFGtgvs", "Recording (2026)"], slides: ["1AKaIwCWSTJ3BTXAtDo18XvdZXQQAccNB", "Slides"],
               slides2: ["1egOvcHvqnT1OnZTtEhdTc9NBIOP-omhv", "Slides (with notes)"] },
      page: "ics/lecture-09/",
      topics: [ ["t-while", "The while loop"], ["t-infinite", "Infinite loops"], ["t-counter", "Loops that solve problems"], ["t-dowhile", "do … while"], ["t-for", "The for loop"], ["t-tutorial", "Slide exercises · step by step"] ] },
    { n: 10, title: "Loops · Part 2", ch: "C++",
      files: { video: ["1YUErqeGNtF6UGISOQfvrO2j3EaqAe4SE", "Recording (2026)"], slides: ["17S-CPynRluGXoW593MMj7SvjSOAL5xSv", "Slides"],
               slides2: ["1f48EWoMRCFgCd4uzZGDkAu1ssPomqbjv", "Slides (with notes)"] } }
  ],
  pastExams: [ ["1ygjKrZb53KcYRDo4PircdeeDgfdQd3Gv", "Midterm 2024 (no answers)"] ],
  extrasTitle: "Labs & sheets",
  extras: [
    ["1EvlCrooH6hbVXoiGKzXc8KDj3ksGnPMZ", "Lab 1 · Word, Drive & Gmail"],
    ["17xhfkIr563zsxB9gaTOAxbR9_iXV8sx7", "Lab 2 · Excel & PowerPoint"],
    ["1hdYKbg3ehi6P3ilPS6T8YBDQJy0c5_kj", "Lab 2 · recording"],
    ["1-K6Z1JEvv1t-2qCaKcjhPhdekXspk3wK", "Lab 3 · Data representation"],
    ["1pfSfjZPZgNjV-bKCttivir6fM_DSwsUQ", "Lab 4 · Flowcharts & pseudocode"],
    ["1pOdaHl8a4AtC-4NXPmRwo2214V3ol4RX", "Lab 5 · C++ variables & decisions"],
    ["1kgJfp4vHUSUSHjWAVe49_X0K8QWYe__1", "Lab 6 · C++ decisions"],
    ["1ieCnVtbSCSuQLBYsGGtoefEhn18O8Xgp", "Lab 7 · C++ loops"],
    ["1l-qq11YRwfdMJGjfCP7NEh5Cs_ejJEyP", "Lab 8 · C++ loops"],
    ["1mwmaBUCbYsOx5TJqTrFDWK3_vOTXPM0d", "Lab 9 · The finale"]
  ]
};
