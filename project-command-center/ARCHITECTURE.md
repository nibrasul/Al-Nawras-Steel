# System Architecture — Project Command Center

## 1. Isolated Subsystem Model

```text
/Users/mohammednibrasulhaqq/Documents/Web/Clients/Steel_Fabrication_Services/
│
├── [MAIN WEBSITE - UNTOUCHED PORT 3000]
│
└── project-command-center/               [COMMAND CENTER - PORT 3100]
    ├── server.js                        [Express REST API Server]
    ├── public/
    │   ├── index.html                   [SaaS Single Page App UI]
    │   └── handbook.pdf                 [Local PDF Handbook]
    ├── lib/
    │   ├── store.js                     [JSON Database Engine & Backups]
    │   ├── pdf_indexer.js               [PDF Page Parser & Indexer]
    │   ├── search.js                    [Global Search Everything Engine]
    │   ├── ai_assistant.js              [RAG Context Assistant & Stuck Mode]
    │   └── report_generator.js          [Friday Report Generator]
    └── data/
        ├── db.json                      [Persistent Collections]
        └── indexed_handbook_pages.json  [Page-by-page JSON index]
```

## 2. RAG Knowledge Retrieval Hierarchy

When the developer asks a question or triggers **🚨 I'M STUCK Mode**, context is retrieved in strict order of authority:

1. `CLIENT CONFIRMED DECISIONS`
2. `SOLVED DOUBTS & SOLUTIONS`
3. `PROJECT MEMORY`
4. `MEETING MINUTES`
5. `INDEXED HANDBOOK PDF PAGES`
6. `GENERAL TECHNICAL KNOWLEDGE`

## 3. Database & Data Safety

- Storage engine: Atomic JSON store in `data/db.json`.
- Automatic timestamped backups saved to `backups/db_backup_[TIMESTAMP].json` on write.
