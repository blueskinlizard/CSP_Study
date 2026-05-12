import { useState, useMemo, useCallback, useEffect, useRef } from "react"

/* ── EMBEDDED AP CSP DATA ─────────────────────────────────────────────────── */
const DATA = {
  title: "AP Computer Science Principles · Complete Study Reference",
  units: [
    {
      unit: 1,
      title: "Creative Development",
      period: "Programming & Collaboration",
      color: "u1",
      themes: ["Collaboration", "Program Design", "Abstraction", "Debugging"],
      people: [
        { name: "Alan Turing", description: "Mathematician who formalized the concept of computation and the algorithm. Designed the theoretical Turing Machine. Broke Nazi Enigma code in WWII.", region: "UK", significance: "Father of computer science; defined what computers can and cannot compute" },
        { name: "Ada Lovelace", description: "Wrote the first algorithm intended for a machine (Babbage's Analytical Engine). Recognized that machines could do more than calculate numbers.", region: "UK", significance: "First computer programmer; introduced the concept of a loop and subroutine" },
        { name: "Grace Hopper", description: "Developed the first compiler (A-0 system). Pioneered COBOL language. Coined the term 'debugging' after finding an actual moth in a computer relay.", region: "USA", significance: "Made programming accessible; concept of compiler changed software development" },
      ],
      events: [
        { name: "Agile Manifesto", date: "2001", description: "Seventeen developers published a manifesto advocating iterative development, collaboration, and adaptability over rigid planning.", significance: "Transformed how software teams work; emphasis on working software over documentation" },
        { name: "Open Source Initiative Founded", date: "1998", description: "Formalized the open source software movement, promoting freely available and modifiable source code.", significance: "Democratized software development; enabled collaborative global coding" },
      ],
      concepts: [
        { name: "Abstraction", definition: "The process of reducing complexity by hiding unnecessary details while keeping essential information. Allows programmers to manage complexity.", exam_relevance: "Core principle tested in every unit — identify what details are hidden and why" },
        { name: "Pseudocode", definition: "An informal, plain-language description of steps in an algorithm. Not tied to any specific programming language.", exam_relevance: "AP exam uses pseudocode; know the College Board's specific pseudocode syntax" },
        { name: "Iterative Development", definition: "A software development process where code is written, tested, and revised in repeated cycles rather than all at once.", exam_relevance: "CB expects you to explain why iteration improves program quality" },
        { name: "Computational Artifact", definition: "Something created using a computer: images, audio, video, programs, or presentations. Must be created by a human, not just generated.", exam_relevance: "Central to the Create Performance Task — your program IS a computational artifact" },
        { name: "Collaboration", definition: "Working with others to develop programs. CB emphasizes pair programming and diverse perspectives produce better solutions.", exam_relevance: "Performance Task requires acknowledging collaboration; describe each person's contribution" },
      ],
    },
    {
      unit: 2,
      title: "Data",
      period: "Data Representation & Analysis",
      color: "u2",
      themes: ["Binary", "Data Compression", "Metadata", "Privacy"],
      people: [
        { name: "Claude Shannon", description: "Father of information theory. Showed that all information can be represented in binary (0s and 1s). Defined the 'bit' as the fundamental unit of information.", region: "USA", significance: "Information theory underpins all digital data representation" },
        { name: "Tim Berners-Lee", description: "Invented the World Wide Web and HTML. Proposed a system of hyperlinks connecting documents across the internet for sharing scientific data.", region: "UK", significance: "Made the internet accessible; web enabled massive data sharing" },
      ],
      events: [
        { name: "First Spreadsheet (VisiCalc)", date: "1979", description: "First personal computer spreadsheet application. Allowed users to organize and analyze data without programming.", significance: "Democratized data analysis; computers became business tools not just scientific ones" },
        { name: "Big Data era begins", date: "2000s", description: "Explosion in data generation from internet, mobile phones, sensors. Traditional databases couldn't handle the volume, velocity, and variety.", significance: "Created need for new data tools and raised privacy concerns that AP CSP addresses" },
      ],
      concepts: [
        { name: "Binary (Base-2)", definition: "Number system using only 0 and 1. All digital data — text, images, sound — is ultimately stored as binary.", exam_relevance: "Must convert binary to decimal and vice versa. Know: 1+2+4+8+16+32+64+128 bit weights" },
        { name: "Lossy vs Lossless Compression", definition: "Lossy compression permanently removes data to shrink file size (JPEG, MP3). Lossless preserves all data and is fully reversible (ZIP, PNG).", exam_relevance: "Know examples of each and when each is appropriate" },
        { name: "Metadata", definition: "Data about data. A photo's metadata includes date taken, GPS location, camera settings — not the image itself.", exam_relevance: "Privacy implications: metadata reveals information you may not intend to share" },
        { name: "Analog vs Digital", definition: "Analog data is continuous (sound waves, temperature). Digital data is discrete samples. Digitizing converts continuous signals to binary values.", exam_relevance: "Understand sampling rate and why higher rates produce better digital audio" },
        { name: "Data Visualization", definition: "Representing data graphically (charts, graphs, maps) to reveal patterns, trends, and outliers not obvious in raw data.", exam_relevance: "Know how visualizations can be misleading (truncated axes, cherry-picked data)" },
        { name: "Hexadecimal", definition: "Base-16 number system using digits 0-9 and A-F. Commonly used to represent colors (#FF5733) and memory addresses.", exam_relevance: "Convert hex to decimal; know RGB color representation" },
      ],
    },
    {
      unit: 3,
      title: "Algorithms & Programming",
      period: "Core Programming Concepts",
      color: "u3",
      themes: ["Variables", "Conditionals", "Loops", "Functions", "Lists"],
      people: [
        { name: "Edsger Dijkstra", description: "Dutch computer scientist who invented the shortest path algorithm (Dijkstra's algorithm). Strong advocate for structured programming and formal methods.", region: "Netherlands", significance: "Dijkstra's algorithm used in GPS navigation and network routing today" },
        { name: "Donald Knuth", description: "Wrote 'The Art of Computer Programming' — definitive multi-volume textbook on algorithms. Created TeX typesetting system. Invented algorithm analysis with Big-O notation.", region: "USA", significance: "Formalized algorithm analysis; foundational to how CS is taught and practiced" },
      ],
      events: [
        { name: "First Sorting Algorithm Patent", date: "1945", description: "John von Neumann described merge sort. Established formal thinking about algorithm efficiency and comparison operations.", significance: "Beginning of algorithm design as a formal discipline" },
        { name: "P vs NP Problem Posed", date: "1971", description: "Stephen Cook formally posed whether problems whose solutions can be quickly verified can also be quickly solved. Remains unsolved.", significance: "Most important open problem in CS — affects cryptography, AI, and optimization" },
      ],
      concepts: [
        { name: "Algorithm", definition: "A finite set of precise instructions to solve a problem or accomplish a task. Must be correct, complete, and eventually terminate.", exam_relevance: "Every program implements an algorithm. CB tests algorithm tracing on exam" },
        { name: "Sequencing, Selection, Iteration", definition: "The three building blocks of all algorithms. Sequencing = steps in order. Selection = if/else decisions. Iteration = loops (repeat until done).", exam_relevance: "AP exam may ask to identify which building block appears in a code segment" },
        { name: "Linear Search", definition: "Checking each element one by one from start to end until target is found or list is exhausted. Works on unsorted lists. O(n) time.", exam_relevance: "Compare with binary search; know when each is appropriate" },
        { name: "Binary Search", definition: "Repeatedly halving a sorted list to find a target. Much faster than linear search — O(log n) time. Requires sorted data.", exam_relevance: "Classic AP exam question: how many steps to search 1024-element list? Answer: 10 (log₂1024=10)" },
        { name: "Heuristic", definition: "An approach that finds a 'good enough' solution when finding the optimal solution is impractical. Sacrifices perfection for speed.", exam_relevance: "Used for intractable problems; know it doesn't guarantee the best answer" },
        { name: "Undecidable Problem", definition: "A problem for which no algorithm can be written to always produce a correct yes/no answer. The halting problem is the classic example.", exam_relevance: "Must know halting problem: no program can determine if another program will halt or loop forever" },
        { name: "Procedure / Function", definition: "A named block of code that performs a specific task. Can accept parameters and return values. Enables abstraction and code reuse.", exam_relevance: "Know how to write and call procedures in CB pseudocode syntax" },
        { name: "List / Array", definition: "An ordered collection of items (elements) stored under a single variable name. Accessed by index (CB pseudocode uses 1-based indexing).", exam_relevance: "CB uses 1-based lists. Know: length, append, remove, insert operations" },
      ],
    },
    {
      unit: 4,
      title: "Computer Systems & Networks",
      period: "Hardware, Internet & Protocols",
      color: "u4",
      themes: ["Internet", "Protocols", "Fault Tolerance", "Security"],
      people: [
        { name: "Vint Cerf & Bob Kahn", description: "Co-invented TCP/IP — the fundamental communication protocols of the internet. Kahn proposed the basic architecture; Cerf worked out the details.", region: "USA", significance: "Without TCP/IP there is no internet. Cerf called 'Father of the Internet'" },
        { name: "Linus Torvalds", description: "Created the Linux kernel in 1991 as a free, open-source operating system. Linux now powers most of the world's servers, Android phones, and supercomputers.", region: "Finland", significance: "Demonstrates power of open source; Linux runs the majority of the internet" },
      ],
      events: [
        { name: "ARPANET First Message", date: "1969", description: "The first message ('lo' — intended 'login' but system crashed) sent between UCLA and Stanford. First node-to-node communication on the predecessor to the internet.", significance: "Birth of the internet; packet switching proved viable" },
        { name: "World Wide Web invented", date: "1989", description: "Tim Berners-Lee proposed the WWW at CERN. HTTP, HTML, and URLs created a user-friendly layer on top of the internet.", significance: "Transformed internet from academic tool to global information system" },
        { name: "SSL/TLS Encryption Adopted", date: "1995", description: "Netscape introduced SSL (Secure Sockets Layer) enabling encrypted web transactions. Made e-commerce possible.", significance: "Foundation of HTTPS; why you can safely enter credit card numbers online" },
      ],
      concepts: [
        { name: "Packet Switching", definition: "Data is broken into small packets that travel independently across a network and are reassembled at destination. Each packet may take a different route.", exam_relevance: "Why the internet is fault-tolerant: packets reroute around failures automatically" },
        { name: "TCP/IP", definition: "Transmission Control Protocol / Internet Protocol. TCP ensures reliable delivery (checks all packets arrived). IP handles addressing and routing.", exam_relevance: "Know the two layers: IP for addressing/routing, TCP for reliable delivery" },
        { name: "DNS (Domain Name System)", definition: "Translates human-readable domain names (google.com) into numeric IP addresses (142.250.80.46). The 'phone book' of the internet.", exam_relevance: "Hierarchy: browser → local DNS → root server → TLD server → authoritative server" },
        { name: "HTTP vs HTTPS", definition: "HTTP (HyperText Transfer Protocol) transfers web data. HTTPS adds encryption via TLS, protecting data in transit from eavesdropping.", exam_relevance: "HTTPS essential for privacy and security; know what encryption protects (data in transit)" },
        { name: "Bandwidth vs Latency", definition: "Bandwidth is how much data can be sent per second (pipe width). Latency is the delay before data starts arriving (pipe length).", exam_relevance: "High bandwidth doesn't fix high latency; video calls need low latency, backups need high bandwidth" },
        { name: "Redundancy & Fault Tolerance", definition: "Having multiple paths and backup systems so that failure of one component doesn't cause total failure. The internet was designed to survive nuclear attack.", exam_relevance: "CB loves this: why does packet switching make the internet fault tolerant?" },
        { name: "Encryption", definition: "Transforming data into an unreadable form using a key. Only parties with the correct key can decrypt and read the data.", exam_relevance: "Symmetric encryption (same key). Asymmetric/public-key (different keys for encrypt/decrypt)" },
        { name: "Moore's Law", definition: "Observation by Gordon Moore (1965) that the number of transistors on a chip doubles approximately every two years, roughly doubling computing power.", exam_relevance: "Explains exponential growth in computing; now slowing as physical limits approached" },
      ],
    },
    {
      unit: 5,
      title: "Impact of Computing",
      period: "Society, Ethics & Privacy",
      color: "u5",
      themes: ["Privacy", "Cybersecurity", "Digital Divide", "Bias", "Innovation"],
      people: [
        { name: "Edward Snowden", description: "NSA contractor who leaked classified surveillance programs in 2013 revealing mass collection of phone and internet data by the US government.", region: "USA", significance: "Sparked global debate about government surveillance vs privacy; directly relevant to AP CSP privacy unit" },
        { name: "Shoshana Zuboff", description: "Harvard professor who coined 'surveillance capitalism' — the business model of collecting personal data to predict and influence behavior for profit.", region: "USA", significance: "Framework for understanding how tech companies monetize user data" },
      ],
      events: [
        { name: "GDPR Enacted", date: "2018", description: "EU's General Data Protection Regulation. Gives Europeans right to access, correct, and delete their personal data. Fines up to 4% of global revenue for violations.", significance: "Most significant data privacy law; influenced California's CCPA and global privacy norms" },
        { name: "Cambridge Analytica Scandal", date: "2018", description: "Facebook data of 87 million users harvested without consent and used for political targeting. Exposed risks of third-party data access.", significance: "Highlighted how personal data collected for one purpose can be misused" },
        { name: "First Ransomware Attack", date: "1989", description: "AIDS Trojan — first ransomware — distributed via floppy disks. Demanded $189 payment to unlock files.", significance: "Origin of ransomware; modern ransomware now costs billions globally" },
      ],
      concepts: [
        { name: "Personally Identifiable Information (PII)", definition: "Data that can identify a specific individual: name, SSN, email, location, biometrics. Protected by privacy laws.", exam_relevance: "Know what counts as PII; understand risks of PII collection and breach" },
        { name: "Digital Divide", definition: "The gap between those with access to digital technology and those without. Affects education, employment, and civic participation.", exam_relevance: "CB asks about causes (income, geography, age) and consequences of the digital divide" },
        { name: "Algorithmic Bias", definition: "When an algorithm produces systematically unfair outcomes for certain groups, often because training data reflected historical biases.", exam_relevance: "Know examples: facial recognition less accurate for darker skin; hiring algorithms discriminating by gender" },
        { name: "Creative Commons License", definition: "Flexible copyright licenses allowing creators to share work with specific permissions: allow commercial use, require attribution, allow modification.", exam_relevance: "Know CC license types; when creating artifacts know copyright vs Creative Commons vs public domain" },
        { name: "Crowdsourcing", definition: "Obtaining input, data, or work from a large group of people, often the internet-connected public. Wikipedia and Waze are examples.", exam_relevance: "Benefits (diverse input, scale) and risks (inaccuracy, manipulation)" },
        { name: "Phishing", definition: "Social engineering attack where attackers impersonate trusted entities via email/websites to steal credentials or install malware.", exam_relevance: "Most common cybersecurity threat; technical defenses can't fully stop social engineering" },
        { name: "Malware Types", definition: "Virus (attaches to files), Worm (self-replicates across network), Ransomware (encrypts data for ransom), Spyware (secretly collects data), Trojan (disguised as legitimate software).", exam_relevance: "Know each type and how they spread; know difference between virus (needs host) and worm (self-replicating)" },
        { name: "Net Neutrality", definition: "Principle that internet service providers must treat all internet traffic equally, not favoring or blocking specific content or services.", exam_relevance: "Policy debate: CB may ask about arguments for and against net neutrality" },
      ],
    },
  ],
  bigIdeas: [
    { id: "creative_dev", name: "Creative Development", unit: 1, icon: "⌘" },
    { id: "data", name: "Data & Analysis", unit: 2, icon: "◈" },
    { id: "algorithms", name: "Algorithms & Programming", unit: 3, icon: "{}"},
    { id: "systems", name: "Systems & Networks", unit: 4, icon: "⊹" },
    { id: "impact", name: "Impact of Computing", unit: 5, icon: "⚡" },
  ],
  writingPrompts: [
    {
      id: "create_pt",
      label: "Create Performance Task",
      type: "pt",
      desc: "Describe your program's purpose and what it does",
      prompt: "Describe the overall purpose of your program, its function, and the input and output.",
      rubric: ["Describes purpose clearly", "Explains what program does", "Identifies inputs and outputs", "Does NOT say 'my program'"],
      tip: "Avoid first person. Say 'The program...' not 'My program...'"
    },
    {
      id: "data_abstraction",
      label: "Data Abstraction Written Response",
      type: "pt",
      desc: "Explain how a list manages complexity in your program",
      prompt: "Identify the name of the list and describe how the data stored in the list represents a collection of data that is used to manage complexity in the program.",
      rubric: ["Names the list variable", "Explains what data the list stores", "Explains how it manages complexity", "Would be harder without the list"],
      tip: "Name the specific variable. Explain WHY a list was needed over individual variables."
    },
    {
      id: "impact_prompt",
      label: "Computing Impact FRQ",
      type: "frq",
      desc: "Analyze a beneficial and harmful effect of a computing innovation",
      prompt: "Describe one beneficial and one harmful effect of a computing innovation of your choice. Explain how the innovation has both helped and harmed society.",
      rubric: ["Names a specific innovation", "Beneficial effect is specific and explained", "Harmful effect is specific and explained", "Both effects are plausible and not the same category"],
      tip: "Be specific. 'GPS helps people navigate' is weak. 'GPS enables real-time traffic rerouting, reducing commute times by an average of 20%' is strong."
    },
    {
      id: "algo_frq",
      label: "Algorithm Design FRQ",
      type: "frq",
      desc: "Trace or complete an algorithm in pseudocode",
      prompt: "Write a procedure called findMax that takes a list of numbers and returns the largest value. Show your work in pseudocode.",
      rubric: ["Uses a variable to track current max", "Iterates through all elements", "Compares each element to current max", "Returns the correct value"],
      tip: "Start with a base case. Set max = first element, then loop from index 2 onward comparing."
    },
  ]
}

