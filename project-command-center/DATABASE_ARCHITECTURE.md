# Database Architecture — Neon PostgreSQL

## Single Source of Truth Architecture

The **Al Nawras Steel Project Command Center** uses **Neon PostgreSQL** as its primary authoritative database engine.

```text
                       ┌───────────────────────┐
                       │    NEON POSTGRESQL    │
                       │                       │
                       │ SINGLE SOURCE OF      │
                       │      TRUTH            │
                       └───────────▲───────────┘
                                   │
                                   │
                          Express REST API
                             (Port 3100)
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
             ┌──────▼──────┐              ┌──────▼──────┐
             │ Web Command │              │ Native iOS  │
             │   Center    │              │ SwiftUI App │
             └─────────────┘              └─────────────┘
```

---

## Neon Schema Table Registry (17 Tables)

1. **`tasks`**: Project tasks, priorities (`CRITICAL`, `HIGH`, `MEDIUM`), status (`TODO`, `IN_PROGRESS`, `COMPLETED`), due dates, dependencies, and notes.
2. **`memories`**: Knowledge base entries, solutions, verification status (`CLIENT_CONFIRMED`, `INTERNALLY_VERIFIED`, `UNVERIFIED`), client confirmed flags, and PDF handbook citations.
3. **`doubts`**: Technical questions, context, investigations, final solutions, priority, and resolved timestamps.
4. **`meetings`**: Monday Kickoff, Wednesday Sync, and Friday Review meeting records, agendas, attendees, decisions, and blockers.
5. **`meeting_action_items`**: Action items generated during meetings linked to task IDs.
6. **`decisions`**: Immutable project decisions, reasons, impact, approved by flags, and handbook page references.
7. **`risks`**: Open risks, probability, impact, severity, mitigation protocols, and owners.
8. **`dependencies`**: Client IT deliverables, requested dates, and notes.
9. **`content_items`**: Website page content verification, client review status, and AI draft flags.
10. **`seo_items`**: Page targets, keywords, title tags, meta descriptions, and JSON-LD schema configs.
11. **`crm_config`**: Enterprise CRM proxy queue configuration, endpoint statuses, and masked credential metadata.
12. **`linkedin_config`**: LinkedIn integration settings, sync mode (`POLLING_CRON`), interval, posts count, and auth token state.
13. **`reports`**: Weekly progress reports, executive summaries, completed work, work in progress, and client inputs.
14. **`settings`**: Global project settings, client name, current week, and overall project health status.
15. **`timeline_events`**: Audit log of all decisions, task updates, solved doubts, and meeting completions.
16. **`ai_conversations`**: Conversation session titles and timestamps.
17. **`notifications`**: System alerts for overdue tasks, critical blockers, client dependencies, and upcoming meetings.

---

## Security Boundaries

- **Environment Variable Isolation**: Connection string is configured strictly in `project-command-center/.env` via `DATABASE_URL`.
- **Zero Client Exposure**: Database credentials are NEVER exposed to browser JavaScript, HTML, Swift source code, or API response payloads.
- **SSL Encryption**: All queries execute over secure SSL (`sslmode=require`).
