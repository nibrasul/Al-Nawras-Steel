# Al Nawras Steel ME — API Documentation (`API_DOCUMENTATION.md`)

**Date**: August 2026  
**Base URL**: `/api`  

---

## 1. Public API Endpoints

### `POST /api/lead`
Ingests website leads (Quotations, Contact Inquiries, Gated Downloads, Newsletter Signups), validates inputs, stores lead in PostgreSQL, and queues background CRM dispatch.

#### Request Headers
```http
Content-Type: application/json
```

#### Request Body
```json
{
  "firstName": "Mohammed",
  "lastName": "Nibras",
  "email": "nibras@example.com",
  "phone": "+971501234567",
  "company": "Offshore Energy Corp",
  "jobTitle": "Procurement Manager",
  "industry": "Oil & Gas",
  "service": "Piping Solutions",
  "message": "Quotation request for 120T PSL 1 structural spools",
  "source": "quote_form_oil_gas",
  "utmSource": "linkedin",
  "utmMedium": "cpc",
  "utmCampaign": "q3_oilfield",
  "honeypot": ""
}
```

#### Responses
- **201 Created**:
```json
{
  "success": true,
  "message": "Thank you for contacting Al Nawras Steel ME. Your project enquiry has been safely received and our engineering team will respond shortly.",
  "leadId": "c9b8a7f6-e5d4-4c3b-2a1f-0e9d8c7b6a5f"
}
```
- **400 Bad Request**:
```json
{
  "success": false,
  "error": "Please fill in all mandatory fields (First Name, Last Name, Email, Phone, Message)."
}
```

---

### `POST /api/linkedin/conversion`
Proxies client-side conversion events directly to the LinkedIn Conversions API (CAPI) with `eventId` deduplication tokens.

#### Request Body
```json
{
  "eventName": "quote_form_submit",
  "userEmail": "user@example.com",
  "userPhone": "+971501234567",
  "customData": {
    "industry": "Oil & Gas"
  }
}
```

#### Response
```json
{
  "success": true,
  "tracked": true,
  "eventId": "EVT_1724250000000"
}
```

---

## 2. Administrative API Endpoints

### `POST /api/admin/login`
Authenticates admin users, checks password hashes, and sets secure session cookies.

---

### `GET /api/admin/leads`
Fetches lead records, CRM sync statuses (`PENDING`, `PROCESSING`, `SYNCED`, `FAILED`), and filter options for the Admin Dashboard.

---

### `POST /api/admin/leads/retry`
Triggers manual CRM retry sync for failed lead dispatches.

---

### `GET /api/admin/linkedin/posts`
Retrieves LinkedIn highlights stored in CMS.

---

### `POST /api/admin/linkedin/posts`
Creates or updates a LinkedIn highlight entry in the CMS database.
