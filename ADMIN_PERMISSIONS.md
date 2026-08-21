# Al Nawras Steel ME — RBAC & Admin Permissions (`ADMIN_PERMISSIONS.md`)

**Date**: August 2026  
**Security Standard**: Role-Based Access Control (RBAC)  

---

## 1. Role Definitions

| Role | Target Persona | Access Level & Scope |
|---|---|---|
| `SUPER_ADMIN` | Executive / IT Director | Full system privileges, User management, RBAC configuration, System settings, Audit log inspection. |
| `CONTENT_MANAGER` | Marketing & Communications | Create, edit, publish, or archive Industries, Services, Case Studies, Products, Newsletters, and LinkedIn Posts. |
| `LEAD_MANAGER` | Sales Operations | View leads, inspect CRM queue status, trigger manual CRM sync retries, download lead exports. |
| `SALES` | Commercial Estimators | View assigned leads and quote details (read-only access to CRM sync status). |
| `SEO_MANAGER` | Digital Marketing / SEO Specialist | Manage meta titles, meta descriptions, canonical URLs, AEO FAQ schemas, and Google verification codes. |

---

## 2. Permission Matrix

| Permission Key | Description | SUPER_ADMIN | CONTENT_MANAGER | LEAD_MANAGER | SALES | SEO_MANAGER |
|---|---|:---:|:---:|:---:|:---:|:---:|
| `content.read` | View CMS content | ✓ | ✓ | ✓ | ✓ | ✓ |
| `content.create` | Create CMS entities | ✓ | ✓ | ✗ | ✗ | ✗ |
| `content.update` | Edit CMS entities | ✓ | ✓ | ✗ | ✗ | ✗ |
| `content.delete` | Delete/Archive CMS | ✓ | ✓ | ✗ | ✗ | ✗ |
| `leads.read` | View incoming leads | ✓ | ✓ | ✓ | ✓ | ✗ |
| `crm.retry` | Manual CRM sync retry | ✓ | ✗ | ✓ | ✗ | ✗ |
| `seo.manage` | Edit SEO / AEO fields | ✓ | ✓ | ✗ | ✗ | ✓ |
| `users.manage` | Create/edit users | ✓ | ✗ | ✗ | ✗ | ✗ |
| `audit.read` | Read system audit logs | ✓ | ✗ | ✗ | ✗ | ✗ |

---

## 3. Password Policy & Session Hashing

- **Hashing Algorithm**: `bcryptjs` with salt round `10`.
- **Session Duration**: Encrypted HTTP-only cookies expiring in 24 hours.
- **Server Authorization**: Every `/api/admin/*` endpoint verifies `role` claims prior to DB queries.
