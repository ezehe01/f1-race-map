# ArcGIS Online Authentication Setup

## 1. Register OAuth App in ArcGIS
1. Sign in to ArcGIS Online.
2. Go to Content > New item > Application (or Developer Credentials, depending on your org view).
3. Create an OAuth 2.0 app and copy the App ID.
4. Add this redirect/origin for local development:
  - `http://localhost:8787`

## 2. Configure the App Locally
1. Open `arcgis-config.js`.
2. Set `oauthAppId` to your ArcGIS App ID.
3. Keep `portalUrl` as `https://www.arcgis.com` unless you use ArcGIS Enterprise.

## 3. Launch and Test
1. Run VS Code task: `Launch F1 Map (One Click)`.
2. Click **Sign In** in the app.
3. Complete ArcGIS login.
4. Confirm the Sign In button changes to Sign Out.

## 4. Deployment Notes
When deploying (GitHub Pages/Netlify/etc.), add your deployed URL to authorized redirect/origins in ArcGIS.

## Troubleshooting
- Error about invalid redirect URI:
  - Ensure your exact URL is listed in ArcGIS app settings.
- Sign-in popup blocked:
  - Allow popups for your local/deployed domain.
- Sign-in button does nothing:
  - Verify `oauthAppId` is not the placeholder.
