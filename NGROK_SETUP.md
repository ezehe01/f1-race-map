# ngrok Setup for F1 2026 ArcGIS Map

## Quick Start

### 1. Install ngrok
```powershell
.\setup-ngrok.ps1
```

This downloads and extracts ngrok to `f1-2026-arcgis-map/ngrok.exe`.

### 2. Create ngrok Account (Free)
1. Go to: https://dashboard.ngrok.com/signup
2. Sign up with email or GitHub
3. Verify your email

### 3. Get Your Auth Token
1. After signup, go to: https://dashboard.ngrok.com/get-started/your-authtoken
2. Copy your auth token

### 4. Configure ngrok Locally
```powershell
cd f1-2026-arcgis-map
.\ngrok.exe config add-authtoken YOUR_AUTH_TOKEN_HERE
```

### 5. Start the Tunnel
```powershell
.\start-ngrok.ps1
```

You'll see output like:
```
ngrok                                                       (Ctrl+C to quit)

Session Status                online
Account                       your-email@example.com
Version                        3.x.x
Region                        us
Forwarding                    https://abc123def456.ngrok.io -> http://localhost:8787
```

### 6. Update ArcGIS App Settings
1. Go to ArcGIS Online app settings
2. Add the ngrok URL as a redirect URI:
   ```
   https://abc123def456.ngrok.io
   ```
3. Save

### 7. Open the App
1. Open browser to the ngrok HTTPS URL: `https://abc123def456.ngrok.io`
2. Click **Sign In**
3. Complete ArcGIS authentication

---

## How It Works

- **ngrok tunnel**: Forwards traffic from a public HTTPS URL to your local server
- **Local server**: Serves F1 map files on `localhost:8787`
- **ArcGIS OAuth**: Redirects back through ngrok URL to your app

---

## Troubleshooting

**ngrok won't start**
- Verify auth token is set: `.\ngrok.exe config check`
- Check internet connection
- Restart PowerShell

**"Bad Host Header" or redirect errors**
- Make sure ngrok URL in ArcGIS app settings matches the URL ngrok is showing
- Try a fresh sign-in after updating ArcGIS settings

**Each run creates a new URL**
- ngrok free tier generates new URLs each session
- Upgrade to paid tier if you need a fixed URL
- Or update ArcGIS each time (dev only)

---

## Production Deployment

Once you deploy to GitHub Pages / Netlify:
- Use the production HTTPS URL in ArcGIS app settings
- You won't need ngrok anymore