/* ── HELPERS ────────────────────────────────────────────────────────────────── */
const COLORS = { u1: "#6366f1", u2: "#0ea5e9", u3: "#10b981", u4: "#f59e0b", u5: "#ec4899" }
const LIGHT_COLORS = { u1: "rgba(99,102,241,0.12)", u2: "rgba(14,165,233,0.12)", u3: "rgba(16,185,129,0.12)", u4: "rgba(245,158,11,0.12)", u5: "rgba(236,72,153,0.12)" }

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/* ── QUIZ GENERATOR ─────────────────────────────────────────────────────────── */
function generateQuestions(data, unitFilter) {
  const units = unitFilter === "all" ? data.units : data.units.filter(u => u.unit === unitFilter)
  const qs = []

  units.forEach(unit => {
    unit.people.forEach(p => {
      const wrongPeople = units.flatMap(u => u.people).filter(x => x.name !== p.name)
      if (wrongPeople.length >= 3) {
        qs.push({ kind: "mcq", unit: unit.unit, type: "person", question: `Which person is described: "${p.description.slice(0, 110)}..."`, correct: p.name, options: shuffle([p.name, ...shuffle(wrongPeople).slice(0, 3).map(w => w.name)]), explanation: `${p.name} — ${p.significance}` })
      }
    })
    unit.concepts.forEach(c => {
      const wrongCons = units.flatMap(u => u.concepts).filter(x => x.name !== c.name)
      if (wrongCons.length >= 3) {
        qs.push({ kind: "mcq", unit: unit.unit, type: "concept", question: `Which concept is defined as: "${c.definition.slice(0, 140)}..."`, correct: c.name, options: shuffle([c.name, ...shuffle(wrongCons).slice(0, 3).map(w => w.name)]), explanation: `${c.name}: ${c.exam_relevance}` })
        qs.push({ kind: "frq", unit: unit.unit, type: "concept", question: `Explain the concept and its AP exam relevance:\n"${c.definition}"`, acceptTerms: [c.name.toLowerCase()], modelAnswer: c.name, hint: `Exam note: ${c.exam_relevance}`, explanation: `${c.name}: ${c.exam_relevance}` })
      }
    })
    unit.events.forEach(e => {
      const wrongEvs = units.flatMap(u => u.events).filter(x => x.name !== e.name)
      if (wrongEvs.length >= 3) {
        qs.push({ kind: "mcq", unit: unit.unit, type: "event", question: `What was the significance of: ${e.name}?`, correct: e.significance, options: shuffle([e.significance, ...shuffle(wrongEvs).slice(0, 3).map(w => w.significance)]), explanation: `${e.name} (${e.date}): ${e.description}` })
      }
    })
  })

  const mcqs = shuffle(qs.filter(q => q.kind === "mcq")).slice(0, 10)
  const frqs = shuffle(qs.filter(q => q.kind === "frq")).slice(0, 10)
  const mixed = []
  for (let i = 0; i < 10; i++) { if (mcqs[i]) mixed.push(mcqs[i]); if (frqs[i]) mixed.push(frqs[i]) }
  return mixed.slice(0, 20)
}

