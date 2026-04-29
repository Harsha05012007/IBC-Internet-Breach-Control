// IBC Chrome Extension - Popup Script

const BACKEND_URL = 'http://127.0.0.1:5000';

document.addEventListener('DOMContentLoaded', function() {
  // Get current tab URL
  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    const url = tabs[0].url;
    document.getElementById('currentUrl').textContent = url;

    // Check if it's a valid URL to scan
    if (isValidUrl(url)) {
      scanUrl(url); // Auto scan on popup open
    } else {
      showError('Cannot analyze this page (not a standard URL)');
    }
  });

  // Check if we have quick report data from warning overlay
  chrome.storage.local.get(['quickReportData'], function(result) {
    if (result.quickReportData) {
      // Clear the data
      chrome.storage.local.remove(['quickReportData']);
      // Show quick report form
      scanUrl(result.quickReportData.url).then(() => {
        showQuickReportForm({
          url: result.quickReportData.url,
          score: result.quickReportData.score,
          reasons: []
        });
      });
    }
  });
});

function isValidUrl(string) {
  try {
    new URL(string);
    return string.startsWith('http://') || string.startsWith('https://');
  } catch (_) {
    return false;
  }
}

async function scanUrl(url) {
  const loadingDiv = document.getElementById('loading');
  const resultsDiv = document.getElementById('results');
  const errorDiv = document.getElementById('error');
  const contentDiv = document.getElementById('content');

  // Reset UI
  resultsDiv.style.display = 'none';
  errorDiv.style.display = 'none';
  loadingDiv.style.display = 'block';

  try {
    const response = await fetch(`${BACKEND_URL}/scan-url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: url })
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    data.url = url; // Add URL to data for reporting
    displayResults(data);
    return data; // Return data for chaining
  } catch (error) {
    console.error('Scan error:', error);
    showError('Cannot connect to IBC backend. Make sure the Flask server is running at http://127.0.0.1:5000');
    throw error;
  } finally {
    loadingDiv.style.display = 'none';
  }
}

function displayResults(data) {
  const resultsDiv = document.getElementById('results');
  const resultBadge = document.getElementById('resultBadge');
  const meterFill = document.getElementById('meterFill');
  const riskScore = document.getElementById('riskScore');
  const detailsDiv = document.getElementById('details');
  const errorDiv = document.getElementById('error');

  errorDiv.style.display = 'none';

  // Update risk badge
  const riskColor = data.color || 'safe';
  resultBadge.className = `result-badge ${riskColor}`;
  resultBadge.textContent = data.level;

  // Update meter
  meterFill.style.width = data.score + '%';
  riskScore.textContent = `Risk Score: ${data.score}/100`;

  // Build details HTML
  let detailsHtml = '';

  // Add reasons
  if (data.reasons && data.reasons.length > 0) {
    detailsHtml += '<p><strong>Findings:</strong></p>';
    data.reasons.forEach(reason => {
      detailsHtml += `<p>• ${reason}</p>`;
    });
  }

  // Add psychology tags
  if (data.psychology && data.psychology.length > 0) {
    detailsHtml += '<p><strong>Triggers:</strong> ' + data.psychology.join(', ') + '</p>';
  }

  // Add links info
  if (data.links && data.links.length > 0) {
    detailsHtml += `<p><strong>Links found:</strong> ${data.links.length}</p>`;
  }

  // Add tip
  if (data.tip) {
    detailsHtml += `<p><em>${data.tip}</em></p>`;
  }

  // Add report button if high risk
  if (data.score > 60) {
    detailsHtml += '<div style="margin-top: 15px; padding: 10px; background: rgba(255, 71, 87, 0.1); border: 1px solid #ff4757; border-radius: 4px;">';
    detailsHtml += '<p style="color: #ff4757; font-weight: bold; margin-bottom: 10px;">🚨 WARNING: High Risk Website Detected!</p>';
    detailsHtml += '<p style="color: #ff4757; font-size: 11px; margin-bottom: 10px;">This website shows signs of being a scam. Do not enter personal information or click any links.</p>';
    detailsHtml += '<button id="reportBtn" style="background: #ff4757; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer; margin-right: 5px;">🚨 Report to Cyber Crime</button>';
    detailsHtml += '<button id="quickReportBtn" style="background: #ffa502; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer;">📝 Quick Report</button>';
    detailsHtml += '</div>';
  }

  detailsDiv.innerHTML = detailsHtml || '<p>No issues detected.</p>';
  resultsDiv.style.display = 'block';

  // Add event listeners for report buttons
  const reportBtn = document.getElementById('reportBtn');
  if (reportBtn) {
    reportBtn.addEventListener('click', () => reportToCyberCrime(data));
  }
  
  const quickReportBtn = document.getElementById('quickReportBtn');
  if (quickReportBtn) {
    quickReportBtn.addEventListener('click', () => showQuickReportForm(data));
  }
}

function showError(message) {
  const errorDiv = document.getElementById('error');
  errorDiv.style.display = 'block';
  errorDiv.innerHTML = `⚠️ ${message}`;
}

async function reportToCyberCrime(data) {
  // Redirect to cybercrime reporting page
  const cybercrimeUrl = 'https://cybercrime.gov.in/Webform/crime_reporting.aspx'; // Indian Cyber Crime reporting page
  chrome.tabs.create({ url: cybercrimeUrl });
}

function showQuickReportForm(data) {
  // Create a modal overlay for quick report
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  
  const form = document.createElement('div');
  form.style.cssText = `
    background: #2d3748;
    padding: 20px;
    border-radius: 8px;
    width: 400px;
    max-width: 90%;
    color: white;
    font-family: Arial, sans-serif;
  `;
  
  form.innerHTML = `
    <h3 style="margin-top: 0; color: #ff4757;">🚨 Quick Report</h3>
    <p style="font-size: 12px; color: #a8b5d1; margin-bottom: 15px;">Report this suspicious website to authorities</p>
    
    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px; font-size: 12px;">Report Type:</label>
      <select id="reportType" style="width: 100%; padding: 8px; border: 1px solid #4a5568; border-radius: 4px; background: #1a202c; color: white;">
        <option value="phishing">Phishing Scam</option>
        <option value="fraud">Financial Fraud</option>
        <option value="malware">Malware/Virus</option>
        <option value="spam">Spam/Scam Email</option>
        <option value="other">Other</option>
      </select>
    </div>
    
    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px; font-size: 12px;">What happened? (Optional):</label>
      <textarea id="reportMessage" placeholder="Describe what you experienced..." style="width: 100%; height: 80px; padding: 8px; border: 1px solid #4a5568; border-radius: 4px; background: #1a202c; color: white; resize: vertical;" maxlength="500"></textarea>
    </div>
    
    <div style="text-align: right;">
      <button id="cancelBtn" style="background: #718096; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-right: 10px;">Cancel</button>
      <button id="submitReportBtn" style="background: #ff4757; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Submit Report</button>
    </div>
  `;
  
  modal.appendChild(form);
  document.body.appendChild(modal);
  
  // Event listeners
  document.getElementById('cancelBtn').addEventListener('click', () => {
    document.body.removeChild(modal);
  });
  
  document.getElementById('submitReportBtn').addEventListener('click', async () => {
    const reportType = document.getElementById('reportType').value;
    const reportMessage = document.getElementById('reportMessage').value;
    
    const submitBtn = document.getElementById('submitReportBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    
    try {
      const response = await fetch(`${BACKEND_URL}/quick-report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: data.url,
          score: data.score,
          reportType: reportType,
          message: reportMessage,
          reasons: data.reasons
        })
      });
      
      if (response.ok) {
        alert('Quick report submitted successfully!');
        document.body.removeChild(modal);
      } else {
        throw new Error('Report submission failed');
      }
    } catch (error) {
      console.error('Quick report error:', error);
      alert('Failed to submit quick report. Please try again.');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Report';
    }
  });
}
