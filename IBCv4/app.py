from flask import Flask, render_template, request, jsonify
import re
import markdown

app = Flask(__name__)

def analyze_text(text):
    """
    Rule-based scam detection using psychological triggers and link analysis.
    Returns a deterministic score (0-100) and risk assessment.
    """
    text = text.lower()
    score = 0
    reasons = []
    psychology = []
    
    # Urgency triggers (20 points each)
    urgency_keywords = [
        "urgent", "immediately", "asap", "now", "quickly", "hurry", "time-sensitive", 
        "expire", "deadline", "act now", "limited time", "expires today", "hurry up"
    ]
    if any(kw in text for kw in urgency_keywords):
        score += 20
        reasons.append("⚠️ Artificial urgency detected")
        psychology.append("Urgency")
    
    # Authority impersonation (25 points each)
    authority_keywords = [
        "bank", "paypal", "amazon", "apple", "microsoft", "google", "government", 
        "irs", "police", "official", "verify account", "confirm identity", "update profile",
        "federal", "agency", "revenue", "tax", "customs"
    ]
    if any(kw in text for kw in authority_keywords):
        score += 25
        reasons.append("🏛️ Authority impersonation attempt detected")
        psychology.append("Authority")
    
    # Fear triggers (20 points each)
    fear_keywords = [
        "verify", "confirm", "blocked", "suspended", "disabled", "limited", 
        "unusual activity", "fraud", "compromised", "hacked", "unauthorized",
        "illegal", "illegal access", "stolen", "account closed", "violated"
    ]
    if any(kw in text for kw in fear_keywords):
        score += 20
        reasons.append("😨 Fear-based language detected")
        psychology.append("Fear")
    
    # Reward/greed triggers (15 points each)
    reward_keywords = [
        "won", "claim", "prize", "reward", "money", "free", "bonus", "inheritance", 
        "cashback", "gift", "congratulations", "lucky", "selected", "exclusive",
        "refund", "compensation", "earnings", "income", "passive income"
    ]
    if any(kw in text for kw in reward_keywords):
        score += 15
        reasons.append("💰 Too-good-to-be-true offer detected")
        psychology.append("Reward")
    
    # Payment request triggers (30 points)
    payment_keywords = [
        "otp", "password", "pin", "cvv", "card number", "bank details", 
        "wire transfer", "bitcoin", "payment", "card", "transfer money",
        "send money", "western union", "moneygram", "itunes card", "google play"
    ]
    if any(kw in text for kw in payment_keywords):
        score += 30
        reasons.append("💳 Suspicious payment/credential request detected")
        psychology.append("Payment")
    
    # Suspicious grammar/poor English (5-10 points)
    suspicious_phrases = [
        "dear user", "dear sir", "dear madam", "valued customer", "greetings",
        "click here", "verify now", "confirm now", "update immediately"
    ]
    if any(phrase in text for phrase in suspicious_phrases):
        score += 10
        reasons.append("📝 Suspicious phrasing detected")
    
    # Extract and analyze links
    link_pattern = r'https?://[^\s]+'
    links = re.findall(link_pattern, text)
    link_results = []
    
    for link in links[:3]:  # Analyze first 3 links only
        danger = "Safe"
        reason = ""
        
        if link.startswith('http://'):
            danger = "Suspicious"
            reason = "Unencrypted link"
            score += 10
        
        # Check for obvious misspellings of popular domains
        elif any(misspell in link for misspell in ["paypa1", "amaz0n", "bankof", "gogle", "app1e", "micros0ft"]):
            danger = "Dangerous"
            reason = "Domain misspelling attempt"
            score += 25
        
        link_results.append({
            "url": link[:50] + "..." if len(link) > 50 else link,
            "status": danger,
            "reason": reason
        })
        reasons.append(f"🔗 Link analyzed: {danger}")
    
    # Cap score at 100
    score = min(score, 100)
    
    # Determine risk level
    if score >= 70:
        level = "🔴 Dangerous"
        color = "danger"
    elif score >= 45:
        level = "🟡 Suspicious"
        color = "warning"
    else:
        level = "🟢 Safe"
        color = "safe"
    
    return {
        "risk_score": score,
        "score": score,  # Keep for backward compatibility
        "level": level,
        "color": color,
        "reasons": reasons if reasons else ["No red flags detected"],
        "psychology": list(set(psychology)) if psychology else [],
        "links": link_results,
        "tip": "💡 Tip: Never share OTPs, passwords, or card details. Banks never ask for these via message."
    }