/* ── STYLES ─────────────────────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Syne:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --bg2: #12121a;
    --bg3: #1a1a25;
    --border: rgba(255,255,255,0.07);
    --border2: rgba(255,255,255,0.14);
    --text: #e8e8f0;
    --text2: #9494b0;
    --text3: #5a5a78;
    --accent: #6366f1;
    --accent-glow: rgba(99,102,241,0.3);
    --green: #10b981;
    --red: #ef4444;
    --yellow: #f59e0b;
  }

  body { background: var(--bg); color: var(--text); font-family: 'Inter', sans-serif; }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* NAV */
  .nav {
    background: rgba(10,10,15,0.95);
    border-bottom: 1px solid var(--border);
    backdrop-filter: blur(12px);
    padding: 0 1.5rem;
    height: 52px;
    display: flex;
    align-items: center;
    gap: 1.5rem;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .nav-brand {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    cursor: pointer;
    flex-shrink: 0;
  }

  .nav-logo {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--accent);
    background: var(--accent-glow);
    border: 1px solid var(--accent);
    padding: 0.2rem 0.45rem;
    border-radius: 4px;
    letter-spacing: 0.05em;
  }

  .nav-title {
    font-family: 'Syne', sans-serif;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--text);
  }

  .nav-links {
    display: flex;
    gap: 0.25rem;
    margin-left: auto;
  }

  .nav-link {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 4px;
    padding: 0.35rem 0.7rem;
    cursor: pointer;
    color: var(--text3);
    transition: all 0.15s;
  }
  .nav-link:hover { color: var(--text2); border-color: var(--border); }
  .nav-link.active { color: var(--accent); border-color: var(--accent); background: var(--accent-glow); }

  /* SHARED */
  .btn {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    border-radius: 4px;
    padding: 0.5rem 1rem;
    cursor: pointer;
    border: 1px solid transparent;
    transition: all 0.15s;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  .btn-primary { background: var(--accent); color: white; border-color: var(--accent); }
  .btn-primary:hover { background: #4f52d9; }
  .btn-outline { background: transparent; color: var(--text); border-color: var(--border2); }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }
  .btn-ghost { background: transparent; color: var(--text2); border-color: transparent; }
  .btn-ghost:hover { background: var(--bg3); color: var(--text); }
  .btn:disabled { opacity: 0.35; cursor: not-allowed; }

  select {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    background: var(--bg3);
    border: 1px solid var(--border2);
    border-radius: 4px;
    color: var(--text);
    padding: 0.45rem 0.75rem;
    cursor: pointer;
    outline: none;
  }

  textarea {
    font-family: 'Inter', sans-serif;
    font-size: 0.9rem;
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: 4px;
    color: var(--text);
    line-height: 1.7;
    outline: none;
    resize: vertical;
    transition: border-color 0.15s;
  }
  textarea:focus { border-color: var(--accent); }

  .tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 0.15rem 0.45rem;
    border-radius: 3px;
    border: 1px solid;
    display: inline-flex;
    align-items: center;
  }

  .mono { font-family: 'JetBrains Mono', monospace; }
  .serif { font-family: 'Syne', sans-serif; }

  /* ── HOME ── */
  .home { max-width: 1100px; margin: 0 auto; padding: 3rem 2rem 4rem; }

  .hero {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 3rem;
    align-items: center;
    border-bottom: 1px solid var(--border);
    padding-bottom: 3rem;
    margin-bottom: 3rem;
  }

  .hero-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.65rem;
    color: var(--accent);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-bottom: 1rem;
  }

  .hero-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(3rem, 6vw, 5rem);
    font-weight: 800;
    line-height: 1;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #e8e8f0 0%, #6366f1 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-sub { color: var(--text2); font-size: 0.9rem; line-height: 1.6; }

  .quick-start { display: flex; flex-direction: column; gap: 0.6rem; min-width: 210px; }
  .qs-label { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: var(--text3); letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 0.25rem; }
  .big-btn { width: 100%; justify-content: flex-start; }

  .section-label { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: var(--text3); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 1.5rem; }

  .unit-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 3rem; }
  
  .unit-card {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    transition: border-color 0.15s, transform 0.15s;
    position: relative;
    overflow: hidden;
  }
  .unit-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--unit-color);
  }
  .unit-card:hover { border-color: var(--border2); transform: translateY(-2px); }

  .unit-num { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: var(--text3); letter-spacing: 0.1em; }
  .unit-title { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; line-height: 1.3; }
  .unit-count { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: var(--text3); }

  .unit-themes { display: flex; flex-wrap: wrap; gap: 0.3rem; }
  .unit-theme {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.58rem;
    color: var(--unit-color);
    border: 1px solid var(--unit-color-faint);
    background: var(--unit-color-faint);
    padding: 0.1rem 0.4rem;
    border-radius: 2px;
  }

  .unit-actions { display: flex; gap: 0.3rem; margin-top: 0.25rem; }

  .mode-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
  .mode-card {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 1.5rem 1.25rem;
    cursor: pointer;
    transition: all 0.15s;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .mode-card:hover { border-color: var(--accent); background: var(--bg3); }
  .mode-icon { font-size: 1.5rem; }
  .mode-name { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; }
  .mode-desc { font-size: 0.8rem; color: var(--text2); line-height: 1.5; }

  /* ── FLASHCARDS ── */
  .flashcards-page { max-width: 800px; margin: 0 auto; padding: 2rem; }

  .fc-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1rem;
    flex-wrap: wrap;
  }
  .fc-filters { display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center; }
  .fc-counter { display: flex; gap: 1rem; align-items: center; font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; }

  .progress-bar { height: 2px; background: var(--border); border-radius: 1px; margin-bottom: 2.5rem; overflow: hidden; }
  .progress-fill { height: 100%; background: var(--accent); border-radius: 1px; transition: width 0.3s ease; }

  .card-area { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
  .nav-btn { flex-shrink: 0; font-size: 1.2rem !important; padding: 1rem 0.8rem !important; }
  .nav-btn:disabled { opacity: 0.2; cursor: not-allowed; }

  .flip-card { flex: 1; perspective: 1200px; cursor: pointer; min-height: 320px; }
  .flip-inner {
    position: relative; width: 100%; min-height: 320px;
    transform-style: preserve-3d;
    transition: transform 0.5s cubic-bezier(0.4,0,0.2,1);
  }
  .flip-card.flipped .flip-inner { transform: rotateY(180deg); }

  .flip-front, .flip-back {
    position: absolute; inset: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .flip-back { transform: rotateY(180deg); background: var(--bg3); border-color: var(--border2); }

  .card-unit-tag { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.7; }
  .card-term { font-family: 'Syne', sans-serif; font-size: clamp(1.4rem, 4vw, 2rem); font-weight: 800; line-height: 1.2; margin-top: 0.5rem; }
  .card-sub { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; color: var(--text2); }
  .tap-hint { margin-top: auto; font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: var(--text3); letter-spacing: 0.12em; text-transform: uppercase; }
  .card-def { font-size: 0.95rem; line-height: 1.7; flex: 1; }
  .sig-box { border-top: 1px solid var(--border); padding-top: 0.75rem; display: flex; flex-direction: column; gap: 0.3rem; }
  .sig-label { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: var(--accent); letter-spacing: 0.12em; text-transform: uppercase; }
  .sig-text { font-size: 0.82rem; color: var(--text2); line-height: 1.6; font-style: italic; }

  .mark-btns { display: flex; gap: 1rem; justify-content: center; margin-bottom: 2rem; }
  .mark-learn { background: transparent; color: var(--red); border: 1px solid var(--red); opacity: 0.7; }
  .mark-learn:hover { opacity: 1; background: rgba(239,68,68,0.1); }
  .mark-learn.mark-active { opacity: 1; background: rgba(239,68,68,0.15); }
  .mark-know { background: transparent; color: var(--green); border: 1px solid var(--green); opacity: 0.7; }
  .mark-know:hover { opacity: 1; background: rgba(16,185,129,0.1); }
  .mark-know.mark-active { opacity: 1; background: rgba(16,185,129,0.15); }

  .done-box { text-align: center; padding: 2rem; border: 1px solid var(--border); border-radius: 6px; background: var(--bg2); }

  /* ── QUIZ ── */
  .quiz-start { max-width: 480px; margin: 8rem auto; text-align: center; padding: 2rem; }
  .quiz-start h1 { font-family: 'Syne', sans-serif; font-size: 2.5rem; font-weight: 800; margin-bottom: 0.5rem; }
  .quiz-start p { color: var(--text2); font-size: 0.9rem; margin-bottom: 2rem; }
  .quiz-start-controls { display: flex; flex-direction: column; gap: 1rem; align-items: center; }

  .quiz-page { max-width: 720px; margin: 0 auto; padding: 2rem; }
  .quiz-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
  .q-num { font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: var(--text2); flex-shrink: 0; }
  .score-small { font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: var(--accent); flex-shrink: 0; }
  .timer-bar { flex: 1; height: 4px; background: var(--border); border-radius: 2px; overflow: hidden; }
  .timer-fill { height: 100%; border-radius: 2px; transition: width 1s linear, background 0.3s; }
  .timer { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: var(--text2); flex-shrink: 0; width: 2.5rem; text-align: right; }
  .timer-red { color: var(--red) !important; }

  .question-box { background: var(--bg2); border: 1px solid var(--border); border-radius: 6px; padding: 1.75rem; margin-bottom: 1.25rem; }
  .question-text { font-family: 'Syne', sans-serif; font-size: 1.1rem; line-height: 1.6; font-weight: 400; }

  .options { display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.25rem; }
  .option {
    display: flex; align-items: flex-start; gap: 0.75rem;
    text-align: left;
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 0.9rem 1rem;
    cursor: pointer;
    transition: all 0.15s;
    color: var(--text);
    font-family: 'Inter', sans-serif;
    font-size: 0.9rem;
    line-height: 1.5;
    width: 100%;
  }
  .option:hover:not(:disabled) { border-color: var(--accent); background: var(--bg3); }
  .opt-letter { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: var(--text3); flex-shrink: 0; margin-top: 0.15rem; }
  .opt-correct { background: rgba(16,185,129,0.12) !important; border-color: var(--green) !important; }
  .opt-wrong { background: rgba(239,68,68,0.12) !important; border-color: var(--red) !important; color: var(--text2) !important; }
  .opt-dimmed { opacity: 0.4; }

  .frq-area { display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.25rem; }
  .hint-btn { font-size: 0.65rem !important; padding: 0.25rem 0.5rem !important; align-self: flex-start; color: var(--text3) !important; }
  .hint-text { font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: var(--text2); background: var(--bg3); border-left: 2px solid var(--border2); padding: 0.6rem 0.9rem; border-radius: 0 3px 3px 0; line-height: 1.6; }
  .frq-textarea { width: 100%; min-height: 110px; padding: 0.9rem 1rem; }
  .frq-feedback { padding: 0.75rem 1rem; border-radius: 4px; border: 1px solid; display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; }
  .frq-correct { background: rgba(16,185,129,0.1); border-color: var(--green) !important; }
  .frq-wrong { background: rgba(239,68,68,0.08); border-color: var(--red) !important; }

  .explanation { background: var(--bg3); border: 1px solid var(--border2); border-left: 3px solid var(--accent); border-radius: 4px; padding: 1.25rem; }
  .exp-label { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: var(--accent); letter-spacing: 0.12em; text-transform: uppercase; }
  .exp-text { font-size: 0.88rem; color: var(--text2); line-height: 1.6; margin-top: 0.4rem; }

  .quiz-results { max-width: 680px; margin: 4rem auto; padding: 2rem; text-align: center; }
  .score-circle { display: inline-flex; align-items: center; gap: 0.2rem; background: var(--bg2); border: 2px solid var(--accent); border-radius: 50%; width: 130px; height: 130px; justify-content: center; margin-bottom: 1.5rem; }
  .score-num { font-family: 'Syne', sans-serif; font-size: 3rem; font-weight: 900; color: var(--accent); }
  .score-den { font-family: 'JetBrains Mono', monospace; font-size: 1rem; color: var(--text2); }
  .wrong-list { text-align: left; margin-top: 2rem; display: flex; flex-direction: column; gap: 1rem; }
  .wrong-item { background: var(--bg2); border: 1px solid var(--border); border-radius: 4px; padding: 1rem; display: flex; flex-direction: column; gap: 0.3rem; }
  .wrong-q { font-size: 0.85rem; line-height: 1.5; margin-bottom: 0.3rem; }
  .wrong-correct { font-size: 0.8rem; }
  .wrong-exp { font-size: 0.78rem; color: var(--text3); font-style: italic; margin-top: 0.25rem; }

  /* ── REFERENCE ── */
  .ref-page { display: grid; grid-template-columns: 240px 1fr; min-height: calc(100vh - 52px); }
  .ref-sidebar { background: var(--bg2); border-right: 1px solid var(--border); padding: 1.5rem 1rem; position: sticky; top: 52px; height: calc(100vh - 52px); overflow-y: auto; display: flex; flex-direction: column; gap: 0.25rem; }
  .ref-side-unit { padding: 0.6rem 0.75rem; border-radius: 4px; cursor: pointer; border: 1px solid transparent; transition: all 0.15s; display: flex; align-items: center; gap: 0.6rem; }
  .ref-side-unit:hover { background: var(--bg3); }
  .ref-side-unit.active { border-color: var(--accent); background: var(--accent-glow); }
  .ref-side-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .ref-side-title { font-size: 0.78rem; color: var(--text2); line-height: 1.3; }

  .ref-content { padding: 2rem; overflow-y: auto; }
  .ref-unit-header { margin-bottom: 2rem; }
  .ref-unit-num { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: var(--text3); letter-spacing: 0.12em; margin-bottom: 0.4rem; }
  .ref-unit-title { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 800; margin-bottom: 0.75rem; }

  .ref-section { margin-bottom: 2.5rem; }
  .ref-section-title { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: var(--text3); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border); }

  .concept-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; }
  .concept-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 5px; padding: 1rem; display: flex; flex-direction: column; gap: 0.4rem; }
  .concept-name { font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 700; }
  .concept-def { font-size: 0.82rem; color: var(--text2); line-height: 1.6; }
  .concept-exam { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: var(--accent); line-height: 1.5; margin-top: 0.25rem; }

  .people-list { display: flex; flex-direction: column; gap: 0.75rem; }
  .person-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 5px; padding: 1rem; display: flex; flex-direction: column; gap: 0.3rem; }
  .person-name { font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 700; }
  .person-region { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: var(--text3); }
  .person-desc { font-size: 0.82rem; color: var(--text2); line-height: 1.6; }
  .person-sig { font-family: 'JetBrains Mono', monospace; font-size: 0.68rem; color: var(--accent); line-height: 1.5; margin-top: 0.15rem; }

  .events-list { display: flex; flex-direction: column; gap: 0.75rem; }
  .event-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 5px; padding: 1rem; display: flex; flex-direction: column; gap: 0.3rem; }
  .event-header { display: flex; align-items: center; gap: 0.6rem; }
  .event-name { font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 700; }
  .event-date { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: var(--yellow); }
  .event-desc { font-size: 0.82rem; color: var(--text2); line-height: 1.6; }
  .event-sig { font-family: 'JetBrains Mono', monospace; font-size: 0.68rem; color: var(--green); line-height: 1.5; margin-top: 0.15rem; }

  /* ── WRITING COACH ── */
  .writing-page { display: grid; grid-template-columns: 260px 1fr; min-height: calc(100vh - 52px); }
  .writing-sidebar { background: var(--bg2); border-right: 1px solid var(--border); padding: 1.5rem; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; position: sticky; top: 52px; height: calc(100vh - 52px); }
  .writing-sidebar h3 { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; }
  .prompt-btn { display: flex; flex-direction: column; gap: 0.15rem; text-align: left; background: transparent; border: 1px solid var(--border); border-radius: 4px; padding: 0.65rem 0.75rem; cursor: pointer; color: var(--text); transition: all 0.15s; width: 100%; }
  .prompt-btn:hover { border-color: var(--border2); background: var(--bg3); }
  .prompt-btn.active { border-color: var(--accent); background: var(--accent-glow); }
  .prompt-btn-label { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; font-weight: 700; color: var(--accent); }
  .prompt-btn-desc { font-size: 0.75rem; color: var(--text2); line-height: 1.4; }

  .writing-main { padding: 2rem; display: flex; flex-direction: column; gap: 1.5rem; }

  .prompt-box { background: var(--bg3); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 4px; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; }
  .prompt-type-tag { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; }
  .prompt-q { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 600; line-height: 1.6; }
  .prompt-tip { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; color: var(--text2); border-top: 1px solid var(--border); padding-top: 0.6rem; }

  .rubric-box { background: var(--bg2); border: 1px solid var(--border); border-radius: 4px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }
  .rubric-title { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: var(--text3); letter-spacing: 0.12em; text-transform: uppercase; }
  .rubric-item { display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.82rem; color: var(--text2); line-height: 1.5; }
  .rubric-check { color: var(--text3); flex-shrink: 0; font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; }
  .rubric-check.checked { color: var(--green); }

  .editor-area { display: flex; flex-direction: column; gap: 0.4rem; }
  .editor-header { display: flex; justify-content: space-between; align-items: center; }
  .word-count { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: var(--text2); }
  .editor-textarea { width: 100%; min-height: 220px; padding: 1rem; }
  .editor-actions { display: flex; gap: 0.75rem; align-items: center; }

  .feedback-box { background: var(--bg3); border: 1px solid var(--border2); border-radius: 6px; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; }
  .feedback-header { display: flex; align-items: center; gap: 0.6rem; }
  .feedback-title { font-family: 'Syne', sans-serif; font-size: 0.9rem; font-weight: 700; }
  .feedback-body { font-size: 0.88rem; color: var(--text2); line-height: 1.7; white-space: pre-wrap; }
  .feedback-loading { display: flex; align-items: center; gap: 0.75rem; color: var(--text3); font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; }
  .loading-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: pulse 1.2s infinite; }
  .loading-dot:nth-child(2) { animation-delay: 0.2s; }
  .loading-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes pulse { 0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1); } }
