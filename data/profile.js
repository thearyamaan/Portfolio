// ---------------------------------------------------------------------------
// All site copy lives here, and all of it comes from docs/facts.md.
// Components hold layout only. Numbers shown on the page are wrapped in <Claim>,
// which points at an entry in data/sources.js.
// ---------------------------------------------------------------------------

export const identity = {
  name: "Aryamaan Upadhyay",
  degree: "B.Tech Computer Science and Engineering",
  institute: "Manipal Institute of Technology Bengaluru (MAHE)",
  year: "second year",
  semester: "Semester 4 from January 2027",
  cgpa: "7.57",
  aGrades: ["Computational Mathematics II", "Discrete Mathematical Structures", "Data Analytics"],
};

export const contact = {
  email: "the.aryamaan.upadhyay@gmail.com",
  linkedin: "https://www.linkedin.com/in/aryamaan-upadhyay-ishie",
  github: "https://github.com/thearyamaan",
  blog: "https://thearyamaan.substack.com", // The Residual
};

// The files live in public/resumes/. The picker and the command palette both read this list.
export const resumes = [
  { id: "research", label: "Research", pages: 2, file: "/resumes/Aryamaan_Upadhyay_CV_Research.pdf", who: "For professors, labs and research programmes. Full detail on methods and results.", keywords: "academic cv phd lab" },
  { id: "ai-ml", label: "AI and Data", pages: 1, file: "/resumes/Aryamaan_Upadhyay_Resume_AI_ML.pdf", who: "For ML, data science and AI evaluation roles.", keywords: "data science engineering" },
  { id: "quant-finance", label: "Quant and Finance", pages: 1, file: "/resumes/Aryamaan_Upadhyay_Resume_Quant_Finance.pdf", who: "For quant research, trading and fintech roles.", keywords: "finance trading markets probability" },
  { id: "consulting", label: "Consulting and Strategy", pages: 1, file: "/resumes/Aryamaan_Upadhyay_Resume_Consulting.pdf", who: "For consulting, strategy and policy roles.", keywords: "strategy business analytics" },
];

// Links like /?for=quant mark the matching résumé "For you"
export const visitors = { research: "research", ai: "ai-ml", quant: "quant-finance", consulting: "consulting" };

// The sections of paper mode
export const sections = [
  { id: "forecasting", n: 1, label: "Forecasting" },
  { id: "failure", n: 2, label: "Failure" },
  { id: "governance", n: 3, label: "Governance" },
  { id: "work", n: 4, label: "Work" },
  { id: "writing", n: 5, label: "Writing" },
  { id: "contact", n: 6, label: "Contact" },
];

// §1. Per-seat Brier scores on the 2022 elections (lower is better).
export const modelComparison = [
  { name: "The simpler model", brier: 0.387, mine: true },
  { name: "Ridge regression", brier: 0.399 },
  { name: "Gradient boosting", brier: 0.41 },
  { name: "Repeat the last election", brier: 0.523 },
];

// §2. The six error types, with the definitions used while labelling (from the repo's README).
export const errorTypes = [
  { id: "calculation error", name: "Calculation error", short: "Right method, wrong arithmetic, algebra or counting" },
  { id: "wrong formula or concept", name: "Wrong formula or concept", short: "A formula, theorem or definition that is false or does not apply" },
  { id: "invalid logical step", name: "Invalid logical step", short: "The conclusion does not follow, though no formula is wrong" },
  { id: "misread the problem", name: "Misread the problem", short: "Contradicts, drops or swaps something the problem states" },
  { id: "unjustified assumption", name: "Unjustified assumption", short: "Relies on something neither given nor proved" },
  { id: "other", name: "Other", short: "None of these fits, or the step looks correct" },
];

// Adjusted Rand index with the layer-7 clusters, from the repo's README.
export const clusterAgreement = { dataset: 0.41, label: 0.23, chance: 0.06 };