def detect_voice_fraud(text):
    """
    Detect voice/call fraud patterns
    """
    text = text.lower()
    score = 0
    reasons = []
    
    # Voice call fraud indicators
    voice_keywords = {
        "verification call": 25,
        "confirm identity": 25,
        "update banking details": 30,
        "renew credentials": 25,
        "authorize transaction": 20,
        "press 1": 15,
        "press 2": 15,
        "connected to bank": 25,
        "connected to police": 25,
        "connected to government": 25,
        "call recording": 20,
        "legal action": 20,
        "arrest warrant": 30,
        "tax authority": 25,
        "income tax": 25
    }
    
    for keyword, points in voice_keywords.items():
        if keyword in text:
            score += points
            reasons.append(f"🎤 Voice fraud indicator: {keyword}")
    
    score = min(score, 100)
    
    if score >= 70:
        level = "🔴 DANGEROUS CALL"
        color = "danger"
    elif score >= 45:
        level = "🟡 SUSPICIOUS CALL"
        color = "warning"
    else:
        level = "🟢 LIKELY SAFE"
        color = "safe"
    
    return {
        "risk_score": score,
        "score": score,  # Keep for backward compatibility
        "level": level,
        "color": color,
        "reasons": reasons if reasons else ["No suspicious indicators"],
        "type": "voice_fraud",
        "tip": "💡 Tip: Legitimate institutions never call asking for passwords, OTPs, or card details."
    }

