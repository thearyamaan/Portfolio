// ---------------------------------------------------------------------------
// The copy of the home page, in page order.
//   {number|source}  becomes a <Claim>: the source must exist in data/sources.js
//   to               a title in data/titles.js, whose detail page opens from the name
// ---------------------------------------------------------------------------

export const reels = [
  { id: "research", name: "Research" },
  { id: "forecasts", name: "Forecasts" },
  { id: "builds", name: "Builds" },
  { id: "roles", name: "Roles" },
  { id: "words", name: "Words" },
  { id: "offduty", name: "Off duty" },
];

export const opening = {
  now: "Now showing \u00b7 Season 2026\u201327",
  line: "Researcher. Forecaster. Writer.",
  text: "Second-year computer science student at MIT Bengaluru. I build forecasting and machine learning models, then publish where they fail. My election model called {495|backtest2022} of {690|backtest2022} seats in a 2022 backtest, against {431|backtest2022} for repeating 2017.",
  looking: "Looking for a summer 2027 research internship. Also open to ML, data and quant roles.",
};

export const numbers = [
  ["{600|processbench}", "LLM maths errors clustered"],
  ["{690|backtest2022}", "election seats backtested"],
  ["{11|votes}", "experts on my deepfake panel"],
  ["{63/63|election}", "votes as class representative"],
];

export const research = [
  {
    kind: "Interpretability", stat: "ARI {0.41|clusters} vs {0.23|clusters}", name: "Failure-type clusters in LLM maths errors", to: "the-failure-files",
    text: "Clustered the hidden states of Qwen2.5-1.5B-Instruct on {600|processbench} first-wrong steps from ProcessBench. The groups match the dataset a problem came from (ARI {0.41|clusters}) better than my labels for the kind of mistake ({0.23|clusters}). Plain text does almost as well ({0.20|clusters}). It is a negative result, reported in full.",
    tag: "Independent \u00b7 code and labels on GitHub",
  },
  {
    kind: "Forecasting", stat: "Brier {0.387|backtest2022}", name: "Forecasting Indian elections", to: "690-seats",
    text: "A seat-level probabilistic model. On a 2022 backtest of {690|backtest2022} seats it scored {0.387|backtest2022} against a {0.523|backtest2022} baseline and called {495|backtest2022} seats to the baseline\u2019s {431|backtest2022}.",
    tag: "HPC-IBM Research Center, MIT Bengaluru \u00b7 with Revathy Nair",
  },
  {
    kind: "AI policy", stat: "{11|votes} experts", name: "Deepfake governance in India", to: "who-governs-deepfakes",
    text: "An expert-elicitation survey ({16|cv} responses, {11|votes} valid) analysed with ISM-MICMAC to find which of six success factors drive the rest, with threshold sweeps and leave-one-out checks. A {59-page|cv} working paper, not yet published.",
    tag: "Department of Management Studies, IIT Delhi \u00b7 Prof. Ravi Shankar",
    play: ["Move the consensus", "who-governs-deepfakes/consensus"],
  },
  {
    kind: "Probability", stat: "{0.88|irt} to {0.03|irt}", name: "Making different tests comparable", to: "readiness-score",
    text: "If two students take different versions of a test, the easier version flatters one of them. I wrote an item response theory model from scratch and tried it on {3,000|irt} simulated learners. It cut the unfair gap from {0.88|irt} to {0.03|irt} standard deviations and caught all {8|irt} questions I had broken on purpose.",
    tag: "Independent \u00b7 code on GitHub",
  },
  {
    kind: "Evaluation", stat: "In progress", name: "A taxonomy of LLM failure modes", to: "the-taxonomy",
    text: "Building an independent test set, from scratch, to classify how language models fail when they answer questions about a document, and which failures benchmarks miss.",
    tag: "Independent research",
  },
];

// Spot the mistake: one step out of the 50 in public/data/steps.json
export const spot = {
  step: "gsm8k-110-step4",
  ask: "A language model wrote this step. Experts marked it as where the solution broke. Which part is wrong?",
  answers: [
    { id: "method", label: "Subtracting cost from what was paid" },
    { id: "cost", label: "The $13.00 total" },
    { id: "answer", label: "$20 \u2212 $13.00 = $6.00", right: true },
  ],
  right: ["Exactly.", "The method and the $13.00 are both correct. With the hard part done, the model decided 20 minus 13 is 6. In my study, steps like this grouped by topic, not by type of mistake."],
  wrong: ["Not quite.", "That part is actually right. Look at the final subtraction."],
  study: "https://thearyamaan.substack.com/p/what-600-wrong-maths-steps-taught",
};