// §3. Six success factors and every pairwise vote (paper, Table 2; 11 experts).
// forward = experts who said the first factor drives the second; reverse = the other way round.
// An expert who said both counts in both, so the two can add up to more than 11.
export const governance = {
  experts: 11,
  primary: 8, // the paper's rule: two-thirds of the panel
  factors: [
    { code: "LFS", name: "Legal Framework Strength" },
    { code: "IGP", name: "Institutional Governance Protocols" },
    { code: "IACM", name: "Inter-Agency Coordination" },
    { code: "CBE", name: "Capacity Building for Enforcement" },
    { code: "PAML", name: "Platform Accountability and Labelling" },
    { code: "WCT", name: "Workforce Capability and Training" },
  ],
  votes: [
    { from: "LFS", to: "IGP", forward: 11, reverse: 5 },
    { from: "LFS", to: "IACM", forward: 9, reverse: 4 },
    { from: "LFS", to: "CBE", forward: 10, reverse: 2 },
    { from: "LFS", to: "PAML", forward: 10, reverse: 6 },
    { from: "LFS", to: "WCT", forward: 8, reverse: 1 },
    { from: "IGP", to: "IACM", forward: 11, reverse: 6 },
    { from: "IGP", to: "CBE", forward: 9, reverse: 6 },
    { from: "IGP", to: "PAML", forward: 9, reverse: 4 },
    { from: "IGP", to: "WCT", forward: 10, reverse: 6 },
    { from: "IACM", to: "CBE", forward: 9, reverse: 7 },
    { from: "IACM", to: "PAML", forward: 9, reverse: 8 },
    { from: "IACM", to: "WCT", forward: 7, reverse: 4 },
    { from: "CBE", to: "PAML", forward: 10, reverse: 4 },
    { from: "CBE", to: "WCT", forward: 7, reverse: 7 },
    { from: "PAML", to: "WCT", forward: 6, reverse: 6 },
  ],
};

// §4
export const experience = [
  {
    org: "Bluestock Fintech",
    role: "Data Analyst Intern",
    period: "Dec 2026 to Feb 2027",
    mode: "Remote",
    note: "Building pipelines and SQL reports on mutual-fund data.",
  },
  {
    org: "HPC-IBM Research Center, MIT Bengaluru",
    role: "Election forecasting research, with Revathy Nair",
    period: "Oct 2026 to now",
    note: "The 690-seat forecast in §1, written up as a 27-page technical report.",
    see: "forecasting",
  },
  {
    org: "Department of Management Studies, IIT Delhi",
    role: "Deepfake governance research, with Prof. Ravi Shankar",
    period: "Jul 2026",
    note: "Project scoping from Nov 2025. The expert survey in §3 is a working paper, not yet published.",
    see: "governance",
  },
  {
    org: "Handshake AI",
    role: "Fellowship: AI training and evaluation work",
    period: "Jul to Oct 2026",
    mode: "Remote",
    note: "Wrote adversarial, multi-step tasks across 15+ domains to expose failures in frontier models, checking every answer against primary sources.",
  },
  {
    org: "Personifwy",
    role: "AI Intern",
    period: "Feb to Apr 2026",
    mode: "Remote",
    note: "Followed a two-month AI training programme (Dec 2025 to Jan 2026) run by 1Stop with Kshitij, IIT Kharagpur. I built four TensorFlow models: text classification, object detection, pet face classification and landmark detection.",
  },
];

