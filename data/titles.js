// ---------------------------------------------------------------------------
// Every title on the home screen. All of it comes from docs/facts.md.
// {number|source} becomes a <Claim>: the source must exist in data/sources.js.
//
//   mark     the title treatment, one string per line
//   art      a drawing in public/posters/ (made by scripts/make_posters.mjs)
//   photo    a file in public/photos/. If it is missing, the drawing is used alone, so adding a
//            photo later only means dropping the file in that folder.
//   second   another photo, shown whole beside the text on the detail page: [file, description, caption]
//   stat     one real number: [value, what it counts, source]
//   play     the scene that Play opens (components/player/scenes.jsx), or `open` for a live app
//   progress real dates only. Without both ends there is no bar, just the words.
// ---------------------------------------------------------------------------

export const titles = {
  /* ------------------------------------------------------------ originals */
  "690-seats": {
    name: "690 Seats", mark: ["690", "Seats"], art: "seats", trailer: "seats", cv: "quant-finance", isNew: "2026-12",
    tags: ["Forecasting", "Monte Carlo", "2026"], meta: ["2026", "Python", "HPC-IBM Research Center", "{27-page report|report}"],
    line: "Called {495|backtest2022} of {690|backtest2022} seats in a 2022 backtest, {64|backtest2022} more than repeating the last result, and cut per-seat Brier score by {26%|backtest2022} ({0.523|backtest2022} to {0.387|backtest2022}).",
    stat: ["495 of 690", "seats called right in the 2022 backtest", "backtest2022"],
    synopsis: "Called {495|backtest2022} of {690|backtest2022} seats in a 2022 backtest, {64|backtest2022} more than repeating the last result, and cut per-seat Brier score by {26%|backtest2022} ({0.523|backtest2022} to {0.387|backtest2022}).",
    play: "steer", playLabel: "Steer the forecast",
    episodes: [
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
    name: "The Failure Files", mark: ["The", "Failure", "Files"], art: "files", trailer: "files", cv: "research", isNew: "2026-12",
    tags: ["LLMs", "Interpretability", "Dec 2026"], meta: ["Dec 2026", "PyTorch", "Qwen2.5-1.5B-Instruct", "Independent project"],
    line: "ARI {0.41|clusters} vs {0.23|clusters}: a language model\u2019s hidden states group wrong maths steps by where they came from, more than by the kind of mistake.",
    stat: ["0.41 vs 0.23", "ARI: how well the groups match the source dataset, against how well they match my labels", "clusters"],
    synopsis: "A negative result. I grouped {600|processbench} wrong maths steps by a language model\u2019s hidden states. The groups match the dataset each step came from (ARI {0.41|clusters}) better than my labels for the kind of mistake ({0.23|clusters}).",
    play: "quiz", playLabel: "Spot the mistake",
    episodes: [
      { scene: "quiz", name: "Spot the mistake", text: "Read a real wrong step, name the mistake, then compare with my label and an LLM\u2019s." },
      { scene: "map", name: "The map of 600 steps", text: "Recolour the same points by cluster, by dataset and by my labels, and see which one fits." },
      { scene: "scores", name: "Topic beats mistake", text: "The clusters match the dataset at {0.41|clusters} and my labels at {0.23|clusters}. Chance is about {0.06|clusters}." },
      { scene: "agree", name: "I disagree with myself", text: "On a third pass I gave {88%|labels} of the steps the same label (kappa {0.84|labels})." },
    ],
    behind: [
      ["Method", "I labelled {50|labels} steps by type of mistake before looking at any groups. Then I recorded how the model represents each of the {600|processbench} steps inside, cut that down to 50 dimensions and grouped it with k-means."],
      ["Data", "First wrong steps from ProcessBench, by the Qwen team (Apache 2.0)."],
      ["Limits", "There are only {50|labels} hand labels, all mine. Clustering the plain text does almost as well ({0.20|clusters}), so this pilot does not show that hidden states group mistakes by type."],
    ],
    cast: [["Written and built by", "Aryamaan Upadhyay"], ["Dataset", "ProcessBench, by the Qwen team"], ["Model studied", "Qwen2.5-1.5B-Instruct"]],
    links: [["Code, labels and results", "https://github.com/thearyamaan/failure-type-clusters"]],
    more: ["the-taxonomy", "690-seats", "cvit"],
  },
  "who-governs-deepfakes": {
    name: "Who Governs Deepfakes", mark: ["Who", "Governs", "Deepfakes"], art: "govern", trailer: "govern", cv: "consulting",
    tags: ["Policy", "ISM-MICMAC", "IIT Delhi"], meta: ["Jul to Aug 2026", "Project scoping from Nov 2025", "IIT Delhi", "Working paper"],
    line: "{11|votes} experts voted on {15|votes} pairs of factors. One root driver came out: the legal framework.",
    stat: ["11", "experts, voting on every pair of six factors", "votes"],
    synopsis: "I asked {11|votes} experts which of six factors drive the others in governing deepfakes in India. Their votes put the strength of the legal framework alone at the root.",
    play: "consensus", playLabel: "Move the consensus",
    episodes: [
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
    name: "The Taxonomy", mark: ["The", "Taxonomy"], art: "taxonomy", cv: "research", badge: "In production",
    tags: ["LLMs", "Evaluation", "Working paper"], meta: ["Since Oct 2026", "Independent research", "Working paper"],
    stat: ["In production", "working paper, not yet published"],
    synopsis: "I\u2019m sorting the ways language models fail when they answer questions about a document. I built the test set myself, from scratch, and the method is grounded in published literature.",
    behind: [["Status", "Working paper, not yet published."]],
    cast: [["Written by", "Aryamaan Upadhyay"]],
    progress: { label: "In production since October 2026" },
    more: ["the-failure-files", "who-governs-deepfakes", "ai-security-workshop"],
  },

  /* ---------------------------------------------------- continue watching */
  "bluestock": {
    name: "Bluestock Fintech", mark: ["Bluestock", "Fintech"], art: "bluestock", cv: "quant-finance", isNew: "2026-12",
    tags: ["Data analyst", "Internship", "Remote"], meta: ["Dec 2026 to Feb 2027", "Data Analyst Intern", "Remote"],
    synopsis: "Data Analyst Intern: building pipelines and SQL reports on mutual-fund data.",
    progress: { start: "2026-12-16", end: "2027-02-16", label: "16 Dec 2026 to 16 Feb 2027" },
    more: ["fincalc", "semaglutide", "finlatics"],
  },
  "semester-4": {
    name: "Semester 4", mark: ["Semester", "4"], art: "semester", cv: "research",
    tags: ["B.Tech CSE", "Probability", "Jan 2027"], meta: ["From Jan 2027", "B.Tech Computer Science and Engineering", "MIT Bengaluru (MAHE)"],
    stat: ["7.57", "CGPA out of 10 after three semesters", "grades"],
    synopsis: "I\u2019m in the second year of a computer science degree at Manipal Institute of Technology Bengaluru, with a CGPA of {7.57|grades} after three semesters. Next up: Probability and Optimization, and Design and Analysis of Algorithms.",
    behind: [["A grades", "Computational Mathematics II, Discrete Mathematical Structures and Data Analytics."], ["Studying on the side", "Probability: Harvard Stat 110 and MIT 18.05."]],
    progress: { label: "Starts January 2027", from: "2027-01-01", later: "Since January 2027" },
    more: ["cvit", "690-seats", "class-rep"],
  },

  /* ------------------------------------------------------ top 10 moments */
  "aley-win": {
    name: "First Place at al\u00e8y", mark: ["First", "place"], art: "waves", photo: "aley-win.jpg", cv: "research",
    tags: ["Poetry", "al\u00e8y 2026", "1st place"], meta: ["2026", "Rhyme and Rhythm poetry competition"],
    stat: ["1st", "Rhyme and Rhythm poetry competition, al\u00e8y 2026", "cv"],
    synopsis: "My poem \u201cA Latitude of Labour\u201d won first place in the Rhyme and Rhythm competition at al\u00e8y 2026.",
    play: "poem", playLabel: "Read the poem", more: ["a-latitude-of-labour", "commonwealth-essay", "literature-society"],
  },
  "class-rep": {
    name: "Class Representative", mark: ["63 of", "63"], art: "votes63", photo: "class-rep.jpg", cv: "consulting",
    tags: ["CS17", "Elected twice", "Leadership"], meta: ["First and second year", "CS17, MIT Bengaluru"],
    stat: ["63 of 63", "votes in my second year", "election"],
    synopsis: "My class elected me class representative with {47 of 59|election} votes in first year. In second year it was {63 of 63|election}.",
    more: ["literature-society", "ieee-cis", "alumni-relations"],
  },
  "mckinsey-forward": {
    name: "McKinsey Forward", mark: ["McKinsey", "Forward"], art: "forward", cv: "consulting", isNew: "2026-12",
    tags: ["Badge", "Problem solving", "Dec 2026"], meta: ["Dec 2026", "McKinsey.org"],
    stat: ["Dec 2026", "Forward badge"],
    synopsis: "I earned the McKinsey.org Forward badge in December 2026.",
    more: ["finlatics", "class-rep", "who-governs-deepfakes"],
  },
  "cvit": {
    name: "CVIT Summer School", mark: ["CVIT", "Summer", "School"], art: "cvit", photo: "cvit.jpg", cv: "research",
    tags: ["AI", "Computer vision", "IIIT Hyderabad"], meta: ["5 to 10 Jul 2026", "IIIT Hyderabad", "10th edition"],
    stat: ["10th", "CVIT Summer School on AI"],
    synopsis: "I was selected as a first-year student for the 10th CVIT Summer School on AI at IIIT Hyderabad, from 5 to 10 July 2026. It covered AI and computer vision, and I hold the certificate of participation.",
    more: ["the-failure-files", "personifwy", "ai-security-workshop"],
  },
  "rank-217": {
    name: "Rank 217, Delhi", mark: ["Rank", "217"], art: "rank217", cv: "quant-finance",
    tags: ["MVPP", "Formerly JSTSE", "Delhi"], meta: ["MVPP, formerly JSTSE", "Delhi"],
    stat: ["217", "rank in Delhi, MVPP (formerly JSTSE)", "cv"],
    synopsis: "I ranked {217|cv} in Delhi in the MVPP exam, which used to be called JSTSE.",
    more: ["delhi-scholarship", "brics-maths", "behes-medals"],
  },
  "delhi-scholarship": {
    name: "Delhi Government Scholarship", mark: ["Delhi", "Govt", "Scholar"], art: "scholar", cv: "research",
    tags: ["Scholarship", "School", "Delhi"], meta: ["School", "Delhi Government"],
    synopsis: "I held a Delhi Government scholarship at school.",
    more: ["rank-217", "brics-maths", "commonwealth-essay"],
  },
  "brics-maths": {
    name: "BRICS Mathematics Challenge", mark: ["BRICS", "Maths"], art: "brics", cv: "quant-finance",
    tags: ["Mathematics", "School", "Full score"], meta: ["School"],
    stat: ["Full score", "BRICS Mathematics Challenge", "cv"],
    synopsis: "I took the BRICS Mathematics Challenge at school and got the {full score|cv}.",
    more: ["rank-217", "delhi-scholarship", "semester-4"],
  },
  "commonwealth-essay": {
    name: "Queen\u2019s Commonwealth Essay", mark: ["Queen\u2019s", "Essay", "Bronze"], art: "essay", cv: "research",
    tags: ["Essay", "2023", "Bronze Award"], meta: ["2023", "Royal Commonwealth Society"],
    stat: ["Bronze", "Queen\u2019s Commonwealth Essay Competition 2023", "cv"],
    synopsis: "I won a Bronze Award in the Queen\u2019s Commonwealth Essay Competition 2023, run by the Royal Commonwealth Society.",
    more: ["a-latitude-of-labour", "cerebria", "behes-medals"],
  },
  "behes-medals": {
    name: "4 Behes Medals", mark: ["Four", "medals"], art: "medals", photo: "behes-debate.jpg", cv: "consulting",
    tags: ["Debate", "Behes", "4 medals"], meta: ["Behes debate"],
    stat: ["4", "medals in Behes debate", "cv"],
    synopsis: "I\u2019ve won {4|cv} medals in Behes debate.",
    more: ["mimansa", "becon", "commonwealth-essay"],
  },
  "ai-security-workshop": {
    name: "AI Security Workshop", mark: ["Break", "the bot"], art: "security", photo: "ieee-workshop.jpg", cv: "ai-ml",
    tags: ["AI security", "IEEE CIS", "27 Oct 2026"], meta: ["27 Oct 2026", "IEEE CIS, MIT Bengaluru", "One day"],
    stat: ["27 Oct 2026", "one-day workshop"],
    synopsis: "I ran a one-day AI security workshop with IEEE CIS on 27 October 2026. It had a talk on prompt injection and a jailbreak challenge.",
    more: ["ieee-cis", "the-taxonomy", "the-failure-files"],
  },

  /* --------------------------------------------------- built by Aryamaan */
  "civiclens": {
    name: "CivicLens", mark: ["Civic", "Lens"], art: "civic", photo: "civiclens.jpg", shot: true, cv: "ai-ml",
    tags: ["React", "Firebase", "Live app"], meta: ["Vibe2Ship hackathon", "React and Firebase", "Live app"],
    stat: ["Live", "an app you can open now"],
    // TODO: name Gemini Vision here again once Aryamaan confirms the AI call works
    synopsis: "I built CivicLens at the Vibe2Ship hackathon. Photo reports are sorted by category and severity, then a live map routes each one to the right department.",
    open: ["Open the app", "https://civiclens-66030.web.app"], links: [["Code", "https://github.com/thearyamaan/civiclens"]],
    more: ["vibe2ship", "smriti", "fincalc"],
  },
  "fincalc": {
    name: "FinCalc", mark: ["Fin", "Calc"], art: "fin", photo: "fincalc.jpg", shot: true, cv: "quant-finance",
    tags: ["Python", "Streamlit", "Live app"], meta: ["Python and Streamlit", "Live app"],
    stat: ["Live", "an app you can open now"],
    synopsis: "I built FinCalc to compare what a monthly plan (SIP), a lump sum and a fixed deposit would return. It draws the growth and shows a table for every year.",
    open: ["Open the app", "https://fincalc-py.streamlit.app"], links: [["Code", "https://github.com/thearyamaan/fincalc"]],
    more: ["semaglutide", "690-seats", "bluestock"],
  },
  "semaglutide": {
    name: "Semaglutide", mark: ["Sema", "glutide"], art: "pill", cv: "quant-finance", isNew: "2026-12",
    tags: ["Research note", "Markets", "Dec 2026"], meta: ["Dec 2026", "PredictRAM QuantCode Hackathon 2026", "Sole author"],
    stat: ["19", "cited sources", "quantcv"],
    synopsis: "I wrote a research note on which product earns the highest margin in the world, and answered with one drug. It covers production cost, prices across markets, sector impact and risks, with {19|quantcv} cited sources.",
    more: ["690-seats", "fincalc", "finlatics"],
  },
  "smriti": {
    name: "SMRITI", mark: ["Smriti"], art: "smriti", cv: "ai-ml",
    tags: ["Dementia care", "Offline first", "SIH 2026"], meta: ["Smart India Hackathon 2026", "Team entry"],
    synopsis: "With my team at Smart India Hackathon 2026, I worked on a memory app for elderly people with dementia. It turns family photos into games that work offline, and texts safety alerts to caregivers.",
    more: ["civiclens", "heat-safe", "vibe2ship"],
  },
  "heat-safe": {
    name: "Adaptive Heat-Safe Work System", mark: ["Heat", "Safe"], art: "heat", cv: "consulting", badge: "Concept",
    tags: ["Concept", "Wearables", "Semester 2"], meta: ["Semester 2 course", "Group concept", "Not built"],
    synopsis: "For a Semester 2 course, my group designed a system that would sort construction workers into green, yellow or red heat risk and set their breaks. It would use wearable tags and site sensors. It is a concept, not something we built.",
    more: ["smriti", "civiclens", "a-latitude-of-labour"],
  },

  /* -------------------------------------------------------- now leading */
  "literature-society": {
    name: "The Literature Society", mark: ["The", "LitSoc"], art: "quotes", photo: "litsoc.jpg", cv: "consulting",
    tags: ["President", "MIT Bengaluru", "Now"], meta: ["Now", "President", "MIT Bengaluru"],
    synopsis: "I\u2019m the president of The Literature Society at MIT Bengaluru.",
    more: ["a-latitude-of-labour", "class-rep", "mimansa"],
  },
  "ieee-cis": {
    name: "IEEE CIS", mark: ["IEEE", "CIS"], art: "nodes", photo: "ieee.jpg", cv: "ai-ml",
    tags: ["Joint Secretary", "MIT Bengaluru", "Now"], meta: ["Now", "Joint Secretary", "IEEE Computational Intelligence Society"],
    synopsis: "I\u2019m joint secretary of the IEEE Computational Intelligence Society at MIT Bengaluru. I ran its one-day AI security workshop on 27 October 2026.",
    more: ["ai-security-workshop", "class-rep", "research-committee"],
  },
  "alumni-relations": {
    name: "Office of Alumni Relations", mark: ["Alumni", "Relations"], art: "mic", photo: "oar-podium.jpg", focus: "32% 30%", cv: "consulting",
    tags: ["Associate", "MIT Bengaluru", "Now"], meta: ["Now", "Associate", "MIT Bengaluru"],
    synopsis: "I\u2019m an associate at the Office of Alumni Relations, MIT Bengaluru.",
    more: ["oar-inaugural", "class-rep", "becon"],
  },
  "research-committee": {
    name: "Student Research Committee", mark: ["Research", "Committee"], art: "papers", cv: "research",
    tags: ["Member", "Research Office", "Now"], meta: ["Now", "Member", "Research Office, MIT Bengaluru"],
    synopsis: "I\u2019m a member of the Student Research Committee at the Research Office, MIT Bengaluru.",
    more: ["690-seats", "the-failure-files", "ieee-cis"],
  },
  "sage": {
    name: "SAGE Ambassador", mark: ["SAGE"], art: "globe", cv: "consulting",
    tags: ["Ambassador", "MIT Bengaluru", "Now"], meta: ["Now", "Ambassador"],
    synopsis: "I\u2019m a SAGE ambassador.",
    more: ["alumni-relations", "class-rep", "literature-society"],
  },

  /* ------------------------------------------------------ previously on */
  "handshake": {
    name: "Handshake AI", mark: ["Hand", "shake", "AI"], art: "checks", cv: "ai-ml",
    tags: ["Fellowship", "AI evaluation", "Remote"], meta: ["Jul to Oct 2026", "Fellowship", "Remote"],
    synopsis: "Wrote adversarial, multi-step tasks across {15+|cv} domains to expose failures in frontier models, checking every answer against primary sources.",
    more: ["personifwy", "bluestock", "cvit"],
  },
  "personifwy": {
    name: "Personifwy", mark: ["Person", "ifwy"], art: "models4", cv: "ai-ml",
    tags: ["AI intern", "TensorFlow", "Remote"], meta: ["Feb to Apr 2026", "AI Intern", "Remote"],
    stat: ["4", "TensorFlow models built", "cv"],
    synopsis: "As an AI intern I built {four|cv} TensorFlow models: text classification, object detection, pet face classification and landmark detection. It followed a two-month AI training programme run by 1Stop with Kshitij, IIT Kharagpur.",
    more: ["cvit", "handshake", "civiclens"],
  },
  "mic-content": {
    name: "MIC Content Team", mark: ["MIC", "Content"], art: "bulb", cv: "consulting",
    tags: ["E-Cell", "Content", "About a year"], meta: ["About one year", "MAHE Innovation Centre (E-Cell)"],
    synopsis: "I was on the content team of the MAHE Innovation Centre, the E-Cell, for about one year.",
    more: ["becon", "festivals", "mimansa"],
  },
  "mimansa": {
    name: "Mimansa", mark: ["Mimansa"], art: "news", cv: "consulting",
    tags: ["Debate club", "Newsletter", "Editor"], meta: ["Newsletter editor", "Debate club"],
    synopsis: "I edited the newsletter of Mimansa, the debate club.",
    more: ["behes-medals", "literature-society", "cerebria"],
  },
  "festivals": {
    name: "Falak, Rubaru, Techsolstice", mark: ["Falak", "Rubaru", "Techsol."], art: "bursts", photo: "falak.jpg", cv: "consulting",
    tags: ["Festivals", "Organising", "Campus"], meta: ["Organising committee"],
    stat: ["3", "festivals on the organising committee"],
    synopsis: "I was on the organising committee of three festivals: Falak, Rubaru and Techsolstice.",
    more: ["becon", "oar-inaugural", "mic-content"],
  },
  "becon": {
    name: "Becon", mark: ["Becon"], art: "stage", photo: "becon-hosting.jpg", cv: "consulting",
    tags: ["Host", "Bengaluru", "On stage"], meta: ["Host", "Bengaluru"],
    synopsis: "I hosted Becon in Bengaluru.",
    more: ["oar-inaugural", "festivals", "behes-medals"],
  },
  "oar-inaugural": {
    name: "OAR Inaugural", mark: ["Opening", "night"], art: "ribbon", photo: "oar-inaugural.jpg", cv: "consulting",
    tags: ["Host", "Alumni Relations", "On stage"], meta: ["Host", "Office of Alumni Relations"],
    synopsis: "I hosted the inaugural event of the Office of Alumni Relations.",
    more: ["alumni-relations", "becon", "festivals"],
  },
  "cerebria": {
    name: "Cerebria", mark: ["Cerebria"], art: "columns", cv: "research",
    tags: ["Founding member", "Editor", "School"], meta: ["School", "Mount Carmel School", "Founding member and editor"],
    synopsis: "At school I was a founding member and editor of Cerebria. I worked on its Political Affairs and Social Issues desk.",
    more: ["commonwealth-essay", "mimansa", "literature-society"],
  },

  /* ---------------------------------------------------------- certified */
  "finlatics": {
    name: "Finlatics", mark: ["Fin", "latics"], art: "tree", cv: "consulting",
    tags: ["Case work", "Analytics", "4 cases"], meta: ["Dec 2025 to Jul 2026", "Business Analytics Program"],
    stat: ["4", "industry cases", "cases"],
    synopsis: "I worked through {four|cases} industry cases in the Finlatics Business Analytics Program: improving margins, sales performance, demand forecasting and pricing.",
    more: ["mckinsey-forward", "semaglutide", "who-governs-deepfakes"],
  },
  "gemini-student": {
    name: "Gemini Certified Student", mark: ["Gemini", "Certified"], art: "seal", cv: "ai-ml",
    tags: ["Certificate", "Google for Education", "Feb 2026"], meta: ["Feb 2026", "Google for Education"],
    synopsis: "I became a Gemini Certified Student with Google for Education in February 2026.",
    more: ["claude-code", "copado", "vibe2ship"],
  },
  "copado": {
    name: "Copado AI", mark: ["Copado", "AI"], art: "loop", cv: "ai-ml",
    tags: ["Certificate", "Copado", "Jul 2026"], meta: ["Jul 2026", "Copado Certified"],
    synopsis: "I became Copado Certified in Copado AI in July 2026.",
    more: ["gemini-student", "claude-code", "bluestock"],
  },
  "claude-code": {
    name: "Claude Code 101", mark: ["Claude", "Code", "101"], art: "terminal", cv: "ai-ml",
    tags: ["Course", "Anthropic", "Coding"], meta: ["Anthropic", "Course"],
    synopsis: "I completed Claude Code 101, a course by Anthropic.",
    more: ["gemini-student", "copado", "civiclens"],
  },
  "ai-buildathon": {
    name: "India AI Impact Buildathon", mark: ["India AI", "Impact"], art: "bricks", cv: "ai-ml",
    tags: ["Buildathon", "HCL GUVI", "Feb 2026"], meta: ["Feb 2026", "HCL GUVI"],
    synopsis: "I took part in the India AI Impact Buildathon by HCL GUVI in February 2026, and hold the certificate of participation.",
    more: ["vibe2ship", "smriti", "civiclens"],
  },
  "vibe2ship": {
    name: "Vibe2Ship", mark: ["Vibe", "2Ship"], art: "ship", cv: "ai-ml",
    tags: ["Hackathon", "Coding Ninjas", "Google for Developers"], meta: ["Coding Ninjas with Google for Developers", "Hackathon"],
    synopsis: "I took part in Vibe2Ship, a hackathon by Coding Ninjas with Google for Developers, and hold the certificate of participation. CivicLens is what I built there.",
    more: ["civiclens", "ai-buildathon", "smriti"],
  },

  /* ------------------------------------------------------ poetry, bonus */
  "a-latitude-of-labour": {
    name: "A Latitude of Labour", mark: ["A Latitude", "of Labour"], art: "latitude", cv: "research",
    tags: ["Poem", "8 stanzas", "1st place"], meta: ["Poem", "1st place, Rhyme and Rhythm, al\u00e8y 2026"],
    stat: ["1st", "Rhyme and Rhythm poetry competition, al\u00e8y 2026", "cv"],
    synopsis: "A poem I wrote about hope, work and the sea. It won first place in the Rhyme and Rhythm competition at al\u00e8y 2026.",
    play: "poem", playLabel: "Read the poem",
    more: ["aley-win", "literature-society", "commonwealth-essay"],
  },
  "off-duty": {
    name: "Off Duty", mark: ["Off", "duty"], art: "latitude", photo: "off-duty.jpg", focus: "50% 62%", cv: "research",
    second: ["off-duty-family.jpg", "Black and white photo of Aryamaan and three family members on stone steps, under hanging vines", "With my family"],
    tags: ["Delhi", "Champaran", "Poetry"], meta: ["Delhi", "Champaran roots"],
    synopsis: "I\u2019m from Delhi, with roots in Champaran. When I\u2019m not working, I write poems and debate.",
    more: ["a-latitude-of-labour", "behes-medals", "literature-society"],
  },

  /* The post-credits scene. It is in no row on purpose. */
  "monte": {
    name: "The Monty Hall Problem", mark: ["Three", "doors"], art: "seats", hidden: true, cv: "quant-finance",
    tags: ["Puzzle", "Probability", "Post-credits"], meta: ["Puzzle", "Probability"], synopsis: "A prize is behind one of three doors. I hid it in the credits.",
    play: "doors", playLabel: "Pick a door", more: [],
  },
};

export const rows = [
  { id: "originals", name: "AU Originals", tint: "#4c5bff", items: ["690-seats", "the-failure-files", "who-governs-deepfakes", "the-taxonomy"], big: true },
  { id: "built", name: "Built by Aryamaan", tint: "#37b19e", items: ["civiclens", "fincalc", "semaglutide", "smriti", "heat-safe"] },
  { id: "continue", name: "Continue watching", tint: "#319cfc", items: ["bluestock", "semester-4", "the-taxonomy"], progress: true },
  { id: "leading", name: "Now leading", tint: "#b6770b", items: ["literature-society", "ieee-cis", "class-rep", "alumni-relations", "research-committee", "sage"] },
  { id: "top10", name: "Top 10 moments", tint: "#e8ff3a", items: ["cvit", "ai-security-workshop", "mckinsey-forward", "aley-win", "class-rep", "rank-217", "delhi-scholarship", "brics-maths", "commonwealth-essay", "behes-medals"], ranked: true },
  { id: "previously", name: "Previously on", tint: "#952d9d", items: ["handshake", "personifwy", "mic-content", "mimansa", "festivals", "becon", "oar-inaugural", "cerebria"] },
  { id: "certified", name: "Certified", tint: "#319cfc", items: ["cvit", "finlatics", "mckinsey-forward", "gemini-student", "copado", "claude-code", "ai-buildathon", "vibe2ship"] },
  { id: "poetry", name: "Poetry", tint: "#37b19e", items: ["a-latitude-of-labour"], feature: "poem" },
  { id: "bonus", name: "Bonus features", tint: "#b6770b", items: ["off-duty"], feature: "photo" },
];

export const featured = ["690-seats", "the-failure-files", "who-governs-deepfakes"];

// Who is watching. The choice picks the billboard, highlights a CV and can change the order:
//   lead    rows that move to the top. The others keep the order above.
//   first   titles that move to the front of a row
export const profiles = [
  { id: "research", name: "Research", cv: "research", billboard: "the-failure-files" },
  { id: "ai", name: "AI and Software", cv: "ai-ml", billboard: "the-failure-files", first: { originals: ["the-failure-files"], built: ["civiclens"] } },
  { id: "quant", name: "Quant and Finance", cv: "quant-finance", billboard: "690-seats", first: { built: ["fincalc", "semaglutide"] } },
  { id: "consulting", name: "Consulting and Strategy", cv: "consulting", billboard: "who-governs-deepfakes", lead: ["originals", "leading", "certified"], first: { certified: ["finlatics", "mckinsey-forward"] } },
  { id: "curious", name: "Just curious", cv: null, billboard: "690-seats", lead: ["bonus", "originals", "poetry"] },
];

/** The rows in the order one profile sees them */
export function rowsFor(id) {
  const { lead = [], first = {} } = profiles.find((x) => x.id === id) ?? {};
  const top = lead.map((r) => rows.find((x) => x.id === r));
  return [...top, ...rows.filter((r) => !top.includes(r))].map((row) => {
    const front = first[row.id];
    return front ? { ...row, items: [...front, ...row.items.filter((i) => !front.includes(i))] } : row;
  });
}
