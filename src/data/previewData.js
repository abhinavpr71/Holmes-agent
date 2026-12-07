export const previewData = {
  workspaceLabel: "Product preview, illustrative example",
  header: {
    title: "An investigation environment, not a chat window.",
    description:
      "Holmes works through a question in stages and keeps every finding tied to the source it came from.",
  },
  sidebar: {
    brand: "HOLMES",
    action: {
      label: "New Investigation",
      icon: "plus",
    },
    nav: [
      { label: "Investigations", icon: "investigations", active: true },
      { label: "Evidence", icon: "evidence" },
      { label: "Reports", icon: "reports" },
      { label: "Settings", icon: "settings" },
    ],
    case: {
      id: "CASE 0001",
      opened: "Opened 04 Dec 2026",
    },
  },
  main: {
    title: "New Investigation",
    prompt: {
      label: "What would you like Holmes to investigate?",
      question:
        "Which Bittensor subnets provide free API access, and what are their limitations?",
      meta: "Depth: thorough · Sources: web",
    },
    activityLabel: "INVESTIGATION ACTIVITY",
    steps: [
      {
        status: "done",
        title: "Searching the web",
        detail: "4 queries drafted from the objective",
        time: "00:04",
      },
      {
        status: "done",
        title: "Discovering relevant sources",
        detail: "12 candidates ranked by relevance",
        time: "00:11",
      },
      {
        status: "done",
        title: "Reading source material",
        detail: "6 pages read and cleaned",
        time: "00:29",
      },
      {
        status: "running",
        title: "Extracting evidence",
        detail: "Collecting claims about access and limits",
        time: "00:41",
      },
      {
        status: "waiting",
        title: "Analyzing findings",
        detail: "",
        time: "—",
      },
      {
        status: "waiting",
        title: "Preparing research report",
        detail: "",
        time: "—",
      },
    ],
  },
  sourcesPanel: {
    sourcesLabel: "SOURCES · 3 OF 6",
    sources: [
      {
        marker: "D",
        title: "Desearch documentation",
        domain: "desearch.ai",
        count: "4",
      },
      {
        marker: "B",
        title: "Subnet developer guide",
        domain: "docs.learnbittensor.org",
        count: "3",
      },
      {
        marker: "G",
        title: "Subnet repository README",
        domain: "github.com",
        count: "2",
      },
    ],
    evidenceLabel: "EVIDENCE SUMMARY",
    evidence: [
      {
        badge: "VERIFIED",
        variant: "verified",
        text: "Finding on free-tier access, as stated by the provider.",
        refs: ["[1]", "[3]"],
      },
      {
        badge: "UNVERIFIED",
        variant: "muted",
        text: "Rate limit figure appears in one source only.",
        refs: ["[2]"],
      },
      {
        badge: "GAP",
        variant: "muted",
        text: "No source found on usage terms for a third subnet.",
        refs: [],
      },
    ],
  },
  note: {
    pill: "PRODUCT PREVIEW",
    text: "A visual concept with illustrative content. Not a record of real investigation results or finished functionality.",
  },
};