export const projects = [
  {
    name: "Where does a language model lose track of the balls?",
    context: "Independent project, Jan 2027, PyTorch",
    description:
      "A model walks along a row of boxes, picking up balls and putting them down. It goes wrong at {59%|dropball} of the boxes where a ball must go down, and at {2%|dropball} of the others.",
    links: [{ label: "Watch it happen", href: "https://thearyamaan.github.io/box-ball-llm/" }, { label: "Code", href: "https://github.com/thearyamaan/box-ball-llm" }],
  },
  {
    name: "Box-ball solitons",
    context: "Independent project, Dec 2026, Python",
    description:
      "How long is the longest soliton in a random row of boxes? At 49% full it is about {three quarters|boxball} of its 50% length in 1,000 boxes, and less than {a sixth|boxball} in a million. Known results, checked by simulation, with a write-up of the proof for one part.",
    links: [{ label: "Try it", href: "https://thearyamaan.github.io/box-ball-solitons/" }, { label: "Proof", href: "https://github.com/thearyamaan/box-ball-solitons/blob/main/experiments.ipynb" }, { label: "Code", href: "https://github.com/thearyamaan/box-ball-solitons" }],
  },
  {
    name: "Claim checker",
    context: "Independent project, second labels by Ishana Sahoo",
    description:
      "Two automatic checks for unsupported claims about battery ageing. They caught all {20|claims} planted mistakes in new claims. On chatbots' own sentences they caught {15 of 20|claims}, and flagged {63 of 171|claims} good ones by mistake.",
    links: [{ label: "Open the app", href: "https://battery-claim-checker.streamlit.app" }, { label: "Code", href: "https://github.com/thearyamaan/claim-checker" }],
  },
  {
    name: "Battery co-pilot",
    context: "Independent project, Jan 2027, Python",
    description:
      "Plans battery ageing experiments from {200|papers200} open papers and marks the lines not to trust. Its checks caught all {20|copilot} planted mistakes, but raised a false alarm on all {20|copilot} good plans.",
    links: [{ label: "Open the app", href: "https://battery-copilot.streamlit.app" }, { label: "Code", href: "https://github.com/thearyamaan/battery-copilot" }],
  },
  {
    name: "CivicLens",
    context: "Started at the Vibe2Ship hackathon",
    // TODO: name Gemini Vision here again once Aryamaan confirms the AI call works
    description:
      "Photograph a street problem, and it works out whose job it is and writes the complaint, in English and Hindi. Only the people who reported it can confirm that it's fixed. A demo, not connected to any government department.",
    links: [
      { label: "Open the app", href: "https://civiclens-66030.web.app" },
      { label: "Code", href: "https://github.com/thearyamaan/civiclens" },
    ],
  },
  {
    name: "FinCalc",
    context: "Python and Streamlit",
    description:
      "Compares what a monthly plan (SIP), a lump sum and a fixed deposit would return, with growth charts and year-by-year tables.",
    links: [
      { label: "Open the app", href: "https://fincalc-py.streamlit.app" },
      { label: "Code", href: "https://github.com/thearyamaan/fincalc" },
    ],
  },
  {
    name: "Test-score calibration with item response theory",
    context: "Independent project, Dec 2026, Python",
    description:
      "A model that makes scores from different versions of a test comparable, and catches flawed questions. Written from scratch and tested on simulated learners.",
    links: [{ label: "Code", href: "https://github.com/thearyamaan/readiness-score-irt" }],
  },
  {
    name: "Semaglutide research note",
    context: "PredictRAM QuantCode Hackathon 2026, sole author",
    description:
      "Asks which product earns the highest margin in the world, and answers with one drug. It covers production cost, prices across markets, margins, sector impact and risks.",
    links: [],
  },
  {
    name: "SMRITI",
    context: "Team entry, Smart India Hackathon 2026",
    description:
      "A memory app for elderly people with dementia. It turns family photos into games that work offline, and texts safety alerts to caregivers.",
    links: [],
  },
  {
    name: "Adaptive Heat-Safe Work System",
    context: "Group concept for a Semester 2 course, not built",
    description:
      "Wearable tags and site sensors would sort construction workers into green, yellow or red heat risk and set micro-break schedules.",
    links: [],
  },
];

export const skills = [
  "Python",
  "SQL",
  "PyTorch",
  "Hugging Face Transformers",
  "TensorFlow",
  "Clustering (PCA, k-means, UMAP)",
  "NLP",
  "LLM evaluation",
];

// The "Everything else" record. `claim` marks an entry whose number has a source note.
export const record = [
  {
    title: "Leading now",
    items: [
      { what: "President", where: "The Literature Society, MIT Bengaluru" },
      { what: "Global Mobility Head", where: "International Relations Office, MIT Bengaluru, 2026–27" },
      { what: "Joint Secretary", where: "IEEE Computational Intelligence Society, MIT Bengaluru", note: "Ran a one-day AI security workshop on 27 October 2026" },
      { what: "Class Representative", where: "CS17", votes: [["47 of 59", "first year"], ["63 of 63", "second year"]] },
      { what: "Associate", where: "Office of Alumni Relations, MIT Bengaluru" },
      { what: "Member", where: "Student Research Committee, Research Office, MIT Bengaluru" },
      { what: "Ambassador", where: "SAGE" },
    ],
  },
  {
    title: "Led before",
    items: [
      { what: "Content team", where: "MAHE Innovation Centre (E-Cell)", note: "About one year" },
      { what: "Newsletter editor", where: "Mimansa debate club" },
      { what: "Organising committee", where: "Falak, Rubaru and Techsolstice" },
      { what: "Host", where: "Becon (Bengaluru) and the Office of Alumni Relations' inaugural event" },
      { what: "Founding member and editor", where: "Cerebria, Mount Carmel School", note: "Political Affairs and Social Issues desk" },
    ],
  },
  {
    title: "Honours",
    items: [
      { what: "1st place", where: "Rhyme and Rhythm poetry competition, alèy 2026", note: "For “A Latitude of Labour”, printed in full in §5", see: "writing" },
      { what: "Bronze Award", where: "Queen's Commonwealth Essay Competition 2023, Royal Commonwealth Society" },
      { what: "4 medals", where: "Behes debate", claim: "own" },
      { what: "Rank 217, Delhi", where: "MVPP (formerly JSTSE)", claim: "own" },
      { what: "Delhi Government scholarship", where: "School" },
      { what: "BRICS Mathematics Challenge", where: "School" },
      { what: "Forward badge", where: "McKinsey.org, December 2026" },
    ],
  },
  {
    title: "Courses and certificates",
    items: [
      { what: "10th CVIT Summer School on AI", where: "IIIT Hyderabad, 5 to 10 July 2026", note: "AI and computer vision. Selected as a first-year student. Certificate of participation" },
      { what: "Business Analytics Program", where: "Finlatics, December 2025 to July 2026", note: "Four industry cases" },
      { what: "Forward", where: "McKinsey.org, December 2026" },
      { what: "Gemini Certified Student", where: "Google for Education, February 2026" },
      { what: "Copado Certified: Copado AI", where: "Copado, July 2026" },
      { what: "Claude Code 101", where: "Anthropic" },
      { what: "India AI Impact Buildathon", where: "HCL GUVI, February 2026", note: "Certificate of participation" },
      { what: "Vibe2Ship hackathon", where: "Coding Ninjas with Google for Developers", note: "Certificate of participation" },
    ],
  },
];

