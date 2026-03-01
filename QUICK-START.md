# ⚡ Quick Start - 5 Minutes Setup

## 🎯 Goal

Get your Multi-Web Viewer working with ANY website (including those that block iframes).

## 📝 Quick Steps

### 1️⃣ Create Cloudflare Worker (3 minutes)

```bash
1. Go to: https://dash.cloudflare.com/sign-up
2. Sign up (free, no credit card needed)
3. Click "Workers & Pages" → "Create Application" → "Create Worker"
4. Name it: "web-proxy"
5. Click "Deploy"
```

### 2️⃣ Deploy Proxy Code (2 minutes)

```bash
1. Click "Edit Code"
2. Delete all existing code
3. Copy ALL code from: proxy-worker.js
4. Paste it in the editor
5. Click "Save and Deploy"
6. Copy your worker URL (e.g., https://web-proxy.yourname.workers.dev)
```

### 3️⃣ Configure Viewer (30 seconds)

Open `visor-multi-web.html` and replace this line:

```javascript
// BEFORE:
const PROXY_URL = 'YOUR_CLOUDFLARE_WORKER_URL';

// AFTER (use your actual URL):
const PROXY_URL = 'https://web-proxy.yourname.workers.dev';
```

### 4️⃣ Test It! (30 seconds)

```bash
1. Open visor-multi-web.html in your browser
2. Type: singularu.com
3. Press Enter
4. It should load! 🎉
```

## ✅ Success Checklist

- [ ] Cloudflare account created
- [ ] Worker deployed
- [ ] Worker URL copied
- [ ] PROXY_URL updated in HTML file
- [ ] Tested with a blocked site

## 🆘 Quick Troubleshooting

**"Proxy not configured" warning?**
→ Check that you replaced `YOUR_CLOUDFLARE_WORKER_URL` with your actual URL

**Site still not loading?**
→ Visit your worker URL directly to verify it's working

**Need detailed help?**
→ Read `SETUP-PROXY.md` for step-by-step instructions

---

**Total Time:** ~5 minutes
**Cost:** $0 (Free forever with Cloudflare)
**Benefit:** Load ANY website in your viewer! 🚀
