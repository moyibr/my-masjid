# ngrok Quick Setup Guide - Share Your App Now!

## Step 1: Sign Up for ngrok (30 seconds)

1. Go to https://ngrok.com/
2. Click "Sign up" (top right)
3. Sign up with Google or GitHub (fastest)

## Step 2: Get Your Auth Token

1. After signing in, you'll see your dashboard
2. Copy the auth token shown (looks like: `2a...xyz`)
3. Or go to: https://dashboard.ngrok.com/get-started/your-authtoken

## Step 3: Authenticate ngrok (One-time only)

Open a **NEW terminal** and run:

```bash
ngrok config add-authtoken YOUR_TOKEN_HERE
```

Replace `YOUR_TOKEN_HERE` with your actual token from step 2.

## Step 4: Start ngrok

In the **SAME NEW terminal**, run:

```bash
ngrok http 5173
```

## Step 5: Share the URL! 🎉

You'll see output like this:

```
Session Status                online
Account                       Your Name (Plan: Free)
Version                       3.x.x
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://abc-123-xyz.ngrok-free.app -> http://localhost:5173

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
```

**COPY THIS URL**: `https://abc-123-xyz.ngrok-free.app`

👉 **Send this URL to your friend - they can open it in their browser immediately!**

## Important Notes

✅ **Your dev server must stay running** (already running on port 5173)
✅ **ngrok window must stay open** (don't close it)
✅ **URL is temporary** - expires when you close ngrok
✅ **Free tier**: Your friend might see an ngrok warning page first (they can click "Visit Site")

## To Stop Sharing

Press `Ctrl + C` in the ngrok terminal window.

## Troubleshooting

### "Command not found: ngrok"
The global install might not be in PATH. Try:
```bash
npx ngrok http 5173
```

### "Authentication required"
Run the auth command from Step 3 again.

### Friend sees "tunnel not found"
- Make sure your dev server is still running on port 5173
- Restart ngrok

## Quick Commands Reference

```bash
# Start ngrok (after setup)
ngrok http 5173

# Start with custom subdomain (requires paid plan)
ngrok http 5173 --subdomain=my-mosque

# View connections dashboard
# Open: http://localhost:4040
```

---

## What Your Friend Will See

Your friend will be able to:
- ✅ View the app exactly as you see it
- ✅ Browse all pages (Home, Prayer Times, Mosques, etc.)
- ✅ See real-time updates as you make changes
- ✅ Use all features (location-based prayer times, mosque finder, etc.)

The app runs on YOUR computer, but they access it through the ngrok URL!

---

**Need Help?** The ngrok terminal shows live connection logs - you can see when your friend connects!