`

/* ── COMPONENTS ─────────────────────────────────────────────────────────────── */

function UnitDot({ unit, size = 10 }) {
  return <span style={{ display: "inline-block", width: size, height: size, borderRadius: "50%", background: COLORS[`u${unit}`], flexShrink: 0 }} />
}

/* ── HOME ── */
function Home({ navigate }) {
  const totalCards = DATA.units.reduce((s, u) => s + u.people.length + u.events.length + u.concepts.length, 0)
  return (
    <div className="home">
      <header className="hero">
        <div>
          <p className="hero-label">AP Computer Science Principles · Units 1–5</p>
          <h1 className="hero-title">Cram<br />Smarter.</h1>
          <p className="hero-sub">{DATA.units.length} units · {totalCards} terms · Performance Task prep · AI writing feedback</p>
        </div>
        <div className="quick-start">
          <p className="qs-label">Quick Start</p>
          <button className="btn btn-primary big-btn" onClick={() => navigate("flashcards")}>⧉ Flashcards</button>
          <button className="btn btn-outline big-btn" onClick={() => navigate("quiz")}>◈ Practice Quiz</button>
          <button className="btn btn-outline big-btn" onClick={() => navigate("writing")}>✍ Writing Coach</button>
          <button className="btn btn-outline big-btn" onClick={() => navigate("reference")}>◻ Reference</button>
        </div>
      </header>

      <section style={{ marginBottom: "3rem" }}>
        <h2 className="section-label">// Units</h2>
        <div className="unit-grid">
          {DATA.units.map(unit => (
            <div key={unit.unit} className="unit-card" style={{ "--unit-color": COLORS[`u${unit.unit}`], "--unit-color-faint": LIGHT_COLORS[`u${unit.unit}`] }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <UnitDot unit={unit.unit} />
                <span className="unit-num mono">Unit {unit.unit}</span>
                <span className="mono" style={{ fontSize: "0.6rem", color: "var(--text3)", marginLeft: "auto" }}>{unit.period}</span>
              </div>
              <h3 className="unit-title">{unit.title}</h3>
              <span className="unit-count mono">{unit.people.length}p · {unit.events.length}e · {unit.concepts.length}c</span>
              <div className="unit-themes">
                {unit.themes.slice(0, 3).map(t => <span key={t} className="unit-theme">{t}</span>)}
              </div>
              <div className="unit-actions">
                <button className="btn btn-ghost" style={{ fontSize: "0.65rem" }} onClick={() => navigate("flashcards", { defaultUnit: unit.unit })}>Cards →</button>
                <button className="btn btn-ghost" style={{ fontSize: "0.65rem" }} onClick={() => navigate("quiz", { defaultUnit: unit.unit })}>Quiz →</button>
                <button className="btn btn-ghost" style={{ fontSize: "0.65rem" }} onClick={() => navigate("reference", { defaultUnit: unit.unit })}>Ref →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-label">// Study Modes</h2>
        <div className="mode-grid">
          {[
            { id: "flashcards", icon: "⧉", name: "Flashcards", desc: "Flip through people, events, and concepts. Track what you know." },
            { id: "quiz", icon: "◈", name: "Practice Quiz", desc: "Timed AP-style MCQ and FRQ questions with instant scoring." },
            { id: "reference", icon: "◻", name: "Reference", desc: "Browse all content by unit: concepts, people, and events." },
            { id: "writing", icon: "✍", name: "Writing Coach", desc: "Practice Create PT and FRQ responses with AI feedback." },
          ].map(m => (
            <div key={m.id} className="mode-card" onClick={() => navigate(m.id)}>
              <span className="mode-icon">{m.icon}</span>
              <h3 className="mode-name serif">{m.name}</h3>
              <p className="mode-desc">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ── FLASHCARDS ── */
function buildCards(unitFilter, typeFilter) {
  let cards = []
  DATA.units.forEach(unit => {
    if (unitFilter !== "all" && unit.unit !== unitFilter) return
    const color = unit.color
    if (typeFilter === "all" || typeFilter === "people") {
      unit.people.forEach(p => cards.push({ type: "person", unit: unit.unit, unitTitle: unit.title, color, front: p.name, frontSub: `${unit.title} · Person`, back: p.description, backSub: p.significance, region: p.region }))
    }
    if (typeFilter === "all" || typeFilter === "events") {
      unit.events.forEach(e => cards.push({ type: "event", unit: unit.unit, unitTitle: unit.title, color, front: e.name, frontSub: `${unit.title} · Event · ${e.date}`, back: e.description, backSub: e.significance }))
    }
    if (typeFilter === "all" || typeFilter === "concepts") {
      unit.concepts.forEach(c => cards.push({ type: "concept", unit: unit.unit, unitTitle: unit.title, color, front: c.name, frontSub: `${unit.title} · Concept`, back: c.definition, backSub: c.exam_relevance }))
    }
  })
  return cards
}

function Flashcards({ navigate, defaultUnit }) {
  const [unitFilter, setUnitFilter] = useState(defaultUnit || "all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [shuffled, setShuffled] = useState(false)
  const [idx, setIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState(new Set())
  const [unknown, setUnknown] = useState(new Set())

  const allCards = useMemo(() => buildCards(unitFilter, typeFilter), [unitFilter, typeFilter])
  const cards = useMemo(() => shuffled ? shuffle(allCards) : allCards, [allCards, shuffled])
  const reset = useCallback(() => { setIdx(0); setFlipped(false); setKnown(new Set()); setUnknown(new Set()) }, [])
  const card = cards[idx]
  const progress = cards.length ? (idx / cards.length) * 100 : 0
  const go = dir => { setFlipped(false); setTimeout(() => setIdx(i => Math.max(0, Math.min(cards.length - 1, i + dir))), 80) }
  const mark = status => {
    const key = `${card.unit}-${card.front}`
    setKnown(s => { const n = new Set(s); status === "know" ? n.add(key) : n.delete(key); return n })
    setUnknown(s => { const n = new Set(s); status === "learn" ? n.add(key) : n.delete(key); return n })
    go(1)
  }

  if (!cards.length) return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "50vh" }}><p className="mono" style={{ color: "var(--text2)" }}>No cards match filters.</p></div>

  const cardKey = `${card.unit}-${card.front}`
  const accentColor = COLORS[`u${card.unit}`]

  return (
    <div className="flashcards-page">
      <div className="fc-controls">
        <div className="fc-filters">
          <select value={unitFilter} onChange={e => { setUnitFilter(e.target.value === "all" ? "all" : +e.target.value); reset() }}>
            <option value="all">All Units</option>
            {DATA.units.map(u => <option key={u.unit} value={u.unit}>Unit {u.unit}: {u.title}</option>)}
          </select>
          <select value={typeFilter} onChange={e => { setTypeFilter(e.target.value); reset() }}>
            <option value="all">All Types</option>
            <option value="people">People</option>
            <option value="events">Events</option>
            <option value="concepts">Concepts</option>
          </select>
          <button className={`btn btn-outline ${shuffled ? "btn-primary" : ""}`} onClick={() => { setShuffled(s => !s); reset() }}>⇌ {shuffled ? "Shuffled" : "Shuffle"}</button>
          <button className="btn btn-ghost" onClick={reset}>↺ Restart</button>
        </div>
        <div className="fc-counter">
          <span style={{ color: "var(--text2)" }}>{idx + 1} / {cards.length}</span>
          <span style={{ color: "var(--green)" }}>✓ {known.size}</span>
          <span style={{ color: "var(--red)" }}>✗ {unknown.size}</span>
        </div>
      </div>

      <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>

      <div className="card-area">
        <button className="btn btn-ghost nav-btn" onClick={() => go(-1)} disabled={idx === 0}>←</button>
        <div className={`flip-card ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(f => !f)}>
          <div className="flip-inner">
            <div className="flip-front">
              <div className="card-unit-tag mono" style={{ color: accentColor }}>Unit {card.unit}: {card.unitTitle}</div>
              <span className="tag" style={{ color: accentColor, borderColor: accentColor, fontSize: "0.6rem" }}>{card.type}</span>
              <h2 className="card-term serif">{card.front}</h2>
              <p className="card-sub">{card.frontSub}</p>
              {card.region && <p className="mono" style={{ fontSize: "0.65rem", color: "var(--text3)" }}>{card.region}</p>}
              <p className="tap-hint">tap to flip →</p>
            </div>
            <div className="flip-back">
              <div className="card-unit-tag mono" style={{ color: accentColor }}>Unit {card.unit}: {card.unitTitle}</div>
              <p className="card-def">{card.back}</p>
              {card.backSub && (
                <div className="sig-box">
                  <span className="sig-label">{card.type === "concept" ? "exam relevance" : "significance"}</span>
                  <p className="sig-text">{card.backSub}</p>
                </div>
              )}
            </div>
          </div>
        </div>
        <button className="btn btn-ghost nav-btn" onClick={() => go(1)} disabled={idx === cards.length - 1}>→</button>
      </div>

      {flipped && (
        <div className="mark-btns">
          <button className={`btn mark-learn ${unknown.has(cardKey) ? "mark-active" : ""}`} onClick={() => mark("learn")}>✗ Still Learning</button>
          <button className={`btn mark-know ${known.has(cardKey) ? "mark-active" : ""}`} onClick={() => mark("know")}>✓ Got It</button>
        </div>
      )}

      {idx === cards.length - 1 && flipped && (
        <div className="done-box">
          <p className="serif" style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Round complete!</p>
          <p className="mono" style={{ color: "var(--text2)", fontSize: "0.8rem", marginBottom: "1rem" }}>{known.size} known · {unknown.size} still learning</p>
          <button className="btn btn-primary" onClick={reset}>↺ Restart</button>
        </div>
      )}
    </div>
  )
}