export const score = {
  lead: "A forecast should be judged on how sure it was, not just whether it was right. Try it.",
  results: [
    ["{0.387|backtest2022}", "My model, 2022, 690 seats"],
    ["{0.523|backtest2022}", "Baseline: repeat 2017"],
    ["{44 / 46|held}", "Seats called at 90%+ that held"],
  ],
  scale: "My model\u2019s score is on a different scale from the panel above. With several parties in each seat it runs from 0 to 2, and giving every party an equal chance would score {0.795|equalchance}.",
  credit: "Election-forecasting project at the HPC-IBM Research Center, MIT Bengaluru, with Revathy Nair.",
  backtest: "https://thearyamaan.substack.com/p/what-a-brier-score-actually-tells",
};

export const steer = {
  lead: "Each slider moves points from one main side to the other, and your browser runs the elections again. The line is the range a party\u2019s seats should fall in 80% of the time, and the dot is the expected total.",
  scenes: [["How the model works", "690-seats/model"], ["The 2022 backtest", "690-seats/backtest"], ["The 2017 miss", "690-seats/miss"]],
};

export const tools = "Mostly Python and SQL, with PyTorch, Hugging Face Transformers, TensorFlow, scikit-learn, React and Firebase.";

export const built = [
  { name: "CivicLens", to: "civiclens", text: "Citizens photograph a civic problem; reports are sorted by category and severity and routed to the right department. Built at the Vibe2Ship hackathon.", made: "React \u00b7 Firebase \u00b7 Cloud Functions", link: ["Open the app", "https://civiclens-66030.web.app/"] },
  { name: "FinCalc", to: "fincalc", text: "Investment calculator for SIP, lump sum and FD-versus-mutual-fund comparisons.", made: "Python \u00b7 Streamlit", link: ["Try it live", "https://fincalc-py.streamlit.app/"] },
  { name: "failure-type-clusters", to: "the-failure-files", text: "The open code, labels and notebooks behind the LLM error study.", made: "Python \u00b7 GitHub", link: ["View the code", "https://github.com/thearyamaan/failure-type-clusters"] },
  { name: "Election model", to: "690-seats", text: "Poll averaging, swing and Monte Carlo seat simulation, backtested on 2022. The 2027 forecast is live above, and gets scored after polling day.", made: "Python", link: ["Read the backtest", "https://thearyamaan.substack.com/p/what-a-brier-score-actually-tells"] },
];

export const also = [
  { name: "Semaglutide", to: "semaglutide", text: "A sourced research note on the world\u2019s highest-margin product. {19|quantcv} citations, sole author.", made: "PredictRAM QuantCode 2026" },
  { name: "SMRITI", to: "smriti", text: "A memory app for people with dementia: family photos become offline games, and caregivers get safety alerts.", made: "Team entry, Smart India Hackathon 2026" },
  { name: "Adaptive Heat-Safe Work System", to: "heat-safe", text: "Wearable tags and site sensors that would set break times for construction workers.", made: "Group concept, not built" },
];

export const roles = [
  { when: "Dec 2026 \u2013 Feb 2027", org: "Bluestock Fintech", to: "bluestock", role: "Data Analyst Intern, remote. Building data pipelines and SQL reports on mutual-fund data", progress: true },
  { when: "Jul 2026", org: "Department of Management Studies, IIT Delhi", to: "who-governs-deepfakes", role: "Research Intern, deepfake governance (project scoping from Nov 2025)" },
  { when: "2026 \u2013 now", org: "HPC-IBM Research Center, MIT Bengaluru", to: "690-seats", role: "Undergraduate researcher, election forecasting, with Revathy Nair" },
  { when: "Jul \u2013 Oct 2026", org: "Handshake AI", to: "handshake", role: "AI Model Evaluation Fellow. Wrote adversarial, multi-step tasks across {15+|cv} domains and checked every answer against primary sources" },
  { when: "Feb \u2013 Apr 2026", org: "Personifwy", to: "personifwy", role: "AI Intern, remote. Built {four|cv} TensorFlow models" },
];

