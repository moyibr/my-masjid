# Google Places API Setup Guide

## Getting Your API Key

Follow these steps to get your Google Places API key:

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Sign in with your Google account
3. Click "Select a Project" → "New Project"
4. Enter project name: "My Mosque App"
5. Click "Create"

### Step 2: Enable Places API

1. In the Google Cloud Console, go to **APIs & Services** → **Library**
2. Search for "Places API"
3. Click on "Places API"
4. Click "Enable"

### Step 3: Create API Key

1. Go to **APIs & Services** → **Credentials**
2. Click "Create Credentials" → "API Key"
3. Your API key will be created and displayed
4. **IMPORTANT**: Click "Restrict Key" to secure it:
   - Under "Application restrictions", select "HTTP referrers (web sites)"
   - Add your domain (for development: `http://localhost:5173/*`)
   - Under "API restrictions", select "Restrict key"
   - Choose "Places API" from the dropdown
5. Click "Save"

### Step 4: Enable Billing (Required)

Google Places API requires billing to be enabled, but includes:
- **$200 free credit per month**
- First 1,000 requests are free
- After that: $17 per 1,000 requests

To enable billing:
1. Go to "Billing" in the left menu
2. Click "Link a billing account"
3. Follow the prompts to add a payment method

### Step 5: Add API Key to Your App

1. Open the `.env` file in your project root
2. Replace `your_api_key_here` with your actual API key:
   ```
   VITE_GOOGLE_PLACES_API_KEY=AIzaSyC...your_actual_key
   ```
3. Save the file
4. **Restart your dev server** (Ctrl+C, then `npm run dev`)

## Testing

After adding your API key:

1. Navigate to "Mosques" page in the app
2. Allow location access when prompted
3. You should see real mosques near your location!

## Troubleshooting

### "API key not found" warning in console
- Make sure you added the key to `.env` file
- Restart the dev server after adding the key
- Check that the key starts with `AIza`

### No mosques appearing
- Check browser console for error messages
- Verify API key is correct
- Make sure Places API is enabled in Google Cloud Console
- Check that billing is enabled

### CORS errors
- The app uses a CORS proxy for development
- For production, you'll need to set up a backend proxy
- Alternative: Use Google Places API (New) which supports CORS

## Cost Monitoring

To monitor your API usage:
1. Go to Google Cloud Console
2. Navigate to "APIs & Services" → "Dashboard"
3. View request metrics and costs

## Alternative: Free Mock Data

If you don't want to use Google Places API, the app will automatically fall back to mock mosque data. Just leave the `.env` file empty or don't add a key.

## Security Note

**Never commit your `.env` file to Git!** The `.gitignore` file is already configured to exclude it.
