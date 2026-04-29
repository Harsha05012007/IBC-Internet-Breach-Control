# 🛡️ IBC – Intelligent Breach Control

A comprehensive cybersecurity fraud detection and awareness platform built with Flask, providing real-time scam detection, voice fraud alerts, website security analysis, and emergency support resources for Indian users.

---

## 🎯 Features Overview

### 1. **Message & SMS Scam Detection**
- Real-time analysis of text messages for phishing and scam indicators
- Psychological trigger detection (urgency, authority, fear, reward, payment requests)
- Risk scoring system (0-100 scale)
- Suspicious link and URL pattern detection
- Detailed reasoning and protective tips

**Technology**: Rule-based pattern matching with 5 psychological threat categories

### 2. **URL & Website Security Analysis**
- Identifies malicious and phishing websites before visiting
- Detects suspicious TLDs (.xyz, .top, .click, .tk, .ml, .ga, etc.)
- IP-based URL detection (direct IP instead of domain)
- Domain misspelling and homograph attack detection
- Malware keywords identification
- HTTPS/encryption status verification
- Redirect chain analysis

**Technology**: Regex patterns, domain parsing, TLD whitelist/blacklist

### 3. **Voice & Call Fraud Detection** ⭐ NEW
- Analyze descriptions of suspicious phone calls and voice interactions
- Detect common voice fraud tactics:
  - Verification calls (fake bank calls)
  - Identity confirmation requests
  - Banking detail update requests
  - Authorization/credential requests
  - Legal threats and urgency tactics
- Risk assessment with protective response guide
- 5-step immediate response instructions

**Technology**: Keyword matching with context-aware scoring

### 4. **Website Malware & Phishing Detection** ⭐ NEW
- Scan websites for security threats before visiting
- Detect phishing, malware, redirect loops
- Check for suspicious domains, SSL issues, and malicious patterns
- Real-time threat assessment
- Best practices for safe browsing
- URL red flag examples and classifications

**Technology**: URL parsing, domain analysis, malware keyword detection

### 5. **Scam Awareness & Education**
- Comprehensive guide to 6 types of common scams:
  - Phishing emails and SMS
  - Fake prize/lottery scams
  - Fake banking and financial scams
  - Job scams and fake employment
  - E-commerce and payment fraud
  - Romance and catfishing scams
- Red flags for each scam type
- Protection measures and best practices
- Security tips and psychological defense mechanisms

### 6. **Emergency Support & Helplines** ⭐ ENHANCED
- **National Cyber Crime Helpline**: 1930 (24×7, Toll-Free)
- **Emergency Number**: 112 (All-in-One emergency services)
- **I4C (Indian Cybercrime Coordination Centre)**: 011-23438207/008
- **State-specific helplines**: Chandigarh, Odisha, and local police contacts
- **Online Reporting Portal**: cybercrime.gov.in (24×7 availability)
- **Banking & Financial Fraud Contacts**: RBI, bank hotlines, UPI fraud support
- **Quick Report Form**: Document scam details with structured fields
- **Recovery Guide**: 7-step guide to take after being scammed

**Location-based highlighting** (ready for geolocation integration)

### 7. **Chrome Browser Extension** ⭐ INTEGRATED
- Direct website security scanning from any webpage
- Dark-themed popup UI matching main application
- Backend connectivity for real-time analysis
- One-click scanning with detailed threat reporting
- Manifest v3 compliant

---

## 📁 Project Structure

```
e:\IBC\
├── app.py                    # Flask backend with detection algorithms
├── README.md                 # This file
├── static/
│   ├── style.css            # Premium dark UI with 3D globe animations
│   └── script.js            # Interactive JavaScript functionality
├── templates/
│   ├── home.html            # Landing page with feature overview
│   ├── detect.html          # Message & URL scam detection
│   ├── voice_fraud.html     # Voice & call fraud detection
│   ├── website_check.html   # Website security analysis
│   ├── awareness.html       # Scam education and awareness
│   └── emergency.html       # Emergency helplines & victim support
├── extension/               # Chrome Extension files
│   ├── manifest.json        # Extension configuration (v3)
│   ├── popup.html           # Extension popup UI
│   ├── popup.css            # Extension styling
│   └── popup.js             # Extension functionality
├── .venv/                   # Python virtual environment
└── __pycache__/             # Python cache

```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.x
- Flask
- Windows/Linux/Mac with a modern web browser
- Chrome Browser (for extension testing)

### Installation

1. **Clone or download** the IBC project to your local machine

2. **Set up Python virtual environment**:
   ```bash
   cd e:\IBC
   python -m venv .venv
   .venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install flask
   ```

4. **Run the Flask application**:
   ```bash
   python app.py
   ```

