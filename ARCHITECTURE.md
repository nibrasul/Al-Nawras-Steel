# Al Nawras Steel ME — System Architecture Document (`ARCHITECTURE.md`)

**Date**: August 2026  
**System**: Al Nawras Steel Middle East FZC Enterprise Platform  

---

## 1. System Architecture Overview

```text
                                 PUBLIC WEBSITE VISITORS
                                           │
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                NEXT.JS 14 FRONTEND LAYER                               │
│  ┌───────────────────────┐  ┌───────────────────────┐  ┌────────────────────────────┐  │
│  │   Obsidian Dark UI    │  │  Framer Motion Engine │  │ LinkedIn Insight Tag & CAPI│  │
│  └───────────────────────┘  └───────────────────────┘  └────────────────────────────┘  │
└──────────────────────────────────────────┬─────────────────────────────────────────────┘
                                           │
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              API ROUTE & MIDDLEWARE LAYER                              │
│  ┌───────────────────────┐  ┌───────────────────────┐  ┌────────────────────────────┐  │
│  │ /api/lead Ingestion   │  │ Admin RBAC Auth Check │  │ Dynamic Sitemap & Robots   │  │
│  └───────────────────────┘  └───────────────────────┘  └────────────────────────────┘  │
└──────────────────────────────────────────┬─────────────────────────────────────────────┘
                                           │
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                             BACKEND ENGINE & DB QUEUE LAYER                            │
│  ┌──────────────────────────────────────────────────────────────────────────────────┐  │
│  │                              Prisma ORM Client                                   │  │
│  └───────────────────────────────────────┬──────────────────────────────────────────┘  │
│                                          │                                             │
│  ┌───────────────────────┐               │              ┌───────────────────────────┐  │
│  │ PostgreSQL Lead Queue │◄──────────────┴─────────────►│ Audit Log & Session Store │  │
│  └───────────┬───────────┘                              └───────────────────────────┘  │
└──────────────┼─────────────────────────────────────────────────────────────────────────┘
               │
               ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                         ENTERPRISE CRM ADAPTER & QUEUE WORKER                          │
│  ┌───────────────────────┐  ┌───────────────────────┐  ┌────────────────────────────┐  │
│  │  Async Queue Process  │──►  Enterprise CRM API   │──►  Status: SYNCED / FAILED    │  │
│  └───────────────────────┘  └───────────────────────┘  └────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Component Design Principles

1. **Server-Side Security**: All database credentials, session secrets, and CRM API tokens remain exclusively on the server.
2. **Asynchronous Lead Processing**: Lead forms never block on external CRM network calls. Form submissions persist locally to PostgreSQL (`PENDING`) and trigger an asynchronous background worker (`processLeadQueue`).
3. **Decoupled CRM Adapter Pattern**: The system interfaces with external CRMs via the `CRMAdapter` interface in `lib/crm/adapter.ts`, making CRM vendor changes seamless without modifying frontend code.
4. **Dynamic Search & Answer Engine Optimization**: All industry, service, project, and product pages dynamically generate open graph tags, canonical URLs, and Schema.org JSON-LD structured data.

---

## 3. Data Flow Diagram: Quotation Lead Pipeline

```text
Visitor Fills QuoteForm / LeadForm
       │
       ▼
Client-Side Validation (Honeypot trap + Phone/Email Regex)
       │
       ▼
HTTP POST /api/lead
       │
       ▼
Server Validation & Input Sanitization
       │
       ▼
Prisma Lead Record Created (Status: PENDING)
       │
       ▼
HTTP 201 Response Returned Immediately to Visitor
       │
       ▼ (Async Background Worker)
processLeadQueue(leadId)
       │
       ▼
Update Lead Status -> PROCESSING
       │
       ▼
DefaultCRMAdapter.syncLead(payload)
       │
 ┌─────┴───────────────────────────────┐
 │                                     │
 SUCCESS                             FAILURE
 │                                     │
 ▼                                     ▼
Update Status -> SYNCED               Update Status -> FAILED
Store crmId                           Store syncError & Increment retryCount
                                       │
                                       ▼
                                Available in Admin Retry Dashboard
```