def analyze_website(url):
    """
    Analyze website for malware, phishing, and security issues
    """
    url_lower = url.lower()
    score = 0
    reasons = []
    threats = []
    
    # Protocol check
    if not url_lower.startswith(('http://', 'https://')):
        score += 15
        reasons.append("⚠️ URL doesn't start with http/https")
    
    if url_lower.startswith('http://') and not 'localhost' in url_lower:
        score += 20
        reasons.append("⚠️ Unencrypted connection (HTTP instead of HTTPS)")
        threats.append("Unencrypted Connection")
    
    # ILLEGAL CONTENT DETECTION - High Priority
    # Piracy/Streaming sites
    piracy_keywords = [
        "hianime", "anime69", "animeflix", "movieserve", "fmoviez", "flixtor",
        "movierulz", "tamilrockers", "khatrimaza", "1filmy4wap", "filmyzilla",
        "123movies", "putlocker", "solarmovie", "primewire", "9anime", "gogoanime",
        "kissanime", "watchmovies", "popcorntime", "stremio", "xmovies8",
        "7starhd", "hdmovies", "lookmovie", "watchonline", "streamlord",
        "fullmovie", "freemovie", "pirate", "torrent", "seeders"
    ]
    if any(keyword in url_lower for keyword in piracy_keywords):
        score += 60
        reasons.append("🔴 ILLEGAL CONTENT - Piracy/Streaming site detected")
        threats.append("Illegal Content")
    
    # Betting/Gambling sites
    gambling_keywords = [
        "1xbet", "bet365", "betway", "betfair", "pinnacle", "smarkets",
        "draftkings", "fanduel", "caesars", "betmgm", "pointsbet",
        "gambling", "casino", "poker", "slots", "roulette", "blackjack",
        "sportsbet", "sportsbetting", "gamble", "bookmaker", "odds"
    ]
    if any(keyword in url_lower for keyword in gambling_keywords):
        score += 50
        reasons.append("🟠 HIGH RISK - Online gambling/betting site detected")
        threats.append("Gambling Risk")
    
    # Adult/NSFW sites
    adult_keywords = [
        "adult", "xxx", "porn", "pornhub", "xvideos", "xnxx", "redtube", "youporn",
        "hentai", "hentaihaven", "nhentai", "nude", "sex", "erotic", "mature", "18+",
        "cam", "webcam", "stripper", "escort", "dating", "hookup", "onlyfans",
        "sexting", "adult-content", "explicit", "xxx-video"
    ]
    if any(keyword in url_lower for keyword in adult_keywords):
        score += 50
        reasons.append("🔴 ADULT CONTENT - Pornography/NSFW site detected")
        threats.append("Adult Content")
    
    # Scam/Fraud/MLM sites
    scam_keywords = [
        "be10x", "work-from-home", "earn-money", "quick-cash", "passive-income",
        "mlm", "multi-level", "network-marketing", "affiliate-marketing",
        "get-rich", "easy-money", "free-money", "money-transfer", "payment-gateway",
        "western-union", "moneygram", "cryptocurrency", "dogecoin", "safemoon"
    ]
    if any(keyword in url_lower for keyword in scam_keywords):
        score += 55
        reasons.append("🔴 SCAM/FRAUD - MLM, work-from-home, or scam site detected")
        threats.append("Scam/Fraud")
    
    # Suspicious TLDs
    suspicious_tlds = [".xyz", ".top", ".click", ".tk", ".ml", ".ga", ".work", ".download", ".info", ".bid", ".webcam", ".trade"]
    if any(tld in url_lower for tld in suspicious_tlds):
        score += 25
        reasons.append("🚨 Suspicious domain extension detected")
        threats.append("Phishing")
    
    # Privacy/Data harvesting sites detection
    privacy_risk_keywords = [
        "vpn", "proxy", "anonymizer", "privacy", "incognito",
        "crypto-mining", "bitcoin-faucet", "airdrop", "free-robux", "free-v-bucks"
    ]
    if any(kw in url_lower for kw in privacy_risk_keywords):
        score += 25
        reasons.append("⚠️ Privacy/data harvesting risk detected")
        threats.append("Privacy Risk")
    
    # Domain analysis
    domain_phishing = [
        "paypa1", "amaz0n", "bankof", "gogle", "micros0ft", "app1e", 
        "secur-bank", "verify-account", "confirm-account", "update-account",
        "paypa", "amazo", "micro", "aple", "bankk", "appple"
    ]
    if any(phrase in url_lower for phrase in domain_phishing):
        score += 35
        reasons.append("🔴 Domain misspelling/impersonation detected")
        threats.append("Phishing")
    
    # IP-based URL
    if re.match(r'https?://\d+\.\d+\.\d+\.\d+', url):
        score += 40
        reasons.append("🔴 IP-based URL detected (bypasses domain verification)")
        threats.append("Malware")
    
    # Suspicious keywords in URL
    malware_keywords = [
        "download", "crack", "keygen", "torrent", "warez", "exe", "bat", "scr",
        "malware", "virus", "trojan", "ransomware", "spyware", "adware",
        "payload", "shellcode", "exploit", "injection", "backdoor"
    ]
    if any(kw in url_lower for kw in malware_keywords):
        score += 35
        reasons.append("🔴 Malware/exploit keywords detected")
        threats.append("Malware")
    
    # Check for redirect patterns and URL shorteners
    redirect_patterns = ["redirect", "r=", "url=", "goto=", "next=", "return=", "ref="]
    if any(pattern in url_lower for pattern in redirect_patterns):
        score += 20
        reasons.append("⚠️ Possible redirect/forwarding detected")
        threats.append("Phishing")
    
    # URL shorteners (often used for malicious links)
    url_shorteners = ["bit.ly", "tinyurl", "goo.gl", "ow.ly", "short.link", "tr.im", "is.gd"]
    if any(shortener in url_lower for shortener in url_shorteners):
        score += 20
        reasons.append("⚠️ URL shortener detected (hides true destination)")
        threats.append("Suspicious")
    
    # Newly registered domain risk (very short domain)
    domain_part = url.split("://")[-1].split("/")[0]
    if len(domain_part) < 6 and domain_part.count('.') == 1:
        score += 15
        reasons.append("⚠️ Very short domain (possible new/temporary site)")
        threats.append("Suspicious")
    
    # Check for suspicious characters and encoding
    if "%2e" in url_lower or "%3d" in url_lower or "%2f" in url_lower:
        score += 25
        reasons.append("🔴 URL encoding detected (may hide malicious content)")
        threats.append("Phishing")
    
    # Multiple dots or suspicious patterns
    domain_only = url.split("://")[-1].split("/")[0]
    dot_count = domain_only.count(".")
    if dot_count > 3:
        score += 15
        reasons.append("⚠️ Multiple subdomains detected (possible phishing)")
        threats.append("Phishing")
    
    # Check for numbers that look like letters
    lookalike_patterns = ["0" in domain_only and "o" in domain_only,
                         "1" in domain_only and "l" in domain_only,
                         "5" in domain_only and "s" in domain_only]
    if any(lookalike_patterns):
        score += 15
        reasons.append("⚠️ Domain uses number-letter lookalikes (impersonation attempt)")
        threats.append("Phishing")
    
    score = min(score, 100)
    
    if score >= 70:
        level = "🔴 DANGEROUS WEBSITE"
        color = "danger"
    elif score >= 45:
        level = "🟡 SUSPICIOUS WEBSITE"
        color = "warning"
    elif score >= 20:
        level = "🟠 CAUTION ADVISED"
        color = "warning"
    else:
        level = "🟢 LIKELY SAFE"
        color = "safe"
    
    return {
        "risk_score": score,
        "score": score,  # Keep for backward compatibility
        "level": level,
        "color": color,
        "reasons": reasons if reasons else ["No security issues detected"],
        "threats": list(set(threats)) if threats else [],
        "type": "website_analysis",
        "tip": "💡 Tip: Always verify URLs before entering sensitive information. Look for HTTPS and lock icon."
    }

