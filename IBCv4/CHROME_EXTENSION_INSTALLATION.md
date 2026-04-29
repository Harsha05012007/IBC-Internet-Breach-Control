# 📦 HOW TO ADD IBC EXTENSION TO CHROME - COMPLETE GUIDE

## ⚡ QUICK VERSION (2 Minutes)

### Step 1: Type Extension URL in Chrome
```
chrome://extensions
```

### Step 2: Enable Developer Mode
- Look for toggle in **top-right corner**
- Click it → Should turn **BLUE**

### Step 3: Load Unpacked
- Click **"Load unpacked"** button
- Select: **e:\IBC\extension**
- Click **"Select Folder"**

### Step 4: Done!
- IBC extension now appears in your extensions
- Click the icon to scan websites

---

## 📖 DETAILED STEP-BY-STEP GUIDE

### What You'll Need:
- Google Chrome browser (or Edge/Brave)
- IBC extension folder (e:\IBC\extension)
- 2-3 minutes of time

---

## 🎯 INSTALLATION STEPS (WITH PICTURES DESCRIPTION)

### **STEP 1: Open Chrome Extensions**

**Method A: Type in Address Bar**
```
1. Click Chrome address bar
2. Type: chrome://extensions
3. Press Enter
```

**Method B: Use Chrome Menu**
```
1. Click 3-dot menu (top-right)
2. Select: More tools
3. Click: Extensions
```

**What You'll See:**
```
Page header: "Extensions"
List of installed extensions
Toggle for "Developer mode" (top-right)
```

---

### **STEP 2: Enable Developer Mode**

**Important:** This must be turned ON

```
Location: Top-right corner of Extensions page
Label: "Developer mode"
Action: Click the toggle
Result: Toggle turns BLUE
```

**Why?** This allows loading unpacked (unzipped) extensions

---

### **STEP 3: Load Unpacked Extension**

**After Developer Mode is ON**, new button appears:

```
Button Text: "Load unpacked"
Location: Top-left area of page
Action: Click it
```

**File Browser Opens:**
```
Navigate to: e:\IBC\extension
(This folder contains manifest.json, popup.html, etc.)
Click: "Select Folder" button
```

**Files Inside e:\IBC\extension:**
```
✓ manifest.json          (Config file)
✓ popup.html            (Popup page)
✓ popup.js              (Popup script)
✓ popup.css             (Popup styling)
✓ icon-128.svg          (Extension icon)
```

---

### **STEP 4: Verify Installation**

**The extension appears in your list:**

```
Card showing:
- IBC icon
- "IBC – Scam Detector"
- "Intelligent Breach Control..."
- Enabled toggle (ON)
- Reload button
- Remove button
```

**Extension icon appears in Chrome toolbar:**
```
Top-right corner → ⚔️ IBC icon
Can click it to test
```

---

## 🧪 TESTING THE EXTENSION

### Basic Test:

```
1. Go to any website (e.g., google.com)
2. Look for IBC icon in toolbar (⚔️)
3. Click the icon
4. Popup opens showing current URL
5. Click "🔍 Scan Website" button
6. See security assessment
```

### Expected Results:

```
✅ Popup shows: Current URL
✅ Popup shows: "🔍 Scan Website" button
✅ Popup shows: IBC branding
✅ Button click → Starts scanning
✅ Results show: Risk badge + meter + score
```

---

## 🔧 TROUBLESHOOTING

### Problem: "Can't find Load Unpacked Button"

**Solution:**
```
1. Reload the page (F5)
2. Make sure "Developer mode" toggle is BLUE
3. If still missing, toggle it off then back on
4. Wait a moment for page to update
```

### Problem: "Error Loading Extension"

**Possible causes:**
```
1. ❌ Wrong folder selected
   ✅ Must select: e:\IBC\extension

2. ❌ manifest.json is missing
   ✅ Check the folder contains all files

3. ❌ Invalid manifest.json
   ✅ File should have valid JSON format
```

**Solution:**
```
1. Delete the failed extension
2. Click "Remove" button
3. Reload chrome://extensions
4. Try loading again
5. Make sure path is correct
```

### Problem: "Extension icon not showing in toolbar"

**Solution:**
```
1. Click Extensions icon (puzzle piece) in toolbar
2. Find IBC in the list
3. Click pin icon next to it
4. IBC icon now appears in toolbar
```

### Problem: "Website Scanning Returns Error"

**Solution:**
```
1. Make sure Flask server is running
2. Flask must be running: python app.py
3. Server must be at: http://127.0.0.1:5000
4. Check browser console (F12) for errors
```

---

## 🎯 WHAT THE EXTENSION DOES

### When You Click The Icon:

