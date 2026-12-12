# Spec 02: My profile

Replace Param's content from spec 01 with Aravind Domakonda's. The page moves from `/learnwithparam` to `/domakonda`.

Status: draft on 2026-12-12. Projects and URLs come from the public repos at https://github.com/Domakonda on 2026-12-12. The bio is a first draft for Aravind to confirm.

## Scope

In: the profile content, the username, the groups and their titles, and the tests and docs that name them.

Out: the response shape (unchanged from spec 01), new layouts, icons, an avatar, sign-in, editing.

## Content

This section is the source for the copy. Groups and links appear in this order.

### Header

- Username: `domakonda`
- Name: `Aravind Domakonda`
- Bio: `Engineer building AI agents, RAG systems and data pipelines.`

### Group 1: Featured project (`featured`, id `featured`)

| id | Title | URL |
| --- | --- | --- |
| `rag-vs-context` | RAG vs Full Context | https://github.com/Domakonda/rag-vs-context-poc |

Description: `A local chat app that answers the same question with RAG and with full context, side by side.`

### Group 2: Projects (`cards`, id `projects`)

| id | Title | URL |
| --- | --- | --- |
| `icm-architect` | ICM Architect | https://github.com/Domakonda/icm-architect |
| `second-brain` | Second Brain with Claude Code | https://github.com/Domakonda/second-brain-workshop |
| `snowflake-replication` | Metadata-Driven Replication to Snowflake | https://github.com/Domakonda/metadata-driven-replication-snowflake |

Descriptions:

- `icm-architect`: `An agent skill that turns a process, idea or problem into an ICM workspace, where the folders are the agent architecture.`
- `second-brain`: `An LLM wiki for three companies: one core, two doors.`
- `snowflake-replication`: `A pattern library that replicates many vendor feeds into Snowflake without a pipeline per vendor.`

### Group 3: Find me online (`pills`, id `social`)

| id | Title | URL |
| --- | --- | --- |
| `github` | GitHub | https://github.com/Domakonda |

Add LinkedIn, X or a website here when Aravind supplies the URLs. Each one is a row here, a `social(...)` line in the API and a fixture entry.

## Behavior

Spec 01's API and web behavior stands, with these changes:

- `GET /api/profiles/domakonda` returns the profile. `/api/profiles/learnwithparam` now returns 404.
- Group ids are `featured`, `projects` and `social`.
- Projects carry no price: `price_usd` is `null` on every link. The web still renders a price when the API sends one.
- `description` is a string on featured and project links and `null` on social links.
- The page title is `Aravind Domakonda | Links`.

## Testing criteria

### API

- [ ] A1. `GET /api/profiles/domakonda` returns 200 and JSON matching the checked-in fixture.
- [ ] A2. The groups are `featured`, `projects`, `social`, in that order, with 1, 3 and 1 links.
- [ ] A3. Every link id and URL is unique, and every URL parses as `https` with a host.
- [ ] A4. Every featured and project link has a description; no social link has one. No link has a price.
- [ ] A5. An unknown username, including `learnwithparam`, returns 404 with `profile_not_found`.

### Web

- [ ] W1. The typed API module parses the same fixture as A1.
- [ ] W3. Prices still format as `$350` and `$1,350`; `null` renders nothing.
- [ ] W4. `/domakonda` has 5 profile links in order, each with the right `href` and `rel`, and no `.price` element.
- [ ] W6. The title is `Aravind Domakonda | Links` and the meta description is the bio.

### Browser

- [ ] B1. At 320, 768 and 1280px there is no horizontal scroll or clipped text.
- [ ] B6. Each of the 5 links opens the intended GitHub page.