/* ── QUIZ ── */
const MCQ_TIMER = 30, FRQ_TIMER = 90

function normalize(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") }

function Quiz({ navigate, defaultUnit }) {
  const [unitFilter, setUnitFilter] = useState(defaultUnit || "all")
  const [started, setStarted] = useState(false)
  const [questions, setQuestions] = useState([])
  const [qIdx, setQIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [frqText, setFrqText] = useState("")
  const [frqResult, setFrqResult] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const [timeLeft, setTimeLeft] = useState(MCQ_TIMER)
  const [timedOut, setTimedOut] = useState(false)
  const [finished, setFinished] = useState(false)
  const [wrong, setWrong] = useState([])
  const textareaRef = useRef(null)

  const start = () => {
    const qs = generateQuestions(DATA, unitFilter)
    setQuestions(qs)
    setQIdx(0); setScore(0); setSelected(null); setAnswered(false)
    setFrqText(""); setFrqResult(null); setShowHint(false)
    setTimedOut(false); setFinished(false); setWrong([])
    setTimeLeft(qs[0]?.kind === "frq" ? FRQ_TIMER : MCQ_TIMER)
    setStarted(true)
  }

  const q = questions[qIdx]
  const isFRQ = q?.kind === "frq"

  useEffect(() => {
    if (!started || answered || timedOut || finished) return
    if (timeLeft <= 0) { setTimedOut(true); return }
    const t = setTimeout(() => setTimeLeft(l => l - 1), 1000)
    return () => clearTimeout(t)
  }, [started, answered, timedOut, finished, timeLeft])

  const choose = opt => {
    if (answered || timedOut) return
    setSelected(opt)
    setAnswered(true)
    const correct = opt === q.correct
    if (correct) setScore(s => s + 1)
    else setWrong(w => [...w, { ...q, chosen: opt, inputType: "mcq" }])
  }

  const submitFRQ = () => {
    if (!frqText.trim()) return
    const hits = q.acceptTerms.filter(t => normalize(frqText).includes(normalize(t)))
    const correct = hits.length >= 1
    setFrqResult({ correct, hits, total: q.acceptTerms.length })
    setAnswered(true)
    if (correct) setScore(s => s + 1)
    else setWrong(w => [...w, { ...q, chosen: frqText, inputType: "frq" }])
  }

  const next = () => {
    if (qIdx >= questions.length - 1) { setFinished(true); return }
    const nextQ = questions[qIdx + 1]
    setQIdx(i => i + 1)
    setSelected(null); setAnswered(false); setFrqText(""); setFrqResult(null)
    setShowHint(false); setTimedOut(false)
    setTimeLeft(nextQ?.kind === "frq" ? FRQ_TIMER : MCQ_TIMER)
  }

  if (!started) return (
    <div className="quiz-start">
      <h1 className="serif">Practice Quiz</h1>
      <p>20 questions · mixed MCQ & FRQ · auto-graded</p>
      <div className="quiz-start-controls">
        <select value={unitFilter} onChange={e => setUnitFilter(e.target.value === "all" ? "all" : +e.target.value)}>
          <option value="all">All Units (1–5)</option>
          {DATA.units.map(u => <option key={u.unit} value={u.unit}>Unit {u.unit}: {u.title}</option>)}
        </select>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <span className="tag" style={{ color: "var(--accent)", borderColor: "var(--accent)", opacity: 0.7 }}>MCQ · 30s</span>
          <span className="tag" style={{ color: "var(--green)", borderColor: "var(--green)", opacity: 0.7 }}>FRQ · 90s</span>
        </div>
        <button className="btn btn-primary" onClick={start}>Start Quiz →</button>
      </div>
    </div>
  )

  if (finished) return (
    <div className="quiz-results">
      <div className="score-circle">
        <span className="score-num serif">{score}</span>
        <span className="score-den mono">/{questions.length}</span>
      </div>
      <p className="serif" style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
        {score >= 17 ? "Excellent!" : score >= 13 ? "Good work" : score >= 9 ? "Keep studying" : "More practice needed"}
      </p>
      <p className="mono" style={{ color: "var(--text2)", fontSize: "0.8rem" }}>{Math.round(score / questions.length * 100)}%</p>
      {wrong.length > 0 && (
        <div className="wrong-list">
          <h3 className="mono" style={{ fontSize: "0.65rem", color: "var(--text3)", letterSpacing: "0.12em" }}>// Review these</h3>
          {wrong.map((w, i) => (
            <div key={i} className="wrong-item">
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.4rem" }}>
                <span className="tag mono" style={{ color: w.inputType === "frq" ? "var(--green)" : "var(--accent)", borderColor: w.inputType === "frq" ? "var(--green)" : "var(--accent)" }}>{w.inputType?.toUpperCase()}</span>
                <span className="mono" style={{ fontSize: "0.6rem", color: "var(--text3)" }}>Unit {w.unit} · {w.type}</span>
              </div>
              <p className="wrong-q">{w.question}</p>
              <p className="wrong-correct"><span className="mono" style={{ color: "var(--green)" }}>✓ </span>{w.modelAnswer ?? w.correct}</p>
              {w.inputType === "frq" && w.chosen && <p style={{ fontSize: "0.8rem" }}><span className="mono" style={{ color: "var(--text3)" }}>Your answer: </span><span style={{ color: "var(--text2)", fontStyle: "italic" }}>{w.chosen}</span></p>}
              <p className="wrong-exp">{w.explanation}</p>
            </div>
          ))}
        </div>
      )}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2rem" }}>
        <button className="btn btn-primary" onClick={start}>Try Again</button>
        <button className="btn btn-outline" onClick={() => navigate("flashcards")}>→ Flashcards</button>
      </div>
    </div>
  )

  const timerLimit = isFRQ ? FRQ_TIMER : MCQ_TIMER
  const timerPct = (timeLeft / timerLimit) * 100
  const timerColor = timeLeft > timerLimit * 0.5 ? "var(--accent)" : timeLeft > timerLimit * 0.25 ? "var(--yellow)" : "var(--red)"

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <span className="q-num">{qIdx + 1} / {questions.length}</span>
        <div className="timer-bar"><div className="timer-fill" style={{ width: `${timerPct}%`, background: timerColor }} /></div>
        <span className={`timer mono ${timeLeft <= 8 ? "timer-red" : ""}`}>{timeLeft}s</span>
        <span className="score-small mono">+{score}</span>
      </div>

      <div className="question-box">
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", alignItems: "center" }}>
          <span className="tag mono" style={{ color: isFRQ ? "var(--green)" : "var(--accent)", borderColor: isFRQ ? "var(--green)" : "var(--accent)" }}>{isFRQ ? "FRQ" : "MCQ"}</span>
          <span className="tag mono" style={{ color: "var(--text2)", borderColor: "var(--border2)" }}>Unit {q.unit} · {q.type}</span>
        </div>
        {q.question.split("\n").map((line, i) => <p key={i} className="question-text serif" style={i > 0 ? { marginTop: "0.5rem" } : {}}>{line}</p>)}
      </div>

      {timedOut && !answered && (
        <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
          <span className="mono" style={{ color: "var(--red)" }}>⏱ Time's up!</span>
          <span className="mono" style={{ color: "var(--text2)", fontSize: "0.8rem" }}>{isFRQ ? `Model: ${q.modelAnswer}` : `Correct: ${q.correct}`}</span>
        </div>
      )}

      {!isFRQ && (
        <div className="options">
          {q.options.map((opt, i) => {
            let cls = "option"
            if (selected !== null || timedOut) {
              if (opt === q.correct) cls += " opt-correct"
              else if (opt === selected) cls += " opt-wrong"
              else cls += " opt-dimmed"
            }
            return (
              <button key={i} className={cls} onClick={() => choose(opt)} disabled={answered || timedOut}>
                <span className="opt-letter mono">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
              </button>
            )
          })}
        </div>
      )}

      {isFRQ && !timedOut && (
        <div className="frq-area">
          {!answered && <button className="btn btn-ghost hint-btn" onClick={() => setShowHint(h => !h)}>{showHint ? "▲ hide hint" : "▼ hint"}</button>}
          {showHint && <p className="hint-text mono">{q.hint}</p>}
          <textarea ref={textareaRef} className="frq-textarea" rows={5} placeholder="Type the concept name or your explanation…" value={frqText} onChange={e => setFrqText(e.target.value)} disabled={answered} onKeyDown={e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") submitFRQ() }} />
          {frqResult && (
            <div className={`frq-feedback ${frqResult.correct ? "frq-correct" : "frq-wrong"}`}>
              <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 500 }}>{frqResult.correct ? "✓ Correct" : "✗ Needs work"}</span>
              <span className="mono" style={{ fontSize: "0.7rem", color: "var(--text2)", marginLeft: "0.75rem" }}>{frqResult.hits.length} / {frqResult.total} key terms matched</span>
            </div>
          )}
          {!answered && <button className="btn btn-primary" style={{ marginTop: "0.75rem", alignSelf: "flex-start" }} onClick={submitFRQ} disabled={!frqText.trim()}>Submit ↵</button>}
        </div>
      )}

      {(answered || timedOut) && (
        <div className="explanation">
          <span className="exp-label">{isFRQ ? "model answer" : "explanation"}</span>
          {isFRQ && <p className="mono" style={{ fontSize: "0.85rem", background: "var(--bg)", border: "1px solid var(--border2)", borderRadius: "3px", padding: "0.5rem 0.75rem", margin: "0.5rem 0 0.25rem", lineHeight: 1.6 }}>{q.modelAnswer}</p>}
          <p className="exp-text">{q.explanation}</p>
          <button className="btn btn-primary" onClick={next} style={{ marginTop: "1rem" }}>{qIdx >= questions.length - 1 ? "See Results →" : "Next →"}</button>
        </div>
      )}
    </div>
  )
}

