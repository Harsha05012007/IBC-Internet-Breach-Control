# 🎯 Quick Start: Auto-Popup Extension

## ⚡ One-Time Setup (2 minutes)

### Step 1: Start Flask Server
Open PowerShell and run:
```powershell
cd e:\IBC
python app.py
```
Wait for: `Running on http://127.0.0.1:5000`

### Step 2: Reload Extension in Chrome
1. Open Chrome
2. Go to: `chrome://extensions`
3. Find "IBC – Scam Detector"
4. Click the **Reload** button (circular arrow icon)

### Step 3: Pin Extension to Toolbar
1. Click extension menu icon (🧩)
2. Find "IBC – Scam Detector"
3. Click pin icon to show in toolbar

## ✅ Done! Your extension is now active

---

## 🧪 Test It

1. **Open any website** (e.g., google.com)
2. **Wait 1-2 seconds** for popup to appear automatically
3. **See the threat assessment**:
   - 🟢 SAFE - Good to visit
   - 🟡 SUSPICIOUS - Caution recommended
   - 🔴 DANGEROUS - Avoid this site

## 🎨 What You'll See

When popup appears:
```
┌─ IBC – Scam Detector ─┐
│                       │
│ URL: example.com      │
│                       │
│ 🟢 SAFE              │
│ Risk: 15/100         │
│                       │
│ ✓ No threats found   │
│                       │
│ [🔄 Rescan Website]   │
└───────────────────────┘
```

---

## 🚀 Features

✅ **Auto-Pops on Every Website** - No clicking needed!
✅ **Instant Results** - See threat assessment immediately
✅ **Background Scanning** - Pre-scanned while page loads
✅ **Rescan Anytime** - Manual refresh button available
✅ **Real-Time Detection** - Updated threat database

---

## ⚠️ Important

🔴 **Flask Server MUST be running**: `python app.py`

Without it, extension will show error: "Cannot connect to IBC backend"

---

## 📝 Troubleshooting

**Popup not appearing?**
- Reload extension (chrome://extensions → Reload)
- Check Flask is running
- Try visiting a different website

**Slow results?**
- First visit to a site: Takes 1-2 seconds (live scan)
- Revisiting same site: Instant (cached results)

**Can't see extension icon?**
- It's in toolbar → Click extension menu (🧩)
- Click pin icon to show IBC in toolbar

---

## 🎉 You're All Set!

Your extension is ready to protect you from scams! 

Every website you visit will now be automatically analyzed for threats. Stay safe! 🛡️
