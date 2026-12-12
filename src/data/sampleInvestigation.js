/**
 * The single sample investigation used by the /app workspace.
 *
 * Contract: { id, question, status, steps, evidence, entities, claims,
 * relationships, conflicts, gaps, summary }. Everything here is illustrative;
 * no real project names, URLs or findings are used.
 */
export const sampleInvestigation = {
  id: "case-001",
  question: "Which subnets offer free API access, and what are the limits?",
  status: "ready",
  steps: [
    { id: "question", label: "Reading the case question" },
    { id: "sources", label: "Discovering candidate sources" },
    { id: "claims", label: "Extracting claims from evidence" },
    { id: "mapping", label: "Mapping entities and relationships" },
    { id: "conflict", label: "Comparing claims for conflicts" },
    { id: "gaps", label: "Recording unresolved questions" },
  ],
  evidence: [
    {
      id: "evidence-1",
      title: "Free tier documentation",
      domain: "example-docs.org",
      url: "https://example.com/docs/subnet-a/free-tier",
      excerpt:
        "Subnet A publishes a free API tier for metadata queries. The documentation lists a fixed daily request cap and requires a key for higher limits.",
      claimIds: ["claim-1", "claim-2"],
    },
    {
      id: "evidence-2",
      title: "Public client repository",
      domain: "example-repo.com",
      url: "https://example.com/repo/subnet-a-client",
      excerpt:
        "The open-source client can call Subnet A's public read-only endpoints without a paid plan. Write endpoints are excluded from the free tier.",
      claimIds: ["claim-1", "claim-3"],
    },
    {
      id: "evidence-3",
      title: "Getting started guide",
      domain: "example-blog.net",
      url: "https://example.com/blog/subnet-api-limits",
      excerpt:
        "A walkthrough of the Subnet B API notes a fixed request quota per day and a small burst allowance for new accounts.",
      claimIds: ["claim-2", "claim-3"],
    },
    {
      id: "evidence-4",
      title: "Community access thread",
      domain: "example-forum.net",
      url: "https://example.com/forum/free-api-access",
      excerpt:
        "Users report that Subnet B read-only calls work without an account, while Subnet C access appears to require an allowlisted key.",
      claimIds: ["claim-3"],
    },
  ],
  entities: [
    {
      id: "entity-1",
      name: "Subnet A",
      label: "SUBNET",
      note: "Publishes a documented free read-only tier.",
    },
    {
      id: "entity-2",
      name: "Subnet B",
      label: "SUBNET",
      note: "Offers account-free read-only calls with a daily quota.",
    },
    {
      id: "entity-3",
      name: "Subnet C",
      label: "SUBNET",
      note: "Access terms remain unclear in the sample sources.",
    },
  ],
  claims: [
    {
      id: "claim-1",
      text: "Subnet A offers a free API tier for read-only metadata queries.",
      verified: true,
      evidenceIds: ["evidence-1", "evidence-2"],
      note: "Both the official documentation and the public client repository describe a free read-only tier.",
    },
    {
      id: "claim-2",
      text: "Subnet A's free tier is capped by a fixed daily request limit.",
      verified: true,
      evidenceIds: ["evidence-1", "evidence-3"],
      note: "The documentation and a getting-started guide agree that a daily request cap applies.",
    },
    {
      id: "claim-3",
      text: "Subnet B allows read-only API calls without an account, but not write access.",
      verified: true,
      evidenceIds: ["evidence-2", "evidence-3", "evidence-4"],
      note: "A repository note, a guide and a community thread all point to account-free read-only access.",
    },
    {
      id: "claim-4",
      text: "Subnet C grants unlimited free access to every endpoint.",
      verified: false,
      evidenceIds: [],
      note: "Only an unsupported community remark mentioned this, and it conflicts with the limits found elsewhere.",
    },
  ],
  relationships: [
    {
      id: "relationship-1",
      from: "entity-1",
      to: "entity-2",
      label: "shares an API gateway",
      verified: true,
      evidenceIds: ["evidence-2", "evidence-4"],
    },
    {
      id: "relationship-2",
      from: "entity-2",
      to: "entity-3",
      label: "same maintainer team",
      verified: true,
      evidenceIds: ["evidence-4"],
    },
    {
      id: "relationship-3",
      from: "entity-1",
      to: "entity-3",
      label: "may share a rate limit",
      verified: false,
      evidenceIds: [],
    },
  ],
  conflicts: [
    {
      id: "conflict-1",
      claimIds: ["claim-2", "claim-4"],
      description:
        "Claim 4 says every endpoint is unlimited, while claim 2 found a fixed daily cap on the free tier.",
      evidenceIds: ["evidence-1"],
    },
  ],
  gaps: [
    {
      id: "gap-1",
      question: "What happens when the daily free quota is exhausted?",
      detail: "The sample sources do not describe overage pricing or throttling behaviour.",
      raisedBy: "claim-2",
    },
    {
      id: "gap-2",
      question: "Does Subnet C offer any free tier at all?",
      detail:
        "Only an unverified claim and a forum post mention Subnet C access, so a primary source is still needed.",
      raisedBy: "claim-4",
    },
  ],
  summary: {
    headline: "Two free API tiers, one unverified claim.",
    text:
      "Sample sources describe a limited free tier for Subnet A and account-free read-only calls for Subnet B. A claim about unlimited access on Subnet C could not be verified, and two questions remain open.",
  },
};
