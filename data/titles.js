// ---------------------------------------------------------------------------
// Everything I have done, one entry each, with its own detail page. All of it comes from docs/facts.md.
// {number|source} becomes a <Claim>: the source must exist in data/sources.js.
//
//   meta     the small line above the name
//   tags     two of these show under a related entry, and search looks through all of them
//   stat     one real number: [value, what it counts, source]
//   photo    a file in public/photos/, with `alt` to describe it. If the file is missing nothing
//            shows, so adding a photo later only means dropping it in that folder.
//   second   another photo, shown beside the first: [file, description, caption]
//   cv       the résumé that fits, from data/profile.js
//   play     the scene its main button opens (components/player/scenes.jsx), or `open` for a live app
//   scenes   more to open in the player
//   progress real dates only. Without both ends there is no bar.
// ---------------------------------------------------------------------------

export const titles = {
  /* ------------------------------------------------------------- research */
  "690-seats": {
    name: "690 Seats", cv: "quant-finance",
    tags: ["Forecasting", "Monte Carlo", "2026"], meta: ["Since Oct 2026", "Python", "HPC-IBM Research Center", "{27-page report|report}"],
    stat: ["495 of 690", "seats called right in the 2022 backtest", "backtest2022"],
    synopsis: "Called {495|backtest2022} of {690|backtest2022} seats in a 2022 backtest, {64|backtest2022} more than repeating the last result, and cut per-seat Brier score by {26%|backtest2022} ({0.523|backtest2022} to {0.387|backtest2022}).",
    play: "steer", playLabel: "Steer the forecast",
    scenes: [
      { scene: "model", name: "The model", text: "One swing for every seat, then {4,000|sims} simulated elections per state. Each ball is one of them." },
      { scene: "backtest", name: "The 2022 backtest", text: "{495|backtest2022} seats right against {431|backtest2022} for the baseline. {22 of 24|backtest2022} party totals fell inside the 80% range." },
      { scene: "miss", name: "The 2017 miss", text: "The model expected the BJP alliance to win {155|backtest2017} seats in Uttar Pradesh. It won {325|backtest2017}.", fail: true },
      { scene: "models", name: "Why the fancy models lost", text: "Ridge regression and gradient boosting scored {0.399|models} and {0.410|models}. The simpler model scored {0.387|backtest2022}." },
    ],
    behind: [
      ["What it does", "The model forecasts {690|seats2027} seats in five 2027 state elections. I tested it on past elections and wrote down where it failed."],
      ["Method", "It takes a vote share for each alliance, shifts every seat by the same swing, and runs each election {4,000|sims} times with the sizes of error it made in the past."],
      ["Data", "{415|polls} exit polls, {242|factors} factors and {38|models} seat-level features."],
      ["Limits", "The 2017 test in Uttar Pradesh missed. It had two polls to go on, both from that January. For Goa and Manipur it had no 2027 polls, so those two forecasts rest on past results alone."],
    ],
    cast: [["Written and built by", "Aryamaan Upadhyay"], ["With", "Revathy Nair"], ["Institution", "HPC-IBM Research Center, MIT Bengaluru"]],
    more: ["the-failure-files", "semaglutide", "fincalc"],
  },
  "the-failure-files": {
    name: "The Failure Files", cv: "research",
    tags: ["LLMs", "Interpretability", "Dec 2026"], meta: ["Dec 2026", "PyTorch", "Qwen2.5-1.5B-Instruct", "Independent project"],
    stat: ["0.41 vs 0.23", "ARI: how well the groups match the source dataset, against how well they match my labels", "clusters"],
    synopsis: "A negative result. I grouped {600|processbench} wrong maths steps by a language model\u2019s hidden states. The groups match the dataset each step came from (ARI {0.41|clusters}) better than my labels for the kind of mistake ({0.23|clusters}).",
    play: "quiz", playLabel: "Spot the mistake",
    scenes: [
      { scene: "quiz", name: "Spot the mistake", text: "Read a real wrong step, name the mistake, then compare with my label and an LLM\u2019s." },
      { scene: "map", name: "The map of 600 steps", text: "Recolour the same points by cluster, by dataset and by my labels, and see which one fits." },
      { scene: "scores", name: "Topic beats mistake", text: "The clusters match the dataset at {0.41|clusters} and my labels at {0.23|clusters}. Chance is about {0.06|clusters}." },
      { scene: "agree", name: "I disagree with myself", text: "On a third pass I gave {88%|labels} of the steps the same label (kappa {0.84|labels})." },
    ],
    behind: [
      ["Method", "I labelled {50|labels} steps by type of mistake before looking at any groups. Then I recorded how the model represents each of the {600|processbench} steps inside, cut that down to 50 dimensions and grouped it with k-means."],
      ["Data", "First wrong steps from ProcessBench, by the Qwen team (Apache 2.0)."],
      ["Limits", "There are only {50|labels} hand labels, all mine, and I revised four of them after seeing an LLM\u2019s separate labels. Clustering the plain text does almost as well ({0.20|clusters}), so this pilot does not show that hidden states group mistakes by type."],
    ],
    cast: [["Written and built by", "Aryamaan Upadhyay"], ["Dataset", "ProcessBench, by the Qwen team"], ["Model studied", "Qwen2.5-1.5B-Instruct"]],
    links: [["Code, labels and results", "https://github.com/thearyamaan/failure-type-clusters"]],
    more: ["the-taxonomy", "690-seats", "cvit"],
  },
  "who-governs-deepfakes": {
    name: "Who Governs Deepfakes", cv: "consulting",
    tags: ["Policy", "ISM-MICMAC", "IIT Delhi"], meta: ["Jul 2026", "Project scoping from Nov 2025", "IIT Delhi", "Working paper"],
    stat: ["11", "experts, voting on every pair of six factors", "votes"],
    synopsis: "I asked {11|votes} experts which of six factors drive the others in governing deepfakes in India. Their votes put the strength of the legal framework alone at the root.",
    play: "consensus", playLabel: "Move the consensus",
    scenes: [
      { scene: "votes", name: "The votes", text: "Every pair of factors, and how many of the {11|votes} experts said one drives the other." },
      { scene: "consensus", name: "Move the consensus", text: "Change how many experts must agree, and the hierarchy rebuilds itself from the votes." },
      { scene: "stretch", name: "How far it stretches", text: "The levels hold at {7|votes} and {8|votes} of 11. At 6, 9 and 10 they break." },
    ],
    behind: [
      ["Method", "Interpretive Structural Modelling turns the votes into levels, from drivers at the bottom to outcomes at the top. MICMAC then plots how much each factor drives the others and depends on them."],
      ["Data", "An expert survey: {16|cv} responses, {11|votes} kept after quality screening."],
      ["Limits", "Everything rests on how many experts must agree before a link counts. I re-ran it with other thresholds and with each expert left out."],
      ["Status", "A {59-page|cv} working paper, not yet published."],
    ],
    cast: [["Written by", "Aryamaan Upadhyay"], ["Supervisor", "Prof. Ravi Shankar"], ["Institution", "Department of Management Studies, IIT Delhi"]],
    more: ["690-seats", "finlatics", "the-taxonomy"],
  },
  "the-taxonomy": {
    name: "The Taxonomy", cv: "research",
    tags: ["LLMs", "Evaluation", "Working paper"], meta: ["Since Oct 2026", "Independent research", "Working paper"],
    stat: ["In production", "working paper, not yet published"],
    synopsis: "I\u2019m sorting the ways language models fail when they answer questions about a document. I\u2019m building the test set myself, from scratch, and the method is grounded in published literature.",
    behind: [["Status", "Working paper, not yet published."]],
    cast: [["Written by", "Aryamaan Upadhyay"]],
    progress: { label: "In production since October 2026" },
    more: ["the-failure-files", "who-governs-deepfakes", "ai-security-workshop"],
  },

  "readiness-score": {
    name: "The Fair Score", cv: "research",
    tags: ["Probability", "Item response theory", "Dec 2026"], meta: ["Dec 2026", "Python, NumPy and SciPy", "Independent project"],
    stat: ["0.88 to 0.03", "standard deviations: the gap between two versions of a test, before and after", "irt"],
    synopsis: "Equally able students scored {19 points|irt} higher on the easier version of a test. I wrote a model that puts both versions on one scale, and the gap almost disappeared.",
    behind: [
      ["Method", "Item response theory estimates how hard each question is and how able each student is, together. I wrote a two-parameter model from scratch in NumPy and SciPy and fitted it with the EM algorithm."],
      ["Results", "On held-out answers its Brier score was {0.181|irt}, against {0.220|irt} for a per-question average. It flagged all {8|irt} deliberately flawed questions, with no false alarms."],
      ["Limits", "The students are simulated, so the model fits them by design. With only {100|irt} learners, the same check wrongly flags about {7|irt} good questions."],
    ],
    cast: [["Written and built by", "Aryamaan Upadhyay"], ["Data", "Simulated, with known answers"]],
    links: [["Code and results", "https://github.com/thearyamaan/readiness-score-irt"]],
    more: ["690-seats", "the-failure-files", "semester-4"],
  },

  /* -------------------------------------------------------------- ongoing */
  "bluestock": {
    name: "Bluestock Fintech", cv: "quant-finance",
    tags: ["Data analyst", "Internship", "Remote"], meta: ["Dec 2026 to Feb 2027", "Data Analyst Intern", "Remote"],
    synopsis: "Data Analyst Intern: building pipelines and SQL reports on mutual-fund data.",
    progress: { start: "2026-12-16", end: "2027-02-16", label: "16 Dec 2026 to 16 Feb 2027" },
    more: ["fincalc", "semaglutide", "finlatics"],
  },
  "semester-4": {
    name: "Semester 4", cv: "research",
    tags: ["B.Tech CSE", "Probability", "Jan 2027"], meta: ["From Jan 2027", "B.Tech Computer Science and Engineering", "MIT Bengaluru (MAHE)"],
    stat: ["7.57", "CGPA out of 10 after three semesters", "grades"],
    synopsis: "I\u2019m in the second year of a computer science degree at Manipal Institute of Technology Bengaluru, with a CGPA of {7.57|grades} after three semesters. Next up: Probability and Optimization, and Design and Analysis of Algorithms.",
    behind: [["A grades", "Computational Mathematics II, Discrete Mathematical Structures and Data Analytics."], ["Studying on the side", "Probability: Harvard Stat 110 and MIT 18.05."]],
    progress: { label: "Starts January 2027", from: "2027-01-01", later: "Since January 2027" },
    more: ["cvit", "690-seats", "class-rep"],
  },

  /* ----------------------------------------------------- awards and honours */
  "aley-win": {
    name: "First Place at al\u00e8y", photo: "aley-win.jpg", cv: "research",
    tags: ["Poetry", "al\u00e8y 2026", "1st place"], meta: ["2026", "Rhyme and Rhythm poetry competition"],
    stat: ["1st", "Rhyme and Rhythm poetry competition, al\u00e8y 2026", "cv"],
    synopsis: "My poem \u201cA Latitude of Labour\u201d won first place in the Rhyme and Rhythm competition at al\u00e8y 2026.",
    play: "poem", playLabel: "Read the poem", more: ["a-latitude-of-labour", "commonwealth-essay", "literature-society"],
  },
  "class-rep": {
    name: "Class Representative", photo: "class-rep.jpg", cv: "consulting",
    tags: ["CS17", "Elected twice", "Leadership"], meta: ["First and second year", "CS17, MIT Bengaluru"],
    stat: ["63 of 63", "votes in my second year", "election"],
    synopsis: "My class elected me class representative with {47 of 59|election} votes in first year. In second year it was {63 of 63|election}.",
    more: ["literature-society", "ieee-cis", "alumni-relations"],
  },
  "mckinsey-forward": {
    name: "McKinsey Forward", cv: "consulting",
    tags: ["Badge", "Problem solving", "Dec 2026"], meta: ["Dec 2026", "McKinsey.org"],
    stat: ["Dec 2026", "Forward badge"],
    synopsis: "I earned the McKinsey.org Forward badge in December 2026.",
    more: ["finlatics", "class-rep", "who-governs-deepfakes"],
  },
  "cvit": {
    name: "CVIT Summer School", photo: "cvit.jpg", cv: "research",
    tags: ["AI", "Computer vision", "IIIT Hyderabad"], meta: ["5 to 10 Jul 2026", "IIIT Hyderabad", "10th edition"],
    stat: ["10th", "CVIT Summer School on AI"],
    synopsis: "I was selected as a first-year student for the 10th CVIT Summer School on AI at IIIT Hyderabad, from 5 to 10 July 2026. It covered AI and computer vision, and I hold the certificate of participation.",
    more: ["the-failure-files", "personifwy", "ai-security-workshop"],
  },
  "rank-217": {
    name: "Rank 217, Delhi", cv: "quant-finance",
    tags: ["MVPP", "Formerly JSTSE", "Delhi"], meta: ["MVPP, formerly JSTSE", "Delhi"],
    stat: ["217", "rank in Delhi, MVPP (formerly JSTSE)", "cv"],
    synopsis: "I ranked {217|cv} in Delhi in the MVPP exam, which used to be called JSTSE.",
    more: ["delhi-scholarship", "brics-maths", "behes-medals"],
  },
  "delhi-scholarship": {
    name: "Delhi Government Scholarship", cv: "research",
    tags: ["Scholarship", "School", "Delhi"], meta: ["School", "Delhi Government"],
    synopsis: "I held a Delhi Government scholarship at school.",
    more: ["rank-217", "brics-maths", "commonwealth-essay"],
  },
  "brics-maths": {
    name: "BRICS Mathematics Challenge", cv: "quant-finance",
    tags: ["Mathematics", "School", "Full score"], meta: ["School"],
    stat: ["Full score", "BRICS Mathematics Challenge", "cv"],
    synopsis: "I took the BRICS Mathematics Challenge at school and got the {full score|cv}.",
    more: ["rank-217", "delhi-scholarship", "semester-4"],
  },
  "commonwealth-essay": {
    name: "Queen\u2019s Commonwealth Essay", cv: "research",
    tags: ["Essay", "2023", "Bronze Award"], meta: ["2023", "Royal Commonwealth Society"],
    stat: ["Bronze", "Queen\u2019s Commonwealth Essay Competition 2023", "cv"],
    synopsis: "I won a Bronze Award in the Queen\u2019s Commonwealth Essay Competition 2023, run by the Royal Commonwealth Society.",
    more: ["a-latitude-of-labour", "cerebria", "behes-medals"],
  },
  "behes-medals": {
    name: "4 Behes Medals", photo: "behes-debate.jpg", cv: "consulting",
    tags: ["Debate", "Behes", "4 medals"], meta: ["Behes debate"],
    stat: ["4", "medals in Behes debate", "cv"],
    synopsis: "I\u2019ve won {4|cv} medals in Behes debate.",
    more: ["mimansa", "becon", "commonwealth-essay"],
  },
  "ai-security-workshop": {
    name: "AI Security Workshop", photo: "ieee-workshop.jpg", cv: "ai-ml",
    tags: ["AI security", "IEEE CIS", "27 Oct 2026"], meta: ["27 Oct 2026", "IEEE CIS, MIT Bengaluru", "One day"],
    stat: ["27 Oct 2026", "one-day workshop"],
    synopsis: "I ran a one-day AI security workshop with IEEE CIS on 27 October 2026. It had a talk on prompt injection and a jailbreak challenge.",
    more: ["ieee-cis", "the-taxonomy", "the-failure-files"],
  },

  /* --------------------------------------------------------------- builds */
  "civiclens": {
    name: "CivicLens", photo: "civiclens.jpg", alt: "Screenshot of CivicLens", cv: "ai-ml",
    tags: ["React", "Firebase", "Live app"], meta: ["Vibe2Ship hackathon", "React and Firebase", "Live app"],
    stat: ["Live", "an app you can open now"],
    // TODO: name Gemini Vision here again once Aryamaan confirms the AI call works
    synopsis: "I built CivicLens at the Vibe2Ship hackathon. Photo reports are sorted by category and severity, then a live map routes each one to the right department.",
    open: ["Open the app", "https://civiclens-66030.web.app"], links: [["Code", "https://github.com/thearyamaan/civiclens"]],
    more: ["vibe2ship", "smriti", "fincalc"],
  },
  "fincalc": {
    name: "FinCalc", photo: "fincalc.jpg", alt: "Screenshot of FinCalc", cv: "quant-finance",
    tags: ["Python", "Streamlit", "Live app"], meta: ["Python and Streamlit", "Live app"],
    stat: ["Live", "an app you can open now"],
    synopsis: "I built FinCalc to compare what a monthly plan (SIP), a lump sum and a fixed deposit would return. It draws the growth and shows a table for every year.",
    open: ["Open the app", "https://fincalc-py.streamlit.app"], links: [["Code", "https://github.com/thearyamaan/fincalc"]],
    more: ["semaglutide", "690-seats", "bluestock"],
  },
  "semaglutide": {
    name: "Semaglutide", cv: "quant-finance",
    tags: ["Research note", "Markets", "Dec 2026"], meta: ["Dec 2026", "PredictRAM QuantCode Hackathon 2026", "Sole author"],
    stat: ["19", "cited sources", "quantcv"],
    synopsis: "I wrote a research note on which product earns the highest margin in the world, and answered with one drug. It covers production cost, prices across markets, sector impact and risks, with {19|quantcv} cited sources.",
    more: ["690-seats", "fincalc", "finlatics"],
  },
  "smriti": {
    name: "SMRITI", cv: "ai-ml",
    tags: ["Dementia care", "Offline first", "SIH 2026"], meta: ["Smart India Hackathon 2026", "Team entry"],
    synopsis: "With my team at Smart India Hackathon 2026, I worked on a memory app for elderly people with dementia. It turns family photos into games that work offline, and texts safety alerts to caregivers.",
    more: ["civiclens", "heat-safe", "vibe2ship"],
  },
  "heat-safe": {
    name: "Adaptive Heat-Safe Work System", cv: "consulting",
    tags: ["Concept", "Wearables", "Semester 2"], meta: ["Semester 2 course", "Group concept", "Not built"],
    synopsis: "For a Semester 2 course, my group designed a system that would sort construction workers into green, yellow or red heat risk and set their breaks. It would use wearable tags and site sensors. It is a concept, not something we built.",
    more: ["smriti", "civiclens", "a-latitude-of-labour"],
  },

  /* -------------------------------------------------------- now leading */
  "literature-society": {
    name: "The Literature Society", photo: "litsoc.jpg", cv: "consulting",
    tags: ["President", "MIT Bengaluru", "Now"], meta: ["Now", "President", "MIT Bengaluru"],
    synopsis: "I\u2019m the president of The Literature Society at MIT Bengaluru.",
    more: ["a-latitude-of-labour", "class-rep", "mimansa"],
  },
  "ieee-cis": {
    name: "IEEE CIS", photo: "ieee.jpg", cv: "ai-ml",
    tags: ["Joint Secretary", "MIT Bengaluru", "Now"], meta: ["Now", "Joint Secretary", "IEEE Computational Intelligence Society"],
    synopsis: "I\u2019m joint secretary of the IEEE Computational Intelligence Society at MIT Bengaluru. I ran its one-day AI security workshop on 27 October 2026.",
    more: ["ai-security-workshop", "class-rep", "research-committee"],
  },
  "alumni-relations": {
    name: "Office of Alumni Relations", photo: "oar-podium.jpg", alt: "Aryamaan speaking at a podium at an Office of Alumni Relations event", focus: "32% 30%", cv: "consulting",
    tags: ["Associate", "MIT Bengaluru", "Now"], meta: ["Now", "Associate", "MIT Bengaluru"],
    synopsis: "I\u2019m an associate at the Office of Alumni Relations, MIT Bengaluru.",
    more: ["oar-inaugural", "class-rep", "becon"],
  },
  "research-committee": {
    name: "Student Research Committee", cv: "research",
    tags: ["Member", "Research Office", "Now"], meta: ["Now", "Member", "Research Office, MIT Bengaluru"],
    synopsis: "I\u2019m a member of the Student Research Committee at the Research Office, MIT Bengaluru.",
    more: ["690-seats", "the-failure-files", "ieee-cis"],
  },
  "sage": {
    name: "SAGE Ambassador", cv: "consulting",
    tags: ["Ambassador", "MIT Bengaluru", "Now"], meta: ["Now", "Ambassador"],
    synopsis: "I\u2019m a SAGE ambassador.",
    more: ["alumni-relations", "class-rep", "literature-society"],
  },

  /* -------------------------------------------------------------- earlier */
  "handshake": {
    name: "Handshake AI", cv: "ai-ml",
    tags: ["Fellowship", "AI evaluation", "Remote"], meta: ["Jul to Oct 2026", "Fellowship", "Remote"],
    synopsis: "Wrote adversarial, multi-step tasks across {15+|cv} domains to expose failures in frontier models, checking every answer against primary sources.",
    more: ["personifwy", "bluestock", "cvit"],
  },
  "personifwy": {
    name: "Personifwy", cv: "ai-ml",
    tags: ["AI intern", "TensorFlow", "Remote"], meta: ["Feb to Apr 2026", "AI Intern", "Remote"],
    stat: ["4", "TensorFlow models built", "cv"],
    synopsis: "As an AI intern I built {four|cv} TensorFlow models: text classification, object detection, pet face classification and landmark detection. It followed a two-month AI training programme run by 1Stop with Kshitij, IIT Kharagpur.",
    more: ["cvit", "handshake", "civiclens"],
  },
  "mic-content": {
    name: "MIC Content Team", cv: "consulting",
    tags: ["E-Cell", "Content", "About a year"], meta: ["About one year", "MAHE Innovation Centre (E-Cell)"],
    synopsis: "I was on the content team of the MAHE Innovation Centre, the E-Cell, for about one year.",
    more: ["becon", "festivals", "mimansa"],
  },
  "mimansa": {
    name: "Mimansa", cv: "consulting",
    tags: ["Debate club", "Newsletter", "Editor"], meta: ["Newsletter editor", "Debate club"],
    synopsis: "I edited the newsletter of Mimansa, the debate club.",
    more: ["behes-medals", "literature-society", "cerebria"],
  },
  "festivals": {
    name: "Falak, Rubaru, Techsolstice", photo: "falak.jpg", cv: "consulting",
    tags: ["Festivals", "Organising", "Campus"], meta: ["Organising committee"],
    stat: ["3", "festivals on the organising committee"],
    synopsis: "I was on the organising committee of three festivals: Falak, Rubaru and Techsolstice.",
    more: ["becon", "oar-inaugural", "mic-content"],
  },
  "becon": {
    name: "Becon", photo: "becon-hosting.jpg", cv: "consulting",
    tags: ["Host", "Bengaluru", "On stage"], meta: ["Host", "Bengaluru"],
    synopsis: "I hosted Becon in Bengaluru.",
    more: ["oar-inaugural", "festivals", "behes-medals"],
  },
  "oar-inaugural": {
    name: "OAR Inaugural", photo: "oar-inaugural.jpg", cv: "consulting",
    tags: ["Host", "Alumni Relations", "On stage"], meta: ["Host", "Office of Alumni Relations"],
    synopsis: "I hosted the inaugural event of the Office of Alumni Relations.",
    more: ["alumni-relations", "becon", "festivals"],
  },
  "cerebria": {
    name: "Cerebria", cv: "research",
    tags: ["Founding member", "Editor", "School"], meta: ["School", "Mount Carmel School", "Founding member and editor"],
    synopsis: "At school I was a founding member and editor of Cerebria. I worked on its Political Affairs and Social Issues desk.",
    more: ["commonwealth-essay", "mimansa", "literature-society"],
  },

  /* ------------------------------------------------ courses, certificates */
  "finlatics": {
    name: "Finlatics", cv: "consulting",
    tags: ["Case work", "Analytics", "4 cases"], meta: ["Dec 2025 to Jul 2026", "Business Analytics Program"],
    stat: ["4", "industry cases", "cases"],
    synopsis: "I worked through {four|cases} industry cases in the Finlatics Business Analytics Program: improving margins, sales performance, demand forecasting and pricing.",
    more: ["mckinsey-forward", "semaglutide", "who-governs-deepfakes"],
  },
  "gemini-student": {
    name: "Gemini Certified Student", cv: "ai-ml",
    tags: ["Certificate", "Google for Education", "Feb 2026"], meta: ["Feb 2026", "Google for Education"],
    synopsis: "I became a Gemini Certified Student with Google for Education in February 2026.",
    more: ["claude-code", "copado", "vibe2ship"],
  },
  "copado": {
    name: "Copado AI", cv: "ai-ml",
    tags: ["Certificate", "Copado", "Jul 2026"], meta: ["Jul 2026", "Copado Certified"],
    synopsis: "I became Copado Certified in Copado AI in July 2026.",
    more: ["gemini-student", "claude-code", "bluestock"],
  },
  "claude-code": {
    name: "Claude Code 101", cv: "ai-ml",
    tags: ["Course", "Anthropic", "Coding"], meta: ["Anthropic", "Course"],
    synopsis: "I completed Claude Code 101, a course by Anthropic.",
    more: ["gemini-student", "copado", "civiclens"],
  },
  "ai-buildathon": {
    name: "India AI Impact Buildathon", cv: "ai-ml",
    tags: ["Buildathon", "HCL GUVI", "Feb 2026"], meta: ["Feb 2026", "HCL GUVI"],
    synopsis: "I took part in the India AI Impact Buildathon by HCL GUVI in February 2026, and hold the certificate of participation.",
    more: ["vibe2ship", "smriti", "civiclens"],
  },
  "vibe2ship": {
    name: "Vibe2Ship", cv: "ai-ml",
    tags: ["Hackathon", "Coding Ninjas", "Google for Developers"], meta: ["Coding Ninjas with Google for Developers", "Hackathon"],
    synopsis: "I took part in Vibe2Ship, a hackathon by Coding Ninjas with Google for Developers, and hold the certificate of participation. CivicLens is what I built there.",
    more: ["civiclens", "ai-buildathon", "smriti"],
  },

  /* ------------------------------------------------------ poem, off duty */
  "a-latitude-of-labour": {
    name: "A Latitude of Labour", cv: "research",
    tags: ["Poem", "8 stanzas", "1st place"], meta: ["Poem", "1st place, Rhyme and Rhythm, al\u00e8y 2026"],
    stat: ["1st", "Rhyme and Rhythm poetry competition, al\u00e8y 2026", "cv"],
    synopsis: "A poem I wrote about hope, work and the sea. It won first place in the Rhyme and Rhythm competition at al\u00e8y 2026.",
    play: "poem", playLabel: "Read the poem",
    more: ["aley-win", "literature-society", "commonwealth-essay"],
  },
  "off-duty": {
    name: "Off Duty", photo: "off-duty.jpg", alt: "Aryamaan in a red sarong and sunglasses, in front of a thatched pavilion", cv: "research",
    second: ["off-duty-family.jpg", "Black and white photo of Aryamaan and three family members on stone steps, under hanging vines", "With my family"],
    tags: ["Delhi", "Champaran", "Poetry"], meta: ["Delhi", "Champaran roots"],
    synopsis: "I\u2019m from Delhi, with roots in Champaran. When I\u2019m not working, I write poems and debate.",
    more: ["a-latitude-of-labour", "behes-medals", "literature-society"],
  },

  /* The hidden puzzle: type "monte". The page does not list it on purpose. */
  "monte": {
    name: "The Monty Hall Problem", hidden: true, cv: "quant-finance",
    tags: ["Puzzle", "Probability", "Post-credits"], meta: ["Puzzle", "Probability"], synopsis: "A prize is behind one of three doors. I hid it in the credits.",
    play: "doors", playLabel: "Pick a door", more: [],
  },
};
