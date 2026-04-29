// IBC Background Script

const BACKEND_URL = 'http://127.0.0.1:5000';

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && isValidUrl(tab.url)) {
    try {
      const response = await fetch(`${BACKEND_URL}/scan-url`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: tab.url })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.score > 60) {
          // Send message to content script to show warning overlay
          chrome.tabs.sendMessage(tabId, {
            action: 'showWarning',
            data: data
          });
        }
      }
    } catch (error) {
      console.error('Background scan error:', error);
    }
  }
});

function isValidUrl(string) {
  try {
    new URL(string);
    return string.startsWith('http://') || string.startsWith('https://');
  } catch (_) {
    return false;
  }
}

// Handle messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'reportWebsite') {
    // Redirect to cybercrime reporting page
    chrome.tabs.create({ url: 'https://cybercrime.gov.in/Webform/crime_reporting.aspx' });
  } else if (message.action === 'showQuickReport') {
    // Open popup for quick report
    chrome.action.openPopup();
    // Store data for popup to use
    chrome.storage.local.set({
      quickReportData: {
        url: message.url,
        score: message.score
      }
    });
  }
});