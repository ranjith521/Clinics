# Network Access Guide - TruCare Clinics

## Access Application from Other Devices on Same WiFi

Your computer's local IP address: **192.168.0.3**

---

## Quick Start

### 1. **Start Backend Server** (in one terminal)

```powershell
cd C:\RnD\Practice\AI_Prompt_Engineering\SPA\Clinics\backend
.\.venv\Scripts\Activate.ps1
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

**Important:** `--host 0.0.0.0` allows connections from other devices on the network.

---

### 2. **Start Frontend Server** (in another terminal)

```powershell
cd C:\RnD\Practice\AI_Prompt_Engineering\SPA\Clinics\frontend
npx ng serve --host 0.0.0.0 --port 4200 --disable-host-check
```

**Important:** 
- `--host 0.0.0.0` allows network access
- `--disable-host-check` allows access from other devices without Angular's host check warning

---

### 3. **Update Frontend Environment (One-time)**

Before running the frontend, update the API URL to use your IP address:

**File:** `frontend/src/environments/environment.ts`

Change:
```typescript
apiUrl: 'http://localhost:8000/api',
```

To:
```typescript
apiUrl: 'http://192.168.0.3:8000/api',
```

---

## Access from Other Devices

### On Your Computer:
- Frontend: http://localhost:4200 or http://192.168.0.3:4200
- Backend API: http://localhost:8000/docs or http://192.168.0.3:8000/docs

### On Mobile/Tablet/Other Computers (same WiFi):
- Frontend: **http://192.168.0.3:4200**
- Backend API: http://192.168.0.3:8000/docs

---

## Firewall Configuration (Windows)

If you can't access from other devices, you may need to allow the ports through Windows Firewall:

### Option 1: PowerShell (Run as Administrator)

```powershell
# Allow port 8000 (Backend)
New-NetFirewallRule -DisplayName "TruCare Backend" -Direction Inbound -LocalPort 8000 -Protocol TCP -Action Allow

# Allow port 4200 (Frontend)
New-NetFirewallRule -DisplayName "TruCare Frontend" -Direction Inbound -LocalPort 4200 -Protocol TCP -Action Allow
```

### Option 2: Windows Firewall GUI

1. Open **Windows Defender Firewall**
2. Click **Advanced settings**
3. Click **Inbound Rules** → **New Rule**
4. Select **Port** → Next
5. Enter port **8000** (or **4200**) → Next
6. Select **Allow the connection** → Next
7. Check all profiles → Next
8. Name it "TruCare Backend" (or "Frontend") → Finish

---

## Testing

### From Your Mobile Device:

1. Ensure your phone/tablet is connected to the **same WiFi network**
2. Open browser (Chrome/Safari)
3. Navigate to: **http://192.168.0.3:4200**
4. You should see the TruCare Clinics application!

---

## Troubleshooting

### Can't access from mobile device?

1. **Check WiFi:** Both devices on same network?
2. **Check Firewall:** Allow ports 4200 and 8000
3. **Check IP:** Run `ipconfig` to verify IP hasn't changed
4. **Restart servers** with `--host 0.0.0.0` flag

### Backend not responding?

- Verify CORS is configured (already done)
- Check if backend is running with `--host 0.0.0.0`
- Check backend logs for errors

### Frontend shows errors?

- Make sure `environment.ts` has the correct IP address
- Restart the Angular dev server after changing environment files

---

## Reverting to Localhost

To go back to localhost-only access:

1. **Stop both servers** (Ctrl+C)
2. **Update environment.ts** back to:
   ```typescript
   apiUrl: 'http://localhost:8000/api',
   ```
3. **Start backend:**
   ```powershell
   uvicorn main:app --reload
   ```
4. **Start frontend:**
   ```powershell
   npx ng serve
   ```

---

## Security Note

⚠️ **Important:** This configuration is for **development/testing only**. 

- Anyone on your WiFi network can access the application
- Don't use this setup on public WiFi
- For production, use proper domain names, HTTPS, and authentication

---

## Need Different IP?

If your IP address changes (common with DHCP):

1. Run: `ipconfig | Select-String "IPv4"`
2. Update the IP in:
   - `frontend/src/environments/environment.ts`
   - `backend/app/core/config.py` (ALLOWED_ORIGINS)
3. Restart both servers
