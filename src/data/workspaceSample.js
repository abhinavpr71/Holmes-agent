export const workspaceSample = {
  heading: "Meet the workspace.",
  intro:
    "Holmes investigates the Bittensor ecosystem in stages, keeps every claim tied to its source, and flags what it could not verify.",
  windowLabel: "Holmes workspace, sample content",
  chrome: {
    title: "Holmes Workspace",
    replay: "Replay",
    replayLabel: "Replay the sample investigation",
  },
  list: {
    brand: "Holmes",
    investigationsLabel: "INVESTIGATIONS",
    filters: [
      { label: "All", active: true },
      { label: "Running" },
      { label: "Done" },
    ],
    investigations: [
      {
        title: "Subnet A overview",
        subtitle: "Purpose and architecture",
        status: "DONE",
        active: true,
      },
      {
        title: "A vs B comparison",
        subtitle: "Approaches compared",
        status: "DONE",
      },
      {
        title: "Team Y connections",
        subtitle: "Relationship discovery",
        status: "RUNNING",
      },
    ],
    graveyardLabel: "GRAVEYARD",
    graveyard: {
      title: "Archived subnets",
      subtitle: "Evidence-backed post-mortems",
      tag: "SOON",
    },
  },
  conversation: {
    breadcrumbRoot: "Investigation",
    breadcrumbSeparator: "/",
    breadcrumbCurrent: "Subnet A overview",
    status: "DONE",
    today: "Today",
    agentName: "Holmes",
    messages: [
      {
        type: "holmes",
        text: "I found 6 sources about Subnet A. Here is what they say.",
      },
      {
        type: "evidence",
        title: "example-docs.org",
        subtitle: "3 claims extracted",
      },
      {
        type: "user",
        text: "How does Subnet A connect to Project X?",
      },
      {
        type: "graph",
        caption: "SAMPLE GRAPH · 4 links backed by evidence, 1 unverified",
      },
      {
        type: "holmes",
        text: "Subnet A links to Project X through Team Y. One link could not be verified.",
      },
    ],
  },
  graph: {
    nodes: [
      { id: "subnet-a", label: "Subnet A", x: 170, y: 110, r: 48, center: true },
      { id: "project-x", label: "Project X", x: 278, y: 44, r: 42 },
      { id: "team-y", label: "Team Y", x: 278, y: 176, r: 42 },
      { id: "tech-z", label: "Tech Z", x: 62, y: 44, r: 42 },
      { id: "subnet-b", label: "Subnet B", x: 62, y: 176, r: 42 },
    ],
    edges: [
      { from: "subnet-a", to: "team-y", verified: true },
      { from: "team-y", to: "project-x", verified: true },
      { from: "subnet-a", to: "tech-z", verified: true },
      { from: "tech-z", to: "project-x", verified: true },
      { from: "subnet-a", to: "subnet-b", verified: false },
    ],
  },
  panel: {
    agent: {
      name: "Holmes",
      role: "Investigation agent",
    },
    findings: {
      title: "Findings",
      items: [
        {
          badge: "VERIFIED",
          variant: "verified",
          text: "Team Y is connected to Project X",
        },
        {
          badge: "VERIFIED",
          variant: "verified",
          text: "Subnet A is built on Tech Z",
        },
        {
          badge: "UNVERIFIED",
          variant: "unverified",
          text: "Subnet A and Subnet B share a team",
        },
      ],
    },
    activity: {
      title: "Activity trail",
      items: [
        {
          icon: "question",
          label: "Understood the question",
          time: "10:42",
        },
        {
          icon: "source",
          label: "Retrieved 6 sources",
          time: "10:42",
        },
        {
          icon: "cross",
          label: "Cross-referenced claims",
          time: "10:43",
        },
        {
          icon: "graph",
          label: "Mapped relationships",
          time: "10:43",
        },
      ],
    },
    sources: {
      title: "Sources",
      items: [
        { name: "example-docs.org", active: true },
        { name: "example-repo.com" },
        { name: "example-blog.net" },
      ],
    },
  },
  notice: {
    pill: "SAMPLE",
    text: "Illustrative content. Not real investigation results.",
  },
};
