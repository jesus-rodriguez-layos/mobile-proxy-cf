# 🚀 Setup Guide: Cloudflare Worker Proxy

This guide will help you deploy a free proxy to bypass iframe restrictions.

## 📋 What You'll Need

- A free Cloudflare account (sign up at https://cloudflare.com)
- 10-15 minutes

## 🎯 Step-by-Step Instructions

### Step 1: Create Cloudflare Account

1. Go to https://dash.cloudflare.com/sign-up
2. Sign up with your email
3. Verify your email address
4. Log in to your dashboard

### Step 2: Create a Worker

1. In the Cloudflare dashboard, click **"Workers & Pages"** in the left sidebar
2. Click **"Create Application"**
3. Select **"Create Worker"**
4. Give it a name (e.g., `web-proxy` or `multi-web-proxy`)
5. Click **"Deploy"**

### Step 3: Deploy the Proxy Code

1. After deployment, click **"Edit Code"** button
2. You'll see a code editor with some default code
3. **Delete ALL the existing code**
4. Open the `proxy-worker.js` file from this folder
5. **Copy ALL the code** from `proxy-worker.js`
6. **Paste it** into the Cloudflare editor
7. Click **"Save and Deploy"** (top right corner)

### Step 4: Get Your Worker URL

1. After saving, you'll see your worker URL at the top
2. It will look like: `https://web-proxy.your-subdomain.workers.dev`
3. **Copy this URL** (you'll need it in the next step)

### Step 5: Configure the Viewer

1. Open `visor-multi-web.html` in a text editor
2. Find this line (around line 700):
   ```javascript
   const PROXY_URL = 'YOUR_CLOUDFLARE_WORKER_URL';
   ```
3. Replace `YOUR_CLOUDFLARE_WORKER_URL` with your actual worker URL:
   ```javascript
   const PROXY_URL = 'https://web-proxy.your-subdomain.workers.dev';
   ```
4. Save the file

### Step 6: Test It!

1. Open `visor-multi-web.html` in your browser
2. Try loading a site that normally blocks iframes:
   - `singularu.com`
   - `google.com`
   - `facebook.com`
3. They should now load successfully! 🎉

## ✅ Verification

To verify your proxy is working:

1. Visit your worker URL directly in a browser
2. You should see a welcome page with instructions
3. Try: `https://your-worker-url.workers.dev/?url=https://example.com`
4. You should see example.com content

## 🆓 Free Tier Limits

Cloudflare Workers free tier includes:

- ✅ **100,000 requests per day**
- ✅ **Unlimited workers**
- ✅ **No credit card required**

This is more than enough for personal use!

## ⚠️ Important Notes

### Legal Considerations

- This proxy is for **personal use only**
- Respect website terms of service
- Don't use it to bypass paywalls or scrape content
- Some websites may block your proxy if they detect it

### Performance

- First load might be slower (proxy fetches content)
- Subsequent loads are usually faster
- Some interactive features might not work perfectly

### Limitations

- JavaScript-heavy sites might have issues
- Some authentication systems won't work
- Video streaming might be limited

## 🐛 Troubleshooting

### "Proxy not configured" warning

- Make sure you replaced `YOUR_CLOUDFLARE_WORKER_URL` with your actual URL
- Check that the URL starts with `https://`
- No trailing slash at the end

### Site still not loading

- Some sites have additional protections
- Try a different site to verify proxy works
- Check browser console for errors (F12)

### Worker not deploying

- Make sure you copied ALL the code from `proxy-worker.js`
- Check for syntax errors in the editor
- Try refreshing the Cloudflare dashboard

## 🔧 Advanced Configuration

### Custom Domain (Optional)

You can use your own domain instead of `.workers.dev`:

1. Add your domain to Cloudflare
2. Go to Workers & Pages → your worker
3. Click "Triggers" → "Add Custom Domain"
4. Follow the instructions

### Rate Limiting (Optional)

To prevent abuse, you can add rate limiting in the worker code.

### Caching (Optional)

You can add caching to improve performance for frequently accessed sites.

## 📚 Additional Resources

- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Workers Examples](https://developers.cloudflare.com/workers/examples/)
- [Community Forum](https://community.cloudflare.com/c/developers/workers/40)

## 💬 Need Help?

If you encounter issues:

1. Check the browser console (F12) for errors
2. Visit your worker URL directly to see if it's running
3. Verify the PROXY_URL is set correctly in the HTML file

---

**That's it!** You now have a working proxy that bypasses iframe restrictions. Enjoy your Multi-Web Viewer! 🎉
