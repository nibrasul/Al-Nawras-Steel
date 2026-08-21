# Al Nawras Steel ME — Deployment Architecture (`DEPLOYMENT.md`)

**Date**: August 2026  
**Hosting Target**: Vercel / Node.js Container  

---

## 1. Environment Variable Architecture (`.env.example`)

```env
# Node & Environment
NODE_ENV=production

# PostgreSQL Database Connection
DATABASE_URL="postgresql://username:password@localhost:5432/alnawras_db?schema=public"

# Admin Authentication & Sessions
SESSION_SECRET="super-secret-production-random-token-change-this"

# Enterprise CRM Integration
CRM_API_URL="https://api.crm.alnawrassteel.com/v1/leads"
CRM_API_KEY="crm_live_sk_89f7a6b5c4d3e2f1"
CRM_CLIENT_ID="alnawras_web_app"
CRM_CLIENT_SECRET="crm_live_secret_key"

# LinkedIn Marketing & Attribution
NEXT_PUBLIC_LINKEDIN_PARTNER_ID="1234567"
LINKEDIN_CAPI_TOKEN="linkedin_capi_access_token"

# Analytics & Verification
GA4_MEASUREMENT_ID="G-XXXXXXXXXX"
GSC_VERIFICATION_TOKEN="google-site-verification-token-string"
```

---

## 2. Production Build Sequence

```bash
# 1. Install dependencies
npm ci

# 2. Generate Prisma ORM Client
npx prisma generate

# 3. Apply DB migrations
npx prisma db push

# 4. Build production bundle
npm run build

# 5. Start production server
npm run start
```
