# Holmes

**An AI investigation agent for the Bittensor ecosystem.**
Holmes turns scattered information about subnets, projects and teams into connected, evidence-backed intelligence. Every claim links to its source, and claims it cannot verify are flagged.

Built for the 2026 Bittensor Global Hackathon.

**Live:** https://holmes-agent-bittensor.vercel.app/

> **Status:** in active development. The landing page and interface foundation are built. The investigation graph, evidence-backed reports and the Graveyard are planned or in progress and are not yet complete.

## The problem

Bittensor has a large and fast-growing number of subnets. Information about them is scattered across documentation, repositories, announcements and community channels. Working out what a subnet does, who builds it and how it connects to other projects takes hours, and general AI chatbots rarely show where a claim came from.

## What Holmes does

Holmes investigates instead of chatting. Given a question about the ecosystem, it:

1. Understands the question and breaks it into smaller research questions
2. Retrieves evidence from multiple sources
3. Extracts entities and claims
4. Cross-references the evidence
5. Discovers relationships between subnets, projects and teams
6. Presents an interactive investigation graph, evidence cards and a structured report

Relationships are only shown as facts when evidence backs them. Everything else is marked unverified.

## Planned features

- Subnet investigation and project research
- Relationship discovery in an interactive investigation graph
- Comparative analysis between subnets
- Structured, source-linked investigation reports
- **The Graveyard:** evidence-backed write-ups on discontinued or abandoned subnets and projects

## Architecture

- **Backend (Python):** modular investigation pipeline
- **Retrieval:** DeSearch API
- **Reasoning:** Chutes API (LLM inference)
- **Frontend:** React + Vite

This repository currently contains the frontend. API keys are never stored in the frontend; they stay on the backend.

Full proposal: [docs/proposal.md](docs/proposal.md)

## Run the frontend locally

Requires Node.js.

```bash
npm install
npm run dev
```

Then open the local address that Vite prints (usually http://localhost:5173).

Optional: copy `.env.example` to `.env` and set `VITE_API_URL` to the backend address. Without it, the interface shows clearly labeled sample responses.

## Notes

The investigation shown in the interface today is sample content for design purposes, not real results.
