# Holmes: Project Proposal (Checkpoint #1)

- **Project:** Holmes, an AI investigation agent for the Bittensor ecosystem
- **Track:** Track 3 (Build with subnets)
- **Team:** Solo
- **Repository:** https://github.com/abhinavpr71/Holmes-agent

## 1. Problem

Bittensor has a large and fast-growing number of subnets. Information about them is scattered across documentation, repositories, announcements and community channels. Working out what a subnet does, who builds it, how it relates to other projects and whether its claims hold up takes hours of manual reading. General AI chatbots can summarize, but they rarely show where a claim came from, and they can invent connections that sound plausible.

## 2. Proposed solution

Holmes is an investigator, not a chatbot. A user asks a question about the Bittensor ecosystem, such as "What does Subnet X do, and how does it connect to Project Y?". Holmes then:

1. **Understands the question** and breaks it into smaller research questions.
2. **Retrieves evidence** from multiple sources.
3. **Extracts entities and claims** (subnets, projects, teams, technologies).
4. **Cross-references claims** across sources.
5. **Discovers relationships** between entities.
6. **Presents the result** as an interactive investigation graph, evidence cards linked to their sources, and a structured report with findings, supporting evidence, source links, uncertainties and conclusions.

Core principle: every relationship shown as fact must cite evidence. Claims Holmes cannot support are flagged as unverified instead of being drawn as facts.

### Core capabilities
- **Subnet investigation:** purpose, technology, architecture, team and real-world use.
- **Project research:** products, teams, developments and technical claims.
- **Relationship discovery:** connections between subnets, projects, teams and technologies.
- **Evidence collection:** multiple sources, retained references, cross-referenced claims.
- **Comparative analysis:** side-by-side comparison of subnets, technologies and approaches.
- **Visual investigation:** an interactive, detective-style graph of entities, evidence and relationships.
- **Investigation reports:** structured, source-linked reports.

### Planned feature: the Graveyard
A section of Holmes dedicated to Bittensor subnets and projects that were discontinued, deregistered or abandoned. For each one Holmes would investigate what it set out to do, what happened and which sources support that account. The aim is to help builders learn from past attempts. Every entry will be evidence-backed and clearly separated from speculation. We will verify what counts as "dead" for each case before listing it.

## 3. Technical architecture

- **Backend (Python):** orchestrates a modular investigation pipeline: query understanding, research question decomposition, evidence retrieval, entity and claim extraction, evidence cross-referencing, relationship discovery, graph generation and report generation.
- **Retrieval:** DeSearch API.
- **Reasoning and analysis:** Chutes API for LLM inference.
- **Data contract:** the backend returns structured JSON (entities, claims, evidence with source URLs, relationships that each reference their evidence, and the report), so the interface only draws what the evidence supports.
- **Frontend (React + Vite):** an investigation workspace with a question input, live progress, an interactive graph, evidence cards and a report view. A landing page presents the product.
- **Hosting (planned):** static frontend deployment, with the Python backend hosted separately. API keys stay on the backend and never reach the browser.

## 4. Bittensor integration plan

- **DeSearch** provides web research and source retrieval for the pipeline.
- **Chutes** provides LLM inference for extraction, analysis and reporting.
- Both are services from the Bittensor ecosystem [confirm subnet numbers before submitting], so the full investigation pipeline runs on Bittensor ecosystem infrastructure.
- Holmes is a consumer-side tool that makes the ecosystem easier to understand and navigate. It does not create a new subnet in this hackathon.

## 5. Initial roadmap

**Phase 1: Foundation (current)**
- Python backend with DeSearch and Chutes integrations.
- Landing page and interface foundation.
- Definition of the structured evidence format.

**Phase 2: Core investigation (hackathon scope)**
- Pipeline stages: decomposition, extraction, cross-referencing, relationship discovery.
- Interactive investigation graph and evidence cards.
- Live progress connected to the backend.
- Structured report view with source links and uncertainty markers.

**Phase 3: Depth (hackathon stretch)**
- Comparative analysis between subnets.
- First version of the Graveyard.
- Testing, polish, demo and documentation.

**Phase 4: Beyond the hackathon**
- A builder agent that uses what Holmes has learned to help people design subnet ideas. This is out of scope for the hackathon and is listed as a future direction only.
- Broader multi-agent intelligence tooling for the ecosystem.

## 6. Current status and honest limits

Holmes is in active development. The landing page and interface foundation exist, and the backend integrations are in place. The investigation graph, the evidence-backed reports and the Graveyard are planned or in progress and are not yet complete.
