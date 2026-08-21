# Al Nawras Steel ME — Database Schema Specification (`DATABASE_SCHEMA.md`)

**Date**: August 2026  
**ORM**: Prisma 5.22.0  
**Database**: PostgreSQL  

---

## 1. Entity Relationship Diagram (ERD Overview)

```text
┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│     User     │         │   Industry   │         │   Service    │
├──────────────┤         ├──────────────┤         ├──────────────┤
│ id (PK)      │         │ id (PK)      │──┐      │ id (PK)      │──┐
│ email        │         │ slug (UQ)    │  │      │ slug (UQ)    │  │
│ passwordHash │         │ title        │  │      │ title        │  │
│ role (Enum)  │         │ metaTitle    │  │      │ description  │  │
└──────┬───────┘         └──────┬───────┘  │      └──────┬───────┘  │
       │                        │          │             │          │
       ▼                        │          │             │          │
┌──────────────┐                │          │             │          │
│   AuditLog   │                │          │             │          │
├──────────────┤                │          │             │          │
│ id (PK)      │                │          │             │          │
│ userId (FK)  │                │          │             │          │
│ action       │                │          │             │          │
│ details      │                │          │             │          │
└──────────────┘                │          │             │          │
                                ▼          │             ▼          │
                         ┌──────────────┐  │      ┌──────────────┐  │
                         │  CaseStudy   │  └─────►│   Product    │  │
                         ├──────────────┤         ├──────────────┤  │
                         │ id (PK)      │         │ id (PK)      │  │
                         │ slug (UQ)    │         │ slug (UQ)    │  │
                         │ industryId   │         │ serviceId    │◄─┘
                         │ serviceId    │         └──────────────┘
                         └──────────────┘
```

---

## 2. Core Model Definitions

### `User`
Stores administrative accounts and role permissions.
- `id` (String, PK, UUID)
- `email` (String, Unique)
- `passwordHash` (String)
- `name` (String)
- `role` (Role Enum: `SUPER_ADMIN`, `CONTENT_MANAGER`, `LEAD_MANAGER`, `SALES`, `SEO_MANAGER`)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### `Lead`
Stores persistent incoming project leads and CRM queue sync states.
- `id` (String, PK, UUID)
- `firstName` (String)
- `lastName` (String)
- `email` (String)
- `phone` (String)
- `company` (String, Optional)
- `jobTitle` (String, Optional)
- `industry` (String, Optional)
- `service` (String, Optional)
- `product` (String, Optional)
- `message` (String)
- `source` (String, Default: `"website"`)
- `utmSource` (String, Optional)
- `utmMedium` (String, Optional)
- `utmCampaign` (String, Optional)
- `status` (LeadStatus Enum: `PENDING`, `PROCESSING`, `SYNCED`, `FAILED`)
- `crmId` (String, Optional)
- `syncError` (String, Optional)
- `retryCount` (Int, Default: `0`)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### `Industry`
Core industry sector management.
- `id` (String, PK, UUID)
- `slug` (String, Unique)
- `title` (String)
- `metaTitle` (String)
- `metaDesc` (String)
- `heroText` (String)
- `challenges` (String, JSON)
- `capabilities` (String, JSON)
- `published` (Boolean, Default: `true`)
- `createdAt` (DateTime)

### `Service`
Technical steel fabrication capabilities.
- `id` (String, PK, UUID)
- `slug` (String, Unique)
- `title` (String)
- `description` (String)
- `process` (String, Optional)
- `materials` (String, Optional)
- `published` (Boolean, Default: `true`)
- `industryId` (String, Optional, FK -> `Industry`)
- `createdAt` (DateTime)

### `CaseStudy`
Detailed project engineering case studies.
- `id` (String, PK, UUID)
- `slug` (String, Unique)
- `title` (String)
- `category` (String)
- `description` (String)
- `challenge` (String, Optional)
- `solution` (String, Optional)
- `outcome` (String, Optional)
- `imageUrl` (String, Optional)
- `published` (Boolean, Default: `true`)
- `industryId` (String, Optional, FK -> `Industry`)
- `serviceId` (String, Optional, FK -> `Service`)
- `createdAt` (DateTime)

### `LinkedInHighlight`
LinkedIn posts and executive updates.
- `id` (String, PK, UUID)
- `author` (String)
- `position` (String)
- `postExcerpt` (String)
- `publishedDate` (DateTime)
- `imageUrl` (String, Optional)
- `postUrl` (String)
- `category` (String, Optional)
- `featured` (Boolean, Default: `false`)
- `displayOrder` (Int, Default: `0`)
- `createdAt` (DateTime)

### `Newsletter`
Quarterly company publications.
- `id` (String, PK, UUID)
- `quarter` (String)
- `year` (Int)
- `title` (String)
- `pdfUrl` (String)
- `coverImage` (String, Optional)
- `highlights` (String, Optional)
- `published` (Boolean, Default: `true`)
- `createdAt` (DateTime)
