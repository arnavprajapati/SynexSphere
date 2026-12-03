# SYNEXSPHERE

**Societal Problem-to-Solution Collaboration Platform** connecting local communities, State Government departments, Universities, Faculty mentors, Students, and Industry CSR partners across Jharkhand.

## What the Platform Does
SYNEXSPHERE turns grassroots civic problems into funded, field-tested prototypes and deployed solutions:
- Citizens report real community challenges with location details and photo evidence.
- Government officials validate issues and route them either to state departments or open them for University R&D bidding.
- Universities form multidisciplinary Faculty + Student teams to draft, review, and submit technical & budget proposals.
- Once awarded, teams track prototype progress and request optional Industry support (funding, technology, mentorship, prototyping), with direct discussion between Industry, Faculty, and University.

---

## How AI Is Used
- **Multilingual Challenge Deduplication & Community Clustering:** When citizens report issues (in English, Hindi, or Hinglish), SYNEXSPHERE uses **Pinecone vector similarity** (with local trigram cosine similarity fallback) to detect duplicate or overlapping problems in the same location, clustering related reports together so Government officials see consolidated community impact instead of duplicate tickets.

---

## The 6 Stakeholder Roles

1. **Citizen**
   - Submits local civic/community problems with district, block, urgency, and photo evidence.
   - Tracks challenge status and resolution progress in real time.

2. **Government**
   - Reviews and validates submitted challenges.
   - Routes challenges to a direct Government Department or opens them for University R&D bidding.
   - Evaluates university proposals side-by-side and awards grants.

3. **University**
   - Browses Government-published open challenges and forms research teams (Faculty Mentor + Students).
   - Reviews mentor-approved proposals and submits final bids to the Government.
   - Approves and publishes team support requests to Industry, and accepts/declines CSR offers.

4. **Faculty / Mentor**
   - Guides student research teams and manages team rosters.
   - Reviews and approves Student proposal drafts and Industry support requests before forwarding to the University.
   - Collaborates directly with Industry partners and the University via partnership discussions.

5. **Student**
   - Drafts technical solution proposals (methodology, MVP milestones, tech stack, budget) and sends them to the Faculty Mentor.
   - Posts prototype and field-testing progress updates across stages (`Research` → `Design` → `Prototype` → `Testing` → `Pilot Ready`).
   - Initiates Industry support requests (forwarded through Faculty and University for approval).

6. **Industry / Startup**
   - Discovers Government-awarded R&D projects and their approved support needs.
   - Offers CSR funding, technology, mentorship, prototyping, co-development, or deployment support.
   - Coordinates directly with Faculty/Research and University teams once an offer is accepted.