5. **Access the application**:
   - Open your browser and navigate to: `http://127.0.0.1:5000`
   - The app will be available at port 5000

### Loading Chrome Extension

1. Open Chrome and go to: `chrome://extensions`
2. Enable **Developer mode** (top right toggle)
3. Click **Load unpacked**
4. Select the `e:\IBC\extension\` folder
5. The IBC extension will appear in your Chrome toolbar
6. Click the extension icon to scan any website for malware/phishing

---

## 🎨 Design Highlights

### Premium Dark Cybersecurity UI
- **Color Scheme**:
  - Primary: `#0a0e27` (Deep space blue)
  - Accent: `#00d4ff` (Cyan blue)
  - Danger: `#ff4757` (Red alert)
  - Warning: `#ffa502` (Orange)
  - Safe: `#2ed573` (Green check)

### Visual Effects
- **3D Animated Globe**: Rotating globe background with orbit animations
- **Glassmorphism**: Frosted glass cards with backdrop blur effects
- **Gradient Text**: Dynamic gradient headings with color transitions
- **Animated Grid**: Rotating grid pattern background
- **Risk Meter**: Animated gradient bar (green → yellow → red)
- **Location Highlighting**: Pulsing cyan border for relevant helplines
- **Smooth Animations**: 300ms transitions on all interactive elements

### Responsive Design
- Mobile-optimized with breakpoint at 768px
- Flexible grid layouts that adapt to screen size
- Touch-friendly buttons and input fields
- Performance-optimized animations

---

## 🔍 Detection Algorithms

### Text Analysis Scoring System
Each threat category contributes points to a 0-100 risk score:

| Threat Type | Points | Example |
|---|---|---|
| Urgency | +20 | "Act now!", "Immediate action" |
| Authority | +25 | "RBI official", "Government agency" |
| Fear | +20 | "Account will be closed", "Legal action" |
| Reward | +15 | "Prize won", "Free gift", "Cashback" |
| Payment Request | +30 | "Verify card", "Update banking details" |
| Suspicious Link | +20-35 | Shortened URLs, suspicious domains |

**Risk Levels**:
- 🟢 Safe: 0-44 points
- 🟡 Suspicious: 45-69 points
- 🔴 Dangerous: 70+ points

### Voice Fraud Detection
Analyzes descriptions of phone calls for fraud tactics:

| Voice Fraud Tactic | Points |
|---|---|
| Verification/confirmation call | +25 |
| Identity confirmation request | +25 |
| Update banking details | +30 |
| Authorization/credential request | +20-25 |
| Legal threats | +20-30 |

### Website Security Scoring
Checks URLs for malware and phishing indicators:

| Threat Type | Points |
|---|---|
| Suspicious TLD | +25 |
| IP-based URL | +35 |
| Domain misspelling | +30 |
| Malware keywords | +30 |
| HTTP (unencrypted) | +20 |
| Suspicious redirects | +15 |

---

## 📱 Page Descriptions

### Home Page (`/`)
- **Hero Section**: Main title and call-to-action
- **6 Feature Cards**:
  1. Advanced Fraud Detection
  2. Educational Resources
  3. 24×7 Emergency Support
  4. Psychology-Based Detection
  5. Privacy-First Approach
  6. Browser Extension
- **How It Works**: Step-by-step explanation
- Navigation to all other pages

### Detection Page (`/detect`)
- **Dual Tab Interface**:
  - Message/SMS scanning
  - URL/Link analysis
- **Real-time Results**:
  - Risk meter with animated fill
  - Risk level badge (Safe/Suspicious/Dangerous)
  - Psychology tags (Urgency, Authority, Fear, etc.)
  - Detailed reasoning
  - Protection tips
- **Link Analysis**:
  - Domain information
  - URL shortener detection
  - Suspicious pattern highlights
- **Quick Reference Guide**: 6 common threat types

### Voice Fraud Page (`/voice-fraud`)
- **Voice Input Section**: Textarea for describing suspicious calls
- **Fraud Indicators**: 6 common voice fraud tactics explained
- **Analysis Results**: Risk assessment with scoring
- **5-Step Response Guide**:
  1. Don't panic or engage
  2. Never share details or OTP
  3. Hang up and verify independently
  4. Report to authorities
  5. Monitor accounts

### Website Check Page (`/website-check`)
- **URL Input**: Paste website URL for security analysis
- **Threat Display**: List of detected malware/phishing threats
- **6 Website Security Threats**: Detailed explanations
- **8 Security Best Practices**: Safe browsing guidelines
- **5 URL Red Flag Examples**: Visual comparison of safe vs dangerous URLs