/* ── REFERENCE ── */
function Reference({ defaultUnit }) {
  const [activeUnit, setActiveUnit] = useState(defaultUnit || DATA.units[0].unit)
  const unit = DATA.units.find(u => u.unit === activeUnit)
  const accentColor = COLORS[`u${activeUnit}`]

  return (
    <div className="ref-page">
      <aside className="ref-sidebar">
        <p className="mono" style={{ fontSize: "0.6rem", color: "var(--text3)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>// Units</p>
        {DATA.units.map(u => (
          <div key={u.unit} className={`ref-side-unit ${activeUnit === u.unit ? "active" : ""}`} onClick={() => setActiveUnit(u.unit)}>
            <span className="ref-side-dot" style={{ background: COLORS[`u${u.unit}`] }} />
            <div>
              <div className="mono" style={{ fontSize: "0.6rem", color: "var(--text3)" }}>Unit {u.unit}</div>
              <div className="ref-side-title">{u.title}</div>
            </div>
          </div>
        ))}
      </aside>

      <div className="ref-content">
        <div className="ref-unit-header">
          <p className="ref-unit-num mono" style={{ color: accentColor }}>Unit {unit.unit} · {unit.period}</p>
          <h2 className="ref-unit-title serif" style={{ color: accentColor }}>{unit.title}</h2>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {unit.themes.map(t => <span key={t} className="tag" style={{ color: accentColor, borderColor: accentColor, opacity: 0.7 }}>{t}</span>)}
          </div>
        </div>

        <div className="ref-section">
          <h3 className="ref-section-title">Concepts ({unit.concepts.length})</h3>
          <div className="concept-grid">
            {unit.concepts.map(c => (
              <div key={c.name} className="concept-card">
                <h4 className="concept-name serif">{c.name}</h4>
                <p className="concept-def">{c.definition}</p>
                <p className="concept-exam">⚡ {c.exam_relevance}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ref-section">
          <h3 className="ref-section-title">Key People ({unit.people.length})</h3>
          <div className="people-list">
            {unit.people.map(p => (
              <div key={p.name} className="person-card">
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem" }}>
                  <h4 className="person-name serif">{p.name}</h4>
                  <span className="person-region mono">{p.region}</span>
                </div>
                <p className="person-desc">{p.description}</p>
                <p className="person-sig">→ {p.significance}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ref-section">
          <h3 className="ref-section-title">Key Events ({unit.events.length})</h3>
          <div className="events-list">
            {unit.events.map(e => (
              <div key={e.name} className="event-card">
                <div className="event-header">
                  <h4 className="event-name serif">{e.name}</h4>
                  <span className="event-date mono">{e.date}</span>
                </div>
                <p className="event-desc">{e.description}</p>
                <p className="event-sig">✓ {e.significance}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── WRITING COACH ── */
function WritingCoach() {
  const [activePrompt, setActivePrompt] = useState(DATA.writingPrompts[0])
  const [text, setText] = useState("")
  const [feedback, setFeedback] = useState(null)
  const [loading, setLoading] = useState(false)
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0

  const rubricHits = useMemo(() => {
    if (!text) return []
    const t = text.toLowerCase()
    return activePrompt.rubric.map(r => {
      const key = r.toLowerCase()
      if (key.includes("does not") || key.includes("not say")) {
        const forbidden = key.includes("my program") ? "my program" : ""
        return forbidden ? !t.includes(forbidden) : false
      }
      return t.length > 30
    })
  }, [text, activePrompt])

  const getFeedback = async () => {
    if (!text.trim()) return
    setLoading(true)
    setFeedback(null)
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are an AP Computer Science Principles exam coach. Give specific, actionable feedback on student responses. Be encouraging but honest. Reference the AP CSP rubric. Keep feedback to 3-4 focused paragraphs. Do not write the answer for them.`,
          messages: [{
            role: "user",
            content: `AP CSP Writing Prompt: ${activePrompt.prompt}\n\nRubric criteria:\n${activePrompt.rubric.map((r, i) => `${i + 1}. ${r}`).join("\n")}\n\nStudent response:\n${text}\n\nProvide specific feedback on this response. Point out what's working and what needs improvement. Reference specific rubric criteria.`
          }]
        })
      })
      const data = await response.json()
      const txt = data.content?.filter(b => b.type === "text").map(b => b.text).join("") || "Unable to get feedback."
      setFeedback(txt)
    } catch (e) {
      setFeedback("Error getting feedback. Please check your connection and try again.")
    }
    setLoading(false)
  }

  return (
    <div className="writing-page">
      <aside className="writing-sidebar">
        <h3>Writing Coach</h3>
        <p className="mono" style={{ fontSize: "0.6rem", color: "var(--text3)", letterSpacing: "0.1em", textTransform: "uppercase" }}>// Practice Prompts</p>
        {DATA.writingPrompts.map(p => (
          <button key={p.id} className={`prompt-btn ${activePrompt.id === p.id ? "active" : ""}`} onClick={() => { setActivePrompt(p); setText(""); setFeedback(null) }}>
            <span className="prompt-btn-label">{p.type.toUpperCase()}</span>
            <span className="prompt-btn-desc">{p.label}</span>
          </button>
        ))}
      </aside>

      <div className="writing-main">
        <div className="prompt-box">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span className="tag" style={{ color: activePrompt.type === "pt" ? "var(--accent)" : "var(--green)", borderColor: activePrompt.type === "pt" ? "var(--accent)" : "var(--green)" }}>{activePrompt.type.toUpperCase()}</span>
            <span className="serif" style={{ fontWeight: 700, fontSize: "1rem" }}>{activePrompt.label}</span>
          </div>
          <p className="prompt-q serif">{activePrompt.prompt}</p>
          <p className="prompt-tip mono">💡 {activePrompt.tip}</p>
        </div>

        <div className="rubric-box">
          <p className="rubric-title">Scoring Rubric</p>
          {activePrompt.rubric.map((r, i) => (
            <div key={i} className="rubric-item">
              <span className={`rubric-check ${rubricHits[i] ? "checked" : ""}`}>{rubricHits[i] ? "✓" : "○"}</span>
              <span>{r}</span>
            </div>
          ))}
        </div>

        <div className="editor-area">
          <div className="editor-header">
            <span className="mono" style={{ fontSize: "0.65rem", color: "var(--text3)" }}>// Your Response</span>
            <span className="word-count">{wordCount} words</span>
          </div>
          <textarea className="editor-textarea" rows={10} placeholder="Write your response here…" value={text} onChange={e => setText(e.target.value)} />
          <div className="editor-actions">
            <button className="btn btn-primary" onClick={getFeedback} disabled={!text.trim() || loading}>
              {loading ? "Getting feedback…" : "✦ Get AI Feedback"}
            </button>
            <button className="btn btn-ghost" onClick={() => { setText(""); setFeedback(null) }}>Clear</button>
          </div>
        </div>

        {(loading || feedback) && (
          <div className="feedback-box">
            <div className="feedback-header">
              <span style={{ fontSize: "1rem" }}>✦</span>
              <span className="feedback-title serif">AI Feedback</span>
              <span className="tag" style={{ color: "var(--accent)", borderColor: "var(--accent)", marginLeft: "auto" }}>AP CSP Rubric</span>
            </div>
            {loading ? (
              <div className="feedback-loading">
                <div className="loading-dot" />
                <div className="loading-dot" />
                <div className="loading-dot" />
                <span>Analyzing your response…</span>
              </div>
            ) : (
              <p className="feedback-body">{feedback}</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/* ── NAV ── */
function Nav({ page, navigate }) {
  const links = [
    { id: "home", label: "⌂ Home" },
    { id: "flashcards", label: "⧉ Flashcards" },
    { id: "quiz", label: "◈ Quiz" },
    { id: "reference", label: "◻ Reference" },
    { id: "writing", label: "✍ Writing" },
  ]
  return (
    <nav className="nav">
      <div className="nav-brand" onClick={() => navigate("home")}>
        <span className="nav-logo">CSP</span>
        <span className="nav-title">AP Computer Science Principles</span>
      </div>
      <div className="nav-links">
        {links.map(l => (
          <button key={l.id} className={`nav-link ${page === l.id ? "active" : ""}`} onClick={() => navigate(l.id)}>{l.label}</button>
        ))}
      </div>
    </nav>
  )
}

/* ── APP ── */
export default function App() {
  const [page, setPage] = useState("home")
  const [pageProps, setPageProps] = useState({})
  const navigate = (p, props = {}) => { setPage(p); setPageProps(props) }

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <Nav page={page} navigate={navigate} />
        <main>
          {page === "home" && <Home navigate={navigate} />}
          {page === "flashcards" && <Flashcards navigate={navigate} {...pageProps} />}
          {page === "quiz" && <Quiz navigate={navigate} {...pageProps} />}
          {page === "reference" && <Reference {...pageProps} />}
          {page === "writing" && <WritingCoach />}
        </main>
      </div>
    </>
  )
}
