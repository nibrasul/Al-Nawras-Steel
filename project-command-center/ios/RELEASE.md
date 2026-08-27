# Release & Deployment Protocol — Native iOS Companion App

## Deployment Architecture
For production usage over cellular or remote Wi-Fi, deploy the Command Center API behind HTTPS:

```text
iPhone
   ↓ HTTPS
https://command.alnawrassteel.me/api/v1
   ↓
Express REST Server (Port 3100)
   ↓
Neon PostgreSQL
```

This makes the iOS app accessible anywhere while keeping Neon credentials safe on the server.
