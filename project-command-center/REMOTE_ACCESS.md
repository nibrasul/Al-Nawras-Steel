# Remote Access & Deployment Architecture Guide

This document outlines the network connectivity modes, local Wi-Fi mobile access protocols, and future secure production deployment standards for the **Al Nawras Steel Project Command Center**.

---

## 1. Access Modes Overview

| Environment / Mode | Host & Port | URL Format | Target Use Case | Security Level |
| :--- | :--- | :--- | :--- | :--- |
| **Localhost Mode** | `127.0.0.1:3100` | `http://localhost:3100` | Local Mac development | Internal host isolated |
| **Local Wi-Fi LAN** | `0.0.0.0:3100` | `http://<LAN-IP>:3100` | Phone / Tablet testing on same Wi-Fi | Local network trusted |
| **Secure Production** | `HTTPS :443` | `https://command.alnawrassteel.com` | Permanent team remote access | Authenticated & Encrypted |

---

## 2. Local Wi-Fi Network Access (Development & Phone Testing)

To access the Command Center from your phone while running on your Mac:

1. **Ensure Phone & Mac are connected to the same Wi-Fi network.**
2. **Start the Command Center server:**
   ```bash
   cd project-command-center
   npm start
   ```
3. **Terminal Output & QR Code Scan**:
   The terminal automatically detects your local network IP (e.g., `192.168.1.10`) and displays an ASCII QR Code:
   ```text
   =============================================================
    AL NAWRAS STEEL PROJECT COMMAND CENTER & AI MOBILE ASSISTANT 
   =============================================================
    🟢 Server Status    : ONLINE
    💻 Desktop Local    : http://localhost:3100
    📱 Phone on Wi-Fi   : http://192.168.1.10:3100
    ⚡ Host Interface   : 0.0.0.0
    📂 Port             : 3100
    📚 Handbook RAG     : INDEXED (18 Pages Loaded)
    🔄 Real-Time SSE    : ACTIVE (/api/events)
   =============================================================

    📱 SCAN THIS QR CODE ON YOUR PHONE CAMERA TO CONNECT:
   ```
4. **Open the LAN URL on your Phone Camera / Safari / Chrome**:
   - iOS: Open Camera app -> Scan QR Code -> Open `http://192.168.x.x:3100`.
   - Android: Scan QR Code or open Chrome browser.

5. **PWA Installation on iPhone / Android**:
   - Safari on iPhone: Tap **Share** -> **Add to Home Screen**.
   - Chrome on Android: Tap **Menu** -> **Add to Home screen** / **Install App**.
   - The installed PWA uses relative API routes (`window.location.origin`), ensuring seamless API connectivity without hardcoding `localhost`.

> [!WARNING]
> **Local Network Security Boundary**:
> LAN binding (`0.0.0.0`) allows devices on your trusted home/office Wi-Fi network to access port 3100. Do NOT expose port 3100 directly to the public internet via raw router port forwarding.

---

## 3. Future Secure Remote Deployment (Production Architecture)

For permanent remote access without keeping your Mac powered on, deploy the isolated `project-command-center/` directory to a secure server.

### Preferred Architecture Flow:

```text
Phone / Remote Browser
         ↓
    [ HTTPS :443 ]
         ↓
 [ Reverse Proxy (Nginx / Caddy) ]
         ↓
  [ Authentication Guard (JWT / Basic / OAuth) ]
         ↓
 [ Command Center Node.js Server (:3100) ]
         ↓
 [ Persistent Database (PostgreSQL / SQLite) ]
```

### Production Checklist:
1. **Enforce HTTPS Encryption**: Use Let's Encrypt / Cloudflare SSL certificates for TLS encryption.
2. **Implement Authentication**: Require login/password or PIN before rendering the application or granting access to `/api/*` endpoints.
3. **Environment Secrets Protection**: Store `AI_API_KEY`, `CRM_API_KEY`, and database credentials strictly in server environment variables (`.env`). Never send secrets to client browsers.
4. **Strict CORS Policy**: Update `cors()` configuration in `server.js` to allow only authorized domains:
   ```javascript
   const allowedOrigins = [process.env.APP_URL || 'https://command.alnawrassteel.com'];
   app.use(cors({ origin: allowedOrigins }));
   ```

---

## 4. Environment Variables Reference

Configure environment variables in `.env` or system environment:

```env
# Network Server Binding
HOST=0.0.0.0
PORT=3100

# Base URLs
APP_URL=http://localhost:3100
API_URL=http://localhost:3100/api

# AI RAG Engine
AI_PROVIDER=system
AI_MODEL=gemini-3.6-flash
```