# Routes
@app.route("/")
def home():
    return render_template("home.html")

@app.route("/detect")
def detect():
    return render_template("detect.html")

@app.route("/voice-fraud")
def voice_fraud():
    return render_template("voice_fraud.html")

@app.route("/website-check")
def website_check():
    return render_template("website_check.html")

@app.route("/awareness")
def awareness():
    return render_template("awareness.html")

@app.route("/emergency")
def emergency():
    return render_template("emergency.html")

@app.route("/get-started")
def get_started():
    return render_template("get_started.html")

@app.route("/scan-message", methods=["POST"])
def scan_message():
    """API endpoint for scanning suspicious messages"""
    data = request.json
    text = data.get("text", "").strip()
    
    if not text:
        return jsonify({
            "error": "Please enter a message to scan",
            "risk_score": 0,
            "score": 0,
            "level": "🟢 Safe",
            "color": "safe"
        }), 400
    
    return jsonify(analyze_text(text))

@app.route("/scan-url", methods=["POST"])
def scan_url():
    """API endpoint for scanning suspicious URLs"""
    data = request.json
    url = data.get("url", "").strip()
    
    if not url:
        return jsonify({
            "error": "Please enter a URL to scan",
            "risk_score": 0,
            "score": 0,
            "level": "🟢 Safe",
            "color": "safe"
        }), 400
    
    return jsonify(analyze_website(url))