### Awareness Page (`/awareness`)
- **6 Scam Type Cards**:
  1. Phishing emails & SMS
  2. Fake prizes & lotteries
  3. Fake banking scams
  4. Job scams
  5. E-commerce fraud
  6. Romance scams
- **Red Flags**: Warning signs for each scam type
- **Protection Measures**: How to avoid each scam
- **9 Cybersecurity Tips**: General security practices
- **Trust-Building Section**: How to verify legitimacy

### Emergency Support Page (`/emergency`)
- **National Helplines**:
  - 1930: National Cyber Crime Helpline (Primary)
  - 112: Emergency Services (All-in-One)
  - I4C: Indian Cybercrime Coordination Centre
- **State & Local Contacts**: Chandigarh, Odisha, local police
- **Online Reporting Portal**: cybercrime.gov.in (24×7)
- **Banking & Financial Fraud**: RBI, bank contacts, UPI support
- **Quick Report Form**:
  - Name, contact, email
  - Scam type selection
  - Date and amount lost
  - Detailed description
  - Consent checkbox
- **7-Step Recovery Guide**: What to do after being scammed
- **Support Message**: Emotional support section

---

## 🔐 API Endpoints

### POST `/scan-message`
Scan a text message for scam indicators

**Request**:
```json
{
  "text": "Act now! Your account will be closed. Update banking details..."
}
```

**Response**:
```json
{
  "score": 75,
  "level": "Dangerous",
  "color": "danger",
  "reasons": [
    "Contains urgency tactics",
    "Payment/banking request detected"
  ],
  "psychology": ["Urgency", "Authority", "Fear"],
  "link_analysis": {...},
  "tips": [...]
}
```

### POST `/scan-url`
Analyze a URL for phishing and malware

**Request**:
```json
{
  "url": "https://bank-secure-verify.tk/confirm"
}
```

**Response**:
```json
{
  "score": 85,
  "level": "Dangerous",
  "color": "danger",
  "url_analysis": {
    "domain": "bank-secure-verify.tk",
    "tld": ".tk",
    "is_ip": false,
    "shortener": false
  },
  "threats": [...]
}
```

### POST `/scan-voice`
Analyze a voice/call fraud description

**Request**:
```json
{
  "text": "Someone called claiming to be from my bank asking me to verify my account and update card details"
}
```

**Response**:
```json
{
  "score": 70,
  "level": "Dangerous",
  "color": "danger",
  "reasons": ["Verification call pattern", "Banking detail request"]
}
```

### POST `/scan-website`
Check a website for security threats

**Request**:
```json
{
  "url": "https://suspicious-site.xyz"
}
```

**Response**:
```json
{
  "score": 80,
  "level": "Dangerous",
  "color": "danger",
  "threats": ["Phishing", "Suspicious TLD"]
}
```

---

## 🔒 Security Features

✅ **Rule-Based Detection**: No storage of user data, purely algorithmic  
✅ **Client-Side Processing**: Minimal server load, fast responses  
✅ **HTTPS Ready**: Can be deployed with SSL/TLS encryption  
✅ **Privacy First**: No tracking, no cookies, no analytics  
✅ **Stateless Architecture**: No persistent user data stored  
✅ **Open Source**: Transparent algorithms (no black-box AI)  
✅ **Offline Capable**: Core logic can work without internet  

---

## 🎓 Educational Value

IBC teaches users:
- ✅ How psychological triggers are used in scams
- ✅ Red flags to recognize in messages and calls
- ✅ Safe browsing and verification practices
- ✅ When and how to report crimes
- ✅ Recovery steps after victimization
- ✅ Official government helplines and resources

---

## 📊 Comprehensive Indian Helplines Integrated

### National Tier
- **1930**: National Cyber Crime Helpline (24×7, Toll-Free)
- **112**: All-in-One Emergency Number
- **I4C**: Indian Cybercrime Coordination Centre

### State Tier
- Chandigarh Cyber Crime: 0172-2749900
- Odisha Cyber Crime: 7077798111
- Odisha SAMPARK: 1800-4191-813
- Local: 100 (Nearest Police Station)

### Online Reporting
- **cybercrime.gov.in**: 24×7 online complaint filing with reference tracking

### Financial Services
- RBI Official Portal for banking fraud
- Bank hotlines (check card back)
- UPI fraud support (Google Pay, PhonePe, Paytm, WhatsApp)

---

## 🧪 Testing the Application

### Manual Testing Checklist

#### 1. Message Scanning
- [ ] Visit `/detect` page
- [ ] Try legitimate message → Should show "Safe"
- [ ] Try message with payment request → Should show "Dangerous"
- [ ] Try message with urgency language → Should show "Suspicious"