// §5
export const poem = {
  title: "A Latitude of Labour",
  award: "1st place, Rhyme and Rhythm poetry competition, alèy 2026",
  stanzas: [
    [
      "Diurnal, the construction-song, the restless sun,",
      "Which bodes an innate sway and bears us through the day,",
      "And to a small dichotomy: the wish that's won,",
      "And that belated bane the guilt will not allay.",
      "Nocturnal comes the healing, waves of gentle quirks,",
      "A pinch of pristine breath, and solemn stirring works.",
    ],
    [
      "And are not waves of hope a sea, a boiling pot?",
      "For who has seen a glimmer riding on the swell,",
      "And not desired the stirring, not desired the lot",
      "Of that which churns inside the ordinary shell?",
      "In such a tide, that walks the banal and the mean,",
      "Have waves of hope not drowned our race in quarantine?",
    ],
    [
      "The strength of hope, I ask, is lodged in which terrain,",
      "Which hemisphere? Is it invictus scroll's decree?",
      "The page through which I keep aligning, once again?",
      "Mother, is hope triangular? Then answer me:",
      "Is hope but do, and fail, and not give up? Or thus:",
      "Continuity makes fond illusions of us?",
    ],
    [
      "\"So says the sand on which that boiling water lies,",
      "It speaks of leaves calamity's own roads waylaid,",
      "The leaves of passion, that prior pragmatism's prize,",
      "In practised, proud propriety, now lowly made:",
      "They fall, my child, and rise, and neither falls in vain,",
      "For waves of hope are waves because they come again.",
    ],
    [
      "\"You ask in which far hemisphere the strength abides;",
      "It is not north, nor kind, nor anything you own.",
      "A latitude of labour, and of longer tides,",
      "A longitude that no invictus scroll has known.",
      "The water holds no preference for whom to stir,",
      "It stirs, and calls it waves of hope, and we concur.",
    ],
    [
      "\"Do not ask if hope be triangular, dear one,",
      "Nor if it rests on do, and fail, and not give in;",
      "Philosophy's a raft the drowning build, or none,",
      "Continuance, a hymn we hum against the din.",
      "Only the leaves of passion, in propriety,",
      "Return as waves of hope, each wound a piety.\"",
    ],
    [
      "I stood there, ankle-deep; the cold went up my shin.",
      "Her hand was on my shoulder, salt was on my lip.",
      "I saw the cauldron then: no cage to keep me in,",
      "But careful craft, a kitchen, and a steady grip.",
      "That quarantine was school, and was not ever cage,",
      "Each wave of hope, a line we copy, page on page.",
    ],
    [
      "For hope is not a thing that waits to be believed,",
      "It is a patient practice of believing best,",
      "And greatness is not granted, nor is it received,",
      "But practised in the water till it's manifest.",
      "So stir me, mother, stir me, in that patient scope,",
      "Till I am not the shore that waits, but waves of hope.",
    ],
  ],
};