@app.route("/scan-voice", methods=["POST"])
def scan_voice():
    """API endpoint for scanning voice/call fraud"""
    data = request.json
    text = data.get("text", "").strip()
    
    if not text:
        return jsonify({
            "error": "Please enter text to analyze",
            "risk_score": 0,
            "score": 0
        }), 400
    
    return jsonify(detect_voice_fraud(text))

@app.route("/scan-website", methods=["POST"])
def scan_website():
    """API endpoint for website security analysis"""
    data = request.json
    url = data.get("url", "").strip()
    
    if not url:
        return jsonify({
            "error": "Please enter a website URL",
            "risk_score": 0,
            "score": 0
        }), 400
    
    return jsonify(analyze_website(url))

@app.route("/quick-report", methods=["POST"])
def quick_report():
    """API endpoint for quick reporting of suspicious websites"""
    data = request.json
    url = data.get("url", "").strip()
    score = data.get("score", 0)
    report_type = data.get("reportType", "other")
    message = data.get("message", "").strip()
    reasons = data.get("reasons", [])
    
    # Here you could save to database or send email
    # For now, just log it
    print(f"Quick Report Received:")
    print(f"URL: {url}")
    print(f"Risk Score: {score}")
    print(f"Report Type: {report_type}")
    print(f"User Message: {message}")
    print(f"Reasons: {reasons}")
    print("-" * 50)
    
    return jsonify({"status": "success", "message": "Report submitted successfully"})