**Popup Shows:**
```
┌─────────────────────┐
│  ⚔️  IBC             │
│   Security Scanner  │
├─────────────────────┤
│ Current URL:        │
│ https://google.com  │
├─────────────────────┤
│ 🔍 Scan Website     │
├─────────────────────┤
│ 📊 Open Dashboard   │
└─────────────────────┘
```

### When You Click "Scan Website":

**Results Display:**
```
┌────────────────────────┐
│ 🟢 LIKELY SAFE         │
├────────────────────────┤
│ Security Score: 15/100 │
│ ████░░░░░░░░░░░░░░░░  │
├────────────────────────┤
│ No issues detected     │
└────────────────────────┘
```

### Color Coding:

```
🟢 GREEN (0-30)     → SAFE
   "Likely Safe"
   "Browse normally"

🟡 YELLOW (31-60)   → SUSPICIOUS
   "Moderate Risk"
   "Use caution"

🔴 RED (61-100)     → DANGEROUS
   "High Risk"
   "Don't visit"
```

---

## 🚀 ADVANCED TIPS

### Pin Extension to Toolbar (Easy Access)

```
1. Click Extensions icon (puzzle piece)
2. Find "IBC – Scam Detector"
3. Click pin icon next to it
4. IBC now always visible in toolbar
```

### Check Extension Details

```
1. Go to chrome://extensions
2. Click "Details" on IBC card
3. See:
   - Version
   - Permissions
   - File size
   - Install date
```

### Reload Extension (After Updates)

```
1. Go to chrome://extensions
2. Find IBC extension
3. Click circular reload icon
4. Extension reloads
```

### Remove Extension

```
1. Go to chrome://extensions
2. Find IBC extension
3. Click "Remove" button
4. Confirm removal
```

---

## 📱 WORKS ON THESE BROWSERS

✅ Google Chrome  
✅ Microsoft Edge  
✅ Brave Browser  
✅ Opera Browser  

(Any Chromium-based browser supporting Manifest v3)

---

## ❓ FAQ

**Q: Is the extension safe?**
A: Yes! It's a development version. All scanning happens locally on your computer.

**Q: Do I need to keep Chrome open?**
A: Only while using it. Close Chrome to stop the extension.

**Q: Can I uninstall it?**
A: Yes, click "Remove" in chrome://extensions

**Q: Does it track my browsing?**
A: No. All processing is local. No data is collected or sent anywhere.

**Q: Can I use it on mobile?**
A: Not on phones. Chrome extensions only work on desktop Chrome.

**Q: What if Flask crashes?**
A: Restart Flask: `python app.py` in the e:\IBC folder

**Q: Can I share the extension?**
A: Not publicly (it's for local development). You can install it on your other computers using same steps.

---

## 🔒 SECURITY & PRIVACY

### What The Extension Can See:
```
✅ Current website URL
✅ Website you're visiting
```

### What The Extension CANNOT Do:
```
❌ Track your browsing
❌ Steal passwords
❌ Read your data
❌ Upload anything
❌ Change website content
```

### Backend Communication:
```
Only communicates with:
→ http://127.0.0.1:5000 (your local Flask server)
→ NO external internet
→ NO cloud services
```

---

## 📞 GETTING HELP

### If something doesn't work:

1. **Check Extension Console:**
   ```
   Right-click IBC icon
   Select "Inspect popup"
   Look at Console tab for errors
   ```

2. **Check Flask Server:**
   ```
   Must be running: python app.py
   Must show: "Running on http://127.0.0.1:5000"
   ```

3. **Try Reloading:**
   ```
   Reload extension: Click reload icon
   Clear cache: Ctrl+Shift+Delete
   Restart Flask server
   ```

4. **Try Different URL:**
   ```
   Test on: google.com (known safe)
   Then try suspicious URLs
   ```

---

## ✅ CHECKLIST

Before you start:
- [ ] Chrome browser installed
- [ ] Python Flask running (python app.py)
- [ ] e:\IBC\extension folder exists
- [ ] Has 5+ minutes
- [ ] IBC folder path is correct

During installation:
- [ ] Developer mode toggle is BLUE
- [ ] Load unpacked button is visible
- [ ] Selected correct folder (e:\IBC\extension)
- [ ] No error messages appear

After installation:
- [ ] IBC appears in extensions list
- [ ] IBC icon in toolbar (or Extensions menu)
- [ ] Can click icon without errors
- [ ] Popup opens and shows URL
- [ ] Scan button works

---

## 🎉 YOU'RE DONE!

Your extension is now installed and ready to use!

### Next Steps:
1. Go to any website
2. Click IBC icon
3. Click "Scan Website"
4. See instant security assessment
5. Tell your friends about IBC!

---

**Questions?** Check browser console (F12) for error messages  
**Still stuck?** Make sure Flask is running: `python app.py`  
**Version:** IBC v2.0  
**Date:** January 24, 2026