export const cast = [
  { role: "President", to: "literature-society", where: "The Literature Society, MIT Bengaluru" },
  { role: "Class Representative", to: "class-rep", where: "CS17 \u00b7 {63/63|election} in 2nd year, {47/59|election} in 1st" },
  { role: "Associate", to: "alumni-relations", where: "Office of Alumni Relations" },
  { role: "Joint Secretary", to: "ieee-cis", where: "IEEE CIS \u00b7 ran a prompt-injection workshop and CTF" },
  { role: "Member", to: "research-committee", where: "Student Research Committee" },
  { role: "SAGE Ambassador", to: "sage", where: "MIT Bengaluru" },
  { role: "Organising committee", to: "festivals", where: "Falak, Rubaru, Techsolstice" },
  { role: "Host", to: "becon", where: "Becon Bengaluru and the OAR inaugural event" },
  { role: "Content team, earlier", to: "mic-content", where: "MAHE Innovation Centre (E-Cell), about a year" },
  { role: "Newsletter editor, earlier", to: "mimansa", where: "Mimansa debate club" },
  { role: "Founding member and editor", to: "cerebria", where: "Cerebria MCS, school newspaper" },
];

export const words = {
  blog: "What the model leaves out. AI failures on Thursday, forecasting on Friday, tech and policy on Saturday, words on Sunday.",
  poem: "From \u201cA Latitude of Labour\u201d \u00b7 1st place, al\u00e8y 2026",
  more: "President of The Literature Society. {Four|cv} medals in Behes debate. Founding member of Cerebria MCS, my school\u2019s newspaper, where I edited Political Affairs and Social Issues.",
};

export const offDuty = {
  photo: ["/photos/off-duty.jpg", "Aryamaan in a red sarong and sunglasses, in front of a thatched pavilion"],
  text: "Probability puzzles, long books, poems in the margins of lecture notes, and arguments about politics in dorm rooms at 2 AM. This one is from a family holiday.",
  tags: ["Probability puzzles", "Poetry", "Debate", "Books", "Politics", "Travel"],
};

// [line, title it opens]
export const credits = {
  awards: [
    ["1st place, Rhyme and Rhythm, al\u00e8y 2026", "aley-win"],
    ["Bronze Award, Queen\u2019s Commonwealth Essay Competition 2023", "commonwealth-essay"],
    ["Four medals, Behes debate", "behes-medals"],
    ["BRICS Mathematics Challenge", "brics-maths"],
    ["Delhi Government scholarship", "delhi-scholarship"],
    ["MVPP (JSTSE) Rank 217, Delhi", "rank-217"],
  ],
  training: [
    ["B.Tech CSE, MIT Bengaluru (MAHE), 2025\u201329", "semester-4"],
    ["10th CVIT Summer School on AI, IIIT Hyderabad", "cvit"],
    ["McKinsey.org Forward, Dec 2026", "mckinsey-forward"],
    ["Finlatics Business Analytics", "finlatics"],
    ["Gemini Certified Student, Google for Education", "gemini-student"],
    ["Copado AI", "copado"],
    ["Claude Code 101, Anthropic", "claude-code"],
    ["India AI Impact Buildathon, HCL GUVI", "ai-buildathon"],
  ],
  hosted: [
    ["Host, Becon Bengaluru", "becon"],
    ["Host, OAR inaugural event", "oar-inaugural"],
    ["AI security workshop, IEEE CIS", "ai-security-workshop"],
    ["Falak, Rubaru and Techsolstice", "festivals"],
    ["Vibe2Ship hackathon", "vibe2ship"],
  ],
};

export const closing = "Open to research internships and summer 2027 roles.";

// The Residual. Series by post address: a post that is not here shows its date instead.
export const series = {
  "what-600-wrong-maths-steps-taught": "AI failures",
  "what-a-brier-score-actually-tells": "Forecasting",
  "what-ism-micmac-is-and-why-i-used": "Tech and policy",
  "a-latitude-of-labour": "Words",
};

// Shown if Substack does not answer
export const savedPosts = [
  ["What 600 wrong maths steps taught me about how LLMs fail", "what-600-wrong-maths-steps-taught"],
  ["What a Brier score actually tells you", "what-a-brier-score-actually-tells"],
  ["What ISM-MICMAC is and why I used it", "what-ism-micmac-is-and-why-i-used"],
  ["A Latitude of Labour", "a-latitude-of-labour"],
];