#### 2. URL Scanning
- [ ] Enter legitimate URL (google.com) → Should show "Safe"
- [ ] Enter suspicious TLD (.tk, .xyz) → Should show "Dangerous"
- [ ] Enter IP-based URL → Should show "Dangerous"

#### 3. Voice Fraud
- [ ] Visit `/voice-fraud` page
- [ ] Describe a verification call → Should detect fraud
- [ ] Describe legitimate call → Should show "Safe"

#### 4. Website Check
- [ ] Visit `/website-check` page
- [ ] Check known malicious site → Should list threats
- [ ] Check legitimate site → Should show "Safe"

#### 5. Chrome Extension
- [ ] Load extension via `chrome://extensions`
- [ ] Visit any website
- [ ] Click extension icon
- [ ] Scan URL → Should show analysis results

#### 6. Helpline Integration
- [ ] Visit `/emergency` page
- [ ] Verify all helpline numbers are visible
- [ ] Check "Highlight Location" feature (ready for geolocation)
- [ ] Fill and submit quick report form

---

## 🚀 Future Enhancements

### Ready for Implementation
- [ ] Geolocation API for automatic state detection
- [ ] Real-time helpline number database
- [ ] Database for complaint tracking
- [ ] Email notifications for report status
- [ ] SMS sending integration (Twilio, AWS SNS)
- [ ] Machine Learning model for pattern enhancement
- [ ] Multi-language support (Hindi, regional languages)
- [ ] Mobile app version (Flutter/React Native)
- [ ] Integration with official cybercrime database
- [ ] AI chatbot for victim support

### Architecture Ready For
- [ ] Microservices deployment (Docker containers)
- [ ] Cloud hosting (AWS, Google Cloud, Azure)
- [ ] Database integration (PostgreSQL, MongoDB)
- [ ] CI/CD pipeline (GitHub Actions, Jenkins)
- [ ] Analytics dashboard (user reports, trending scams)
- [ ] Admin panel for helpline management

---

## 📝 Configuration

### Flask Settings (app.py)
```python
app.config['DEBUG'] = True           # Development mode
app.config['JSON_SORT_KEYS'] = False # Preserve JSON order
```

### Python Environment
- Python Version: 3.x
- Virtual Environment: `.venv/`
- Required Packages: Flask

### CSS Variables (style.css)
```css
--bg-primary: #0a0e27          /* Main background */
--accent: #00d4ff              /* Cyan highlights */
--danger: #ff4757              /* Red alerts */
--warning: #ffa502             /* Orange cautions */
--safe: #2ed573                /* Green success */
```

---

## 📄 File Modification Log

| File | Changes | Date |
|---|---|---|
| app.py | Added voice/website detection + routes | Latest |
| style.css | Added 3D globe, animations, helpline styles | Latest |
| script.js | Added voice/website scanning functions | Latest |
| emergency.html | Complete helpline integration | Latest |
| All nav bars | Updated to include new features | Latest |

---

## 🤝 Contributing

This is an educational cybersecurity awareness project. Contributions welcome for:
- New scam detection patterns
- Additional helpline numbers
- Language translations
- UI/UX improvements
- Algorithm enhancements

---

## ⚖️ Legal & Disclaimer

- **Educational Purpose**: This tool is designed to educate users about cybercrime
- **Not Professional Advice**: Not a substitute for official police reports
- **Accuracy**: Detection algorithms based on known scam patterns (not 100% accurate)
- **Reporting**: Always report crimes to official authorities:
  - National: Call 1930 or visit cybercrime.gov.in
  - Local: Visit nearest police station or call 100
- **Victim Support**: Resources provided for Indian users; international users should contact their local authorities

---

## 📞 Support Resources

**In Case of Emergency**:
1. Call **1930** (National Cyber Crime Helpline)
2. Call **112** (Emergency Services)
3. Visit **cybercrime.gov.in** (Online reporting)
4. Visit nearest police station

**For Information**:
- Website: Run locally at http://127.0.0.1:5000
- Documentation: This README file
- Extension: Chrome Web Store (when published)

---

## 📜 License

This project is created for educational purposes. Use and modify freely for learning and cybersecurity awareness.

---

## 🎯 Quick Start Commands

```bash
# Clone/navigate to project
cd e:\IBC

# Activate virtual environment
.venv\Scripts\activate

# Install dependencies
pip install flask

# Run application
python app.py

# Access in browser
http://127.0.0.1:5000

# Load Chrome extension
1. chrome://extensions
2. Enable Developer mode
3. Load unpacked → select e:\IBC\extension\
```

---

**Built with ❤️ for Cybersecurity Awareness in India**

Last Updated: 2024
Version: 1.0 (Complete Feature Set)
