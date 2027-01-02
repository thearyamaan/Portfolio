// The claims ledger. Every number on the page points at one entry here: hover or tap a
// number to see it, or switch to paper mode, where the list becomes the References.
// `own: true` marks numbers that only my own records back up, with nothing public to open.

const REPO = "https://github.com/thearyamaan/failure-type-clusters";

export const sources = {
  sims: {
    title: "Election forecasting model, 2027 run",
    text: "Issued 2 January 2027, 15:52 IST. 4,000 simulations for each state, using the model's own default settings. The seat totals are exported straight from the code. SHA-256 of the full forecast (PDF): bd88acf747faad21bcb6c8b8b874178c2c1326e6da4a21b33edc10aa6dc047da",
    href: "/data/forecast.json",
    link: "forecast.json",
  },
  live: {
    title: "Computed in your browser",
    text: "Re-run on your device: 4,000 simulations with the model's seat shares and error sizes, shifted by the swing you set.",
    href: "/data/forecast.json",
    link: "Seat shares and error sizes",
  },
  seats2027: {
    title: "Election forecasting model, seat list",
    text: "Uttar Pradesh 403, Punjab 117, Uttarakhand 70, Goa 40 and Manipur 60 assembly seats.",
    href: "/data/forecast.json",
    link: "forecast.json",
  },
  backtest2022: {
    title: "Backtest on the 2022 elections",
    text: "Predicted from the 2017 assembly and 2019 Lok Sabha results plus opinion polls, then scored on all 690 seats. The baseline repeats the last assembly election: it called 431, and its Brier score was 0.523 against the model's 0.387, which is 26% lower.",
    href: "/data/forecast.json",
    link: "forecast.json, summary_2022",
  },
  equalchance: {
    title: "Backtest on the 2022 elections, equal chances",
    text: "The score for a forecast that gives every party in a seat the same chance, worked out on the same 690 seats. It is in the chart on my blog, The Residual.",
    href: "https://thearyamaan.substack.com/p/what-a-brier-score-actually-tells",
    link: "What a Brier score actually tells you",
  },
  held: {
    title: "Backtest on the 2022 elections, the surest calls",
    text: "Of the 46 seats the model called at 90% or more, 44 went the way it said. I wrote it up on my blog, The Residual.",
    href: "https://thearyamaan.substack.com/p/what-a-brier-score-actually-tells",
    link: "What a Brier score actually tells you",
  },
  backtest2017: {
    title: "Backtest on Uttar Pradesh, 2017",
    text: "Predicted from the 2012 assembly and 2014 Lok Sabha results plus the state's two January 2017 polls.",
    href: "/data/forecast.json",
    link: "forecast.json, backtest_2017_up",
  },
  polls: {
    title: "Technical report on the election model, page 3",
    text: "415 exit polls from 52 elections, scored against the real seat counts. The 27-page report is not public yet.",
  },
  factors: {
    title: "Election factor catalogue",
    text: "242 rows, one for each factor, kept with the model. Not public yet.",
  },
  models: {
    title: "Model comparison on the 2022 seats",
    text: "Ridge regression and gradient boosting, trained on 38 seat-level features, against the simpler model. Brier score for each seat over 4,000 simulations.",
  },
  report: {
    title: "Technical report on the election model",
    text: "27 pages. Not public yet.",
  },
  processbench: {
    title: "ProcessBench, by the Qwen team (Apache 2.0)",
    text: "Maths solutions with the earliest wrong step marked by experts. I use 600 of those steps.",
    href: "https://huggingface.co/datasets/Qwen/ProcessBench",
    link: "Dataset on Hugging Face",
  },
  labels: {
    title: "My 50 hand labels, three passes",
    text: "Kappa 0.84 and 88% the same label on the third pass, begun 10.4 hours after the first pass ended.",
    href: `${REPO}/blob/main/labels/hand_labels.csv`,
    link: "hand_labels.csv",
  },
  reviewed: {
    title: "My labels compared with an LLM's",
    text: "An LLM labelled the same 50 steps separately. I then settled each disagreement, which changed 4 of my labels.",
    href: `${REPO}/blob/main/labels/reviewed_labels.csv`,
    link: "reviewed_labels.csv",
  },
  clusters: {
    title: "Clustering results, layer 7",
    text: "Round one. Adjusted Rand index: 1 is a perfect match and about 0 is chance. Here, shuffled labels stay under 0.06 in 95% of tries.",
    href: `${REPO}/blob/main/ROUND_ONE.md#results`,
    link: "Round one, results table",
  },
  round2: {
    title: "Failure clusters, round two",
    text: "Adjusted Rand index on 300 first wrong steps made by Qwen2.5-1.5B-Instruct itself, all algebra, grouped with k-means at layer 21. The hidden state scores 0.10, the change from the step before 0.05, and the text alone 0.03.",
    href: `${REPO}#four-ways-to-sort-them`,
    link: "Results in the README",
  },
  secondlabels: {
    title: "Failure clusters, second labels",
    text: "Ojesh Dwivedi and I gave the same label to 80 of 100 steps (kappa 0.72), and 74 of those 100 are among the 300 grouped. I gave 23 of 30 the same label a day later (kappa 0.63).",
    href: `${REPO}#labels`,
    link: "Labels, in the README",
  },
  dropball: {
    title: "Where does a language model lose track of the balls?",
    text: "Qwen2.5-3B on 2,400 random rows. The rates are the share of boxes, among those it reached without a mistake, where it made its first slip. Box 1 is left out.",
    href: "https://github.com/thearyamaan/box-ball-llm#readme",
    link: "Results in the README",
  },
  boxball: {
    title: "Box-ball solitons, simulations",
    text: "Averages over random rows, next to the known formulas with nothing fitted.",
    href: "https://github.com/thearyamaan/box-ball-solitons#how-close-to-50-counts-as-50",
    link: "Graph in the README",
  },
  claims: {
    title: "Claim checker, round two",
    text: "40 new claims written by hand and 191 facts from two chatbots, all about battery ageing. The checks were frozen first, and the test ran once.",
    href: "https://github.com/thearyamaan/claim-checker#round-two-new-claims-and-real-mistakes",
    link: "Results in the README",
  },
  claimlabels: {
    title: "Claim checker, second labels",
    text: "Ishana Sahoo labelled the claims and facts seeing only the abstracts and the sentences.",
    href: "https://github.com/thearyamaan/claim-checker#thanks",
    link: "Thanks and agreement, in the README",
  },
  copilot: {
    title: "Battery co-pilot, test of the checks",
    text: "40 plans built from real experiments. A random draw chose 20 to get one mistake each, and the other 20 stayed as they were.",
    href: "https://github.com/thearyamaan/battery-copilot#do-the-checks-catch-mistakes",
    link: "Results in the README",
  },
  papers200: {
    title: "Battery co-pilot, the papers",
    text: "200 open papers from arXiv: 40 in full, where the licence allows it, and the abstracts of the other 160.",
    href: "https://github.com/thearyamaan/battery-copilot#the-papers",
    link: "The papers, in the README",
  },
  irt: {
    title: "Test-score calibration study",
    text: "All of it is simulated data with known answers: 3,000 learners, 80 questions and two versions of a test that share 10. I held out 13,542 responses for scoring.",
    href: "https://github.com/thearyamaan/readiness-score-irt#key-findings",
    link: "Results table in the README",
  },
  points: {
    title: "The 600 points",
    text: "Counted from the exported clusters and UMAP positions.",
    href: "/data/clusters.json",
    link: "clusters.json",
  },
  votes: {
    title: "Deepfake governance working paper, Table 2",
    text: "Votes from the 11 experts on each of the 15 pairs of factors. The levels are worked out in your browser from those votes. The paper is not public yet.",
  },
  grades: {
    title: "My academic record",
    text: "CGPA after three semesters. My own record, with nothing public to link.",
    own: true,
  },
  election: {
    title: "Class representative elections, CS17",
    text: "My own record of the counts, with nothing public to link.",
    own: true,
  },
  own: {
    title: "Awards from my own records",
    text: "There is no public page I can link for this one.",
    own: true,
  },
  cv: {
    title: "My CV",
    text: "Listed on the PDF you can download here.",
    href: "/resumes/Aryamaan_Upadhyay_CV_Research.pdf",
    link: "Research CV",
  },
  quantcv: {
    screen: true, // cited on the screen version only, so paper mode leaves it out
    title: "My quant and finance CV",
    text: "Listed on the PDF you can download here. The note itself is not public yet.",
    href: "/resumes/Aryamaan_Upadhyay_Resume_Quant_Finance.pdf",
    link: "Quant and Finance CV",
  },
  cases: {
    screen: true,
    title: "My consulting CV",
    text: "The four cases are listed on the PDF you can download here.",
    href: "/resumes/Aryamaan_Upadhyay_Resume_Consulting.pdf",
    link: "Consulting and Strategy CV",
  },
  dates: {
    screen: true,
    title: "Counted from the start and end dates",
    text: "Your browser works this out from the dates of the internship and today's date.",
  },
  ranges: {
    title: "Range test, 2017 and 2022 together",
    text: "How many party seat totals fell inside the 80% range. With the error sizes behind the 0.387 score: 22 of 24 in 2022 and 3 of 4 in 2017. With the smaller poll error used for 2027, measured on 29 elections: 21 of 24 and 2 of 4.",
    screen: true,
  },
};

// The same source as plain text, for tables and charts where every number shares one.
export const cite = (key) => `Source: ${sources[key].title}. ${sources[key].text}`;

export const sourceNumber = Object.fromEntries(Object.keys(sources).map((key, i) => [key, i + 1]));
