// The claims ledger. Every number on the page points at one entry here: hover or tap a
// number to see it, or switch to paper mode, where the list becomes the References.
// `own: true` marks numbers that only my own records back up, with nothing public to open.

const REPO = "https://github.com/thearyamaan/failure-type-clusters";

export const sources = {
  sims: {
    title: "Election forecasting model, 2027 run",
    text: "4,000 simulations for each state, using the model's own default settings. The seat totals are exported straight from the code.",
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
    text: "Adjusted Rand index: 1 is a perfect match and about 0 is chance. Here, shuffled labels stay under 0.06 in 95% of tries.",
    href: `${REPO}#results`,
    link: "Results table in the README",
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
};

// The same source as plain text, for tables and charts where every number shares one.
export const cite = (key) => `Source: ${sources[key].title}. ${sources[key].text}`;

export const sourceNumber = Object.fromEntries(Object.keys(sources).map((key, i) => [key, i + 1]));
