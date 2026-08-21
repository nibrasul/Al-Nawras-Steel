# Al Nawras Steel ME — Enterprise CRM Integration Architecture (`CRM_INTEGRATION.md`)

**Date**: August 2026  
**Module**: `lib/crm/adapter.ts` & `lib/crm/queue.ts`  

---

## 1. CRM Integration Architecture

The Al Nawras Steel platform utilizes a **Provider-Agnostic Adapter Pattern** to decouple frontend form submissions from external CRM providers (e.g. Salesforce, Hubspot, Dynamics 365, Zoho CRM, or custom Enterprise APIs).

```text
Visitor Submission
       │
       ▼
Local Database Insertion (`Lead` table in PostgreSQL, status: `PENDING`)
       │
       ▼
Async Worker Execution (`processLeadQueue`)
       │
       ▼
Status updated to `PROCESSING`
       │
       ▼
Adapter Dispatch (`DefaultCRMAdapter.syncLead`)
       │
 ┌─────┴───────────────────────────────┐
 │                                     │
 SUCCESS                             FAILURE
 │                                     │
 ▼                                     ▼
Status -> `SYNCED`                    Status -> `FAILED`
Store `crmId`                         Store `syncError` & increment `retryCount`
                                       │
                                       ▼
                                Admin Retry Queue (`/admin`)
```

---

## 2. CRM Field Mapping

```text
Website Field       → CRM Field Name       Data Type

id                  → External_Lead_ID__c  String (UUID)
firstName           → FirstName            String
lastName            → LastName             String
email               → Email                String (Email)
phone               → Phone                String
company             → Company              String
jobTitle            → Title                String
industry            → Industry             String
service             → Service_Interest__c  String
product             → Product_Interest__c  String
message             → Description          String (Text)
source              → LeadSource           String
utmSource           → UTM_Source__c        String
utmMedium           → UTM_Medium__c        String
utmCampaign         → UTM_Campaign__c      String
createdAt           → CreatedDate          DateTime
```

---

## 3. CRM Security & Credentials

- All CRM API URLs, access tokens, and bearer credentials are stored in environment variables (`CRM_API_URL`, `CRM_API_KEY`, `CRM_CLIENT_ID`, `CRM_CLIENT_SECRET`).
- **No browser access**: Credentials are never exposed to client-side bundles. All CRM requests originate server-side from Next.js API route handlers.
- **Audit Masking**: System logs mask access keys and sensitive PII to prevent credential leakage.
