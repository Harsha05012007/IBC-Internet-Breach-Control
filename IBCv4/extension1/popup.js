// IBC Chrome Extension - Popup Script

const BACKEND_URL = 'http://127.0.0.1:5000';

document.addEventListener('DOMContentLoaded', function() {
  // Get current tab URL
  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    const url = tabs[0].url;
    document.getElementById('currentUrl').textContent = url;

    // Check if it's a valid URL to scan
    if (isValidUrl(url)) {
      document.getElementById('scanBtn').addEventListener('click', () => scanUrl(url));
    } else {
      document.getElementById('scanBtn').disabled = true;
      showError('Cannot analyze this page (not a standard URL)');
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
  const scanBtn = document.getElementById('scanBtn');
  const loadingDiv = document.getElementById('loading');
  const resultsDiv = document.getElementById('results');
  const errorDiv = document.getElementById('error');
  const contentDiv = document.getElementById('content');

  // Reset UI
  resultsDiv.style.display = 'none';
  errorDiv.style.display = 'none';
  scanBtn.disabled = true;
  scanBtn.textContent = '⏳ Scanning...';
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
    displayResults(data);
  } catch (error) {
    console.error('Scan error:', error);
    showError('Cannot connect to IBC backend. Make sure the Flask server is running at http://127.0.0.1:5000');
  } finally {
    loadingDiv.style.display = 'none';
    scanBtn.disabled = false;
    scanBtn.textContent = '🔍 Analyze URL';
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

  detailsDiv.innerHTML = detailsHtml || '<p>No issues detected.</p>';
  resultsDiv.style.display = 'block';
}

function showError(message) {
  const errorDiv = document.getElementById('error');
  errorDiv.style.display = 'block';
  errorDiv.innerHTML = `⚠️ ${message}`;
}
