// IBC Content Script - Shows warning overlay for high-risk websites

let warningOverlay = null;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'showWarning' && message.data) {
    showWarningOverlay(message.data);
  }
});

function showWarningOverlay(data) {
  // Remove existing overlay if any
  if (warningOverlay) {
    warningOverlay.remove();
  }

  // Create overlay
  warningOverlay = document.createElement('div');
  warningOverlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    z-index: 2147483647;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;

  const warningBox = document.createElement('div');
  warningBox.style.cssText = `
    background: linear-gradient(135deg, #1a1a1a, #2d2d2d);
    border: 2px solid #ff4757;
    border-radius: 15px;
    padding: 30px;
    max-width: 500px;
    width: 90%;
    text-align: center;
    box-shadow: 0 10px 30px rgba(255, 71, 87, 0.3);
    animation: warningPulse 2s infinite;
  `;

  warningBox.innerHTML = `
    <style>
      @keyframes warningPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
      }
      .warning-btn {
        background: linear-gradient(135deg, #ff4757, #ff3742);
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
        font-weight: bold;
        margin: 5px;
        transition: all 0.3s ease;
        text-decoration: none;
        display: inline-block;
      }
      .warning-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(255, 71, 87, 0.4);
      }
      .warning-btn.secondary {
        background: linear-gradient(135deg, #ffa502, #ff8c00);
      }
      .warning-btn.safe {
        background: linear-gradient(135deg, #2ed573, #1e90ff);
      }
    </style>

    <div style="font-size: 48px; margin-bottom: 20px;">🚨</div>
    <h1 style="color: #ff4757; font-size: 28px; margin-bottom: 15px; font-weight: bold;">
      DANGER! HIGH RISK WEBSITE
    </h1>
    <div style="background: rgba(255, 71, 87, 0.1); border: 1px solid #ff4757; border-radius: 8px; padding: 15px; margin-bottom: 20px;">
      <p style="color: #ff6b81; font-size: 16px; margin: 0; font-weight: bold;">
        Risk Score: ${data.score}/100
      </p>
      <p style="color: #ff6b81; font-size: 14px; margin: 5px 0 0 0;">
        This website shows signs of being a scam or containing malware
      </p>
    </div>
    <div style="color: #ddd; font-size: 14px; margin-bottom: 25px; line-height: 1.5;">
      <strong>⚠️ WARNING:</strong> Do not enter personal information, passwords, or payment details on this site.
      It may steal your data or infect your device.
    </div>
    <div>
      <button class="warning-btn" onclick="reportWebsite('${data.url}', ${data.score})">
        🚨 Report This Website
      </button>
      <button class="warning-btn secondary" onclick="showQuickReport('${data.url}', ${data.score})">
        📝 Quick Report
      </button>
      <button class="warning-btn safe" onclick="dismissWarning()">
        ✅ I Understand - Continue Anyway
      </button>
    </div>
  `;

  warningOverlay.appendChild(warningBox);
  document.body.appendChild(warningOverlay);

  // Make functions available globally
  window.reportWebsite = function(url, score) {
    chrome.runtime.sendMessage({
      action: 'reportWebsite',
      url: url,
      score: score
    });
    dismissWarning();
  };

  window.showQuickReport = function(url, score) {
    chrome.runtime.sendMessage({
      action: 'showQuickReport',
      url: url,
      score: score
    });
    dismissWarning();
  };

  window.dismissWarning = function() {
    if (warningOverlay) {
      warningOverlay.remove();
      warningOverlay = null;
    }
  };
}