/* Probability & Statistics — every real file from the course Google Drive, organised by lecture.
   Course folder: "Probability and Statistics --- Mainstream --- Fall 2026" (Dr. Soad Bakry).
   Only real Drive files. Anything missing is simply left out (never invent a link).
   Sections (the tutorials) are matched to lectures by TOPIC, not by number. */
window.COURSE = {
  code: "P&S", title: "Probability & Statistics", year: 1,
  lectures: [
    { n: 1, title: "Sample Space & Events", ch: "Ch. 2", page: "ps/lecture-01/",
      files: { slides: ["13-bk43VuihReTLT-NY-d6brxtX7mexkD", "Slides"],
               tutorial: ["1utgERhD1l96yW8WC0GUY7iSdpI426VTI", "Section 1 (with answers)"], answers: ["1Vp9lEoeBp9hG9VGD1KGfRJ13Vq8QlyiR", "Section 1 · Dr. Soad's handwritten"] },
      topics: [ ["t-sample", "Random experiment & sample space"], ["t-events", "Events"], ["t-complement", "Complement"],
                ["t-ops", "Intersection, union & mutually exclusive"], ["t-section", "Section 1 · step by step"] ] },
    { n: 2, title: "Counting Sample Points", ch: "Ch. 2", page: "ps/lecture-02/",
      files: { slides: ["1Uub7bneDEjU2GyNndMBCNLEibQHlOLFy", "Slides"],
               tutorial: ["1vTZGtP5oXr0B6lJXvleh1UGpA360o1KF", "Section 2 · Counting I (with answers)"], answers: ["1yhhHrypd2WdDG7kLrjbI062CWXV6Nrao", "Section 2 · Dr. Soad's handwritten"],
               tutorial2: ["1maIyn9DzpLVl9UWE_Gdqcjzg8cmLc7Ry", "Section 3 · Counting II (with answers)"], answers2: ["17aUYtyyzfncJ4huJa18LqiS7PJcY9omM", "Section 3 · Dr. Soad's handwritten"] },
      topics: [ ["t-mult", "The multiplication rule"], ["t-perm", "Permutations: without & with repetition"], ["t-circ", "Circular permutations: (n − 1)!"],
                ["t-comb", "Combinations & multinomial coefficients"], ["t-tutorial2", "Section 2 (Counting I) · step by step"], ["t-tutorial", "Section 3 (Counting II) · step by step"] ] },
    { n: 3, title: "Probability of an Event & Additive Rules", ch: "Ch. 2", page: "ps/lecture-03/",
      files: { slides: ["108cXdvXIl9reT7lXWTmUxNgl_u66zbj9", "Slides"], tutorial: ["1LLj2-AAEX1NPQzNSFipoPOzt9ZQnx7C7", "Section 4 · Probability of events"] },
      topics: [ ["t-prob", "Probability of an event: P(A) = n / N"], ["t-add", "Additive rules & Venn identities"],
                ["t-sample", "Sampling with & without replacement"], ["t-tutorial", "Section 4 · step by step"] ] },
    { n: 4, title: "Conditional Probability & Bayes' Rule", ch: "Ch. 2", page: "ps/lecture-04/",
      files: { slides: ["1TR64Clrs3WzUaw_G8u_sIZyXQUmQkfVt", "Slides"], tutorial: ["1ZaNGCSGK9KWZFulp6px3wSdyMaZbY-VZ", "Section 5 · Conditional probability + Bayes"] },
      topics: [ ["t-cond", "Conditional probability & independence"], ["t-prod", "The product rule & two-stage trees"],
                ["t-bayes", "Total probability & Bayes' rule"], ["t-tutorial", "Section 5 · step by step"] ] },
    { n: 5, title: "Random Variables & Probability Distributions", ch: "Ch. 3", page: "ps/lecture-05/",
      files: { video: ["1S1A-sKlQ13msIeLeoR0-_SG77ayNwSbD", "Recording"], slides: ["1MXGMcbGpUHgLWyocdMtXUC9DRxKYp_jZ", "Slides"],
               tutorial: ["1P_5VS0ZrgUHnQtn_ZiB2DXZLnFCZnPJ6", "Section 6 · Random variables"] },
      topics: [ ["t-rv", "Random variables: discrete vs. continuous"], ["t-pmf", "Discrete probability distributions (PMF)"],
                ["t-pdf", "Continuous probability distributions (PDF)"], ["t-cdf", "Cumulative distribution function (CDF)"],
                ["t-tutorial", "Section 6 · step by step"] ] },
    { n: 6, title: "Mathematical Expectation", ch: "Ch. 4", page: "ps/lecture-06/",
      files: { slides: ["1MaAHNVUsNFNfHbF0dkskAx0Juuq5o4I5", "Slides"], tutorial: ["15XA2PcuvrqItotQtmuH3Bp2bxB4Exz5_", "Section 7 · Expectation, variance, SD"] },
      topics: [ ["t-mean", "Mean of a random variable: E(X) & E(g(X))"], ["t-var", "Variance & standard deviation"],
                ["t-lin", "Linear combinations of random variables"], ["t-tutorial", "Section 7 · step by step"] ] },
    { n: 7, title: "Some Discrete Probability Distributions", ch: "Ch. 5", page: "ps/lecture-07/",
      files: { slides: ["1F9yTQyJzUClbfCcNCy9gew7yQmVXFmHj", "Slides"], tutorial: ["1_jKDQ4zhGINlp_GYk8HzaNWeTylqHemn", "Section 8 · Discrete distributions"] },
      topics: [ ["t-bern", "Bernoulli process & distribution"], ["t-binom", "Binomial distribution"],
                ["t-pois", "Poisson distribution & process"], ["t-tutorial", "Section 8 · step by step"] ] },
    { n: 8, title: "Normal Distribution", ch: "Ch. 6", page: "ps/lecture-08/",
      files: { slides: ["1HLRXBqWkVod1R3TjiPY-5nlQSrqEMXxS", "Slides"] },
      topics: [ ["t-norm", "The normal curve N(x; μ, σ)"], ["t-zscore", "Standardising to Z & Z-table"],
                ["t-inverse", "Reverse lookup: finding k or x"], ["t-apps", "Worked normal applications"] ] },
    { n: 9, title: "Uniform Distribution", ch: "Ch. 6", files: { slides: ["1VND9SF5xrnY-IkkUexXI3reC0M2Lwphs", "Slides"] } },
    { n: 10, title: "Joint Probability Distributions", ch: "Ch. 3", files: { slides: ["1myngPvl54upFOWULRjhbBypt7OLOmXGQ", "Slides"] } }
  ],
  pastExams: [ ["1nuGeXH8NeUIoGYDdwDep5zcBA-UKwQFj", "Midterm · Fall 2024 (A)"], ["1nP_DHHicTPzT0XumBaXlTqEXN1py7mH-", "Midterm · Fall 2025"] ],   // no official answers in the Drive
  extrasTitle: "Assignment & textbook",
  extras: [ ["1NT4tFixUWH080w5olGNzfttzWwmJB5Ox", "Probability Assignment 1"],
            ["1_HKQwcsjrv7MP5JaC9I88K4uU0eg3LOA", "Textbook · Walpole, 9th ed."] ]
};