@app.route("/CHROME_EXTENSION_INSTALLATION.md")
def chrome_extension_guide():
    """Serve the Chrome extension installation guide as a simple, user-friendly HTML page"""
    try:
        with open("CHROME_EXTENSION_INSTALLATION.md", "r", encoding="utf-8") as f:
            content = f.read()
        
        # Convert markdown to HTML
        html_content = markdown.markdown(content, extensions=['fenced_code', 'codehilite', 'tables'])
        
        # Create a simple, clean HTML page
        full_html = f"""
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Chrome Extension Installation Guide - IBC</title>
            <link rel="stylesheet" href="/static/style_modern.css">
            <style>
                .guide-container {{
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 20px;
                    line-height: 1.6;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                }}
                
                .guide-header {{
                    text-align: center;
                    margin-bottom: 30px;
                    padding: 20px;
                    background: #f8f9fa;
                    border-radius: 8px;
                    border-left: 4px solid #667eea;
                }}
                
                .guide-header h1 {{
                    color: #2d3748;
                    font-size: 2em;
                    margin-bottom: 10px;
                }}
                
                .guide-header p {{
                    color: #4a5568;
                    font-size: 1.1em;
                }}
                
                .steps-section {{
                    background: #ffffff;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    padding: 25px;
                    margin: 25px 0;
                }}
                
                .steps-section h2 {{
                    color: #2d3748;
                    border-bottom: 2px solid #667eea;
                    padding-bottom: 10px;
                    margin-bottom: 20px;
                }}
                
                .step {{
                    display: flex;
                    margin-bottom: 20px;
                    align-items: flex-start;
                }}
                
                .step-number {{
                    background: #667eea;
                    color: white;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    margin-right: 15px;
                    flex-shrink: 0;
                    margin-top: 2px;
                }}
                
                .step-content {{
                    flex: 1;
                }}
                
                .step-content h3 {{
                    color: #2d3748;
                    margin: 0 0 8px 0;
                    font-size: 1.1em;
                }}
                
                .step-content p {{
                    color: #4a5568;
                    margin: 0;
                    line-height: 1.5;
                }}
                
                .code-box {{
                    background: #f7fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 4px;
                    padding: 12px;
                    font-family: 'Courier New', monospace;
                    font-size: 0.9em;
                    color: #2d3748;
                    margin: 8px 0;
                }}
                
                .important-note {{
                    background: #fff3cd;
                    border: 1px solid #ffeaa7;
                    border-radius: 6px;
                    padding: 15px;
                    margin: 20px 0;
                }}
                
                .important-note h3 {{
                    color: #856404;
                    margin: 0 0 8px 0;
                    font-size: 1em;
                }}
                
                .back-link {{
                    display: inline-block;
                    margin-bottom: 20px;
                    color: #667eea;
                    text-decoration: none;
                    font-weight: 500;
                }}
                
                .back-link:hover {{
                    text-decoration: underline;
                }}
                
                .markdown-content {{
                    margin-top: 30px;
                    padding-top: 20px;
                    border-top: 1px solid #e2e8f0;
                }}
                
                .markdown-content h2 {{
                    color: #2d3748;
                    margin-top: 30px;
                    margin-bottom: 15px;
                }}
                
                .markdown-content code {{
                    background: #f1f3f4;
                    padding: 2px 4px;
                    border-radius: 3px;
                    font-family: 'Courier New', monospace;
                    font-size: 0.9em;
                }}
                
                .markdown-content pre {{
                    background: #1e1e1e;
                    color: #d4d4d4;
                    padding: 15px;
                    border-radius: 6px;
                    overflow-x: auto;
                    margin: 15px 0;
                }}
                
                .markdown-content pre code {{
                    background: none;
                    padding: 0;
                }}
                
                @media (max-width: 768px) {{
                    .guide-container {{
                        padding: 15px;
                    }}
                    
                    .step {{
                        flex-direction: column;
                    }}
                    
                    .step-number {{
                        align-self: flex-start;
                        margin-bottom: 10px;
                    }}
                }}
            </style>
        </head>
        <body>
            <nav class="navbar">
                <div class="navbar-container">
                    <div class="nav-brand">
                        <div class="logo-glow"></div>
                        <span class="logo-text">IBC</span>
                    </div>
                    <ul class="nav-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/detect">Detection</a></li>
                        <li><a href="/voice-fraud">Voice Fraud</a></li>
                        <li><a href="/website-check">Website Check</a></li>
                        <li><a href="/awareness">Awareness</a></li>
                        <li><a href="/emergency">Emergency</a></li>
                    </ul>
                </div>
            </nav>

            <div class="guide-container">
                <a href="/website-check" class="back-link">← Back to Website Check</a>
                
                <div class="guide-header">
                    <h1>📦 Chrome Extension Installation Guide</h1>
                    <p>Simple step-by-step instructions to install IBC Scam Detector</p>
                </div>

                <div class="steps-section">
                    <h2>Installation Steps</h2>
                    
                    <div class="step">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h3>Open Chrome Extensions</h3>
                            <p>Type the following address in your Chrome browser's address bar:</p>
                            <div class="code-box">chrome://extensions</div>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h3>Enable Developer Mode</h3>
                            <p>In the top-right corner of the extensions page, toggle "Developer mode" to ON (it should turn blue).</p>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h3>Load the Extension</h3>
                            <p>Click the "Load unpacked" button, then select the extension folder:</p>
                            <div class="code-box">c:\\IBCv4\\extension</div>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h3>Verify Installation</h3>
                            <p>The IBC extension icon should now appear in your Chrome toolbar. You're ready to scan websites!</p>
                        </div>
                    </div>
                </div>

                <div class="important-note">
                    <h3>💡 Important Notes:</h3>
                    <ul style="margin: 8px 0 0 0; color: #856404;">
                        <li>The extension folder path may vary depending on where you saved the IBC project</li>
                        <li>If you don't see the extension after loading, try refreshing the extensions page</li>
                        <li>The extension works automatically - no additional setup required</li>
                    </ul>
                </div>

                <div class="markdown-content">
                    {html_content}
                </div>
            </div>
        </body>
        </html>
        """
        
        return full_html
    except FileNotFoundError:
        return "Installation guide not found", 404
    except Exception as e:
        return f"Error loading guide: {str(e)}", 500

if __name__ == "__main__":
    app.run(debug=True)
