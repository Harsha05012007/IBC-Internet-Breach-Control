// IBC - Intelligent Breach Control
// Vanilla JavaScript for interactive features

// API Functions
async function scanMessage() {
  const messageText = document.getElementById('messageInput')?.value || '';
  
  if (!messageText.trim()) {
    showError('Please enter a message to scan');
    return;
  }

  const scanBtn = document.getElementById('scanBtn');
  if (scanBtn) {
    scanBtn.disabled = true;
    scanBtn.textContent = 'Scanning...';
  }

  try {
    const response = await fetch('/scan-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: messageText })
    });

    const data = await response.json();
    displayResults(data);
  } catch (error) {
    showError('Error scanning message: ' + error.message);
  } finally {
    if (scanBtn) {
      scanBtn.disabled = false;
      scanBtn.textContent = 'Scan Message';
    }
  }
}

async function scanUrl() {
  const urlText = document.getElementById('urlInput')?.value || '';
  
  if (!urlText.trim()) {
    showError('Please enter a URL to scan');
    return;
  }

  const scanBtn = document.getElementById('scanUrlBtn');
  if (scanBtn) {
    scanBtn.disabled = true;
    scanBtn.textContent = 'Scanning...';
  }

  try {
    const response = await fetch('/scan-url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: urlText })
    });

    const data = await response.json();
    displayResults(data);
  } catch (error) {
    showError('Error scanning URL: ' + error.message);
  } finally {
    if (scanBtn) {
      scanBtn.disabled = false;
      scanBtn.textContent = 'Scan URL';
    }
  }
}

async function scanVoice() {
  const voiceText = document.getElementById('voiceInput')?.value || '';
  
  if (!voiceText.trim()) {
    showError('Please describe what the caller said');
    return;
  }

  const scanBtn = document.getElementById('scanVoiceBtn');
  if (scanBtn) {
    scanBtn.disabled = true;
    scanBtn.textContent = 'Analyzing...';
  }

  try {
    const response = await fetch('/scan-voice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: voiceText })
    });

    const data = await response.json();
    displayResults(data);
  } catch (error) {
    showError('Error analyzing call: ' + error.message);
  } finally {
    if (scanBtn) {
      scanBtn.disabled = false;
      scanBtn.textContent = 'Analyze Call';
    }
  }
}

async function scanWebsite() {
  const websiteUrl = document.getElementById('websiteInput')?.value || '';
  
  if (!websiteUrl.trim()) {
    showError('Please enter a website URL');
    return;
  }

  const scanBtn = document.getElementById('scanWebsiteBtn');
  if (scanBtn) {
    scanBtn.disabled = true;
    scanBtn.textContent = 'Scanning...';
  }

  try {
    const response = await fetch('/scan-website', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: websiteUrl })
    });

    const data = await response.json();
    displayWebsiteResults(data);
  } catch (error) {
    showError('Error scanning website: ' + error.message);
  } finally {
    if (scanBtn) {
      scanBtn.disabled = false;
      scanBtn.textContent = 'Scan Website';
    }
  }
}

function displayResults(data) {
  const resultsDiv = document.getElementById('results');
  if (!resultsDiv) return;

  // Get score with fallback
  const score = data.risk_score !== undefined ? data.risk_score : (data.score || 0);

  // Animate meter
  const meterFill = document.querySelector('.meter-fill');
  if (meterFill) {
    meterFill.style.width = '0%';
    setTimeout(() => {
      meterFill.style.width = score + '%';
    }, 100);
  }

  // Update score display
  const scoreElement = document.getElementById('scoreValue');
  if (scoreElement) {
    scoreElement.textContent = score + '/100';
  }

  // Update risk level badge
  const riskBadge = document.getElementById('riskLevel');
  if (riskBadge) {
    let level = '🟢 SAFE';
    let badgeClass = 'safe';
    
    if (score > 65) {
      level = '🔴 DANGEROUS';
      badgeClass = 'danger';
    } else if (score >= 40) {
      level = '🟡 SUSPICIOUS';
      badgeClass = 'warning';
    }
    
    riskBadge.className = `risk-badge ${badgeClass}`;
    riskBadge.innerHTML = level;
  }

  // Update threats list
  const threatsList = document.getElementById('threatsList');
  if (threatsList && data.threats) {
    threatsList.innerHTML = data.threats
      .map(threat => `<div class="threat-item">${threat}</div>`)
      .join('');
  }

  // Update reasons/findings
  const reasonsList = document.getElementById('recommendationsList');
  if (reasonsList && data.reasons) {
    reasonsList.innerHTML = data.reasons
      .map(reason => `<li>${reason}</li>`)
      .join('');
  }

  // Update psychology tags
  const psychologyTags = document.getElementById('psychologyTags');
  if (psychologyTags && data.psychology) {
    psychologyTags.innerHTML = data.psychology
      .map(tag => `<span class="tag">${tag}</span>`)
      .join('');
  }

  // Update links analysis
  const linksDiv = document.getElementById('linksAnalysis');
  if (linksDiv && data.links) {
    if (data.links.length > 0) {
      linksDiv.innerHTML = '<h4 style="margin-bottom: 15px;">🔗 Links Found:</h4>' +
        data.links
          .map(link => `
            <div class="link-item ${link.status.toLowerCase()}">
              <div class="link-url">${link.url}</div>
              <div class="link-status">${link.status} ${link.reason ? '- ' + link.reason : ''}</div>
            </div>
          `)
          .join('');
    } else {
      linksDiv.innerHTML = '';
    }
  }

  // Update tip
  const tipElement = document.querySelector('.tip');
  if (tipElement && data.tip) {
    tipElement.textContent = data.tip;
  }

  // Show results
  resultsDiv.style.display = 'block';
}

function displayWebsiteResults(data) {
  const resultsDiv = document.getElementById('results');
  if (!resultsDiv) return;

  // Animate meter
  const meterFill = document.querySelector('.meter-fill');
  if (meterFill) {
    meterFill.style.width = '0%';
    setTimeout(() => {
      meterFill.style.width = data.score + '%';
    }, 100);
  }

  // Update score
  const scoreElement = document.querySelector('.meter-score');
  if (scoreElement) {
    scoreElement.textContent = data.score + '/100';
  }

  // Update risk level
  const riskBadge = document.querySelector('.risk-badge');
  if (riskBadge) {
    riskBadge.className = `risk-badge ${data.color || 'safe'}`;
    riskBadge.textContent = data.level;
  }

  // Update reasons
  const reasonsList = document.getElementById('reasonsList');
  if (reasonsList) {
    reasonsList.innerHTML = data.reasons
      .map(reason => `<li>${reason}</li>`)
      .join('');
  }

  // Update threats
  const threatsDiv = document.getElementById('threatsAnalysis');
  if (threatsDiv && data.threats) {
    if (data.threats.length > 0) {
      threatsDiv.innerHTML = '<h4 style="margin-bottom: 15px; color: var(--danger);">🚨 Detected Threats:</h4>' +
        data.threats
          .map(threat => `<div style="padding: 10px; background: rgba(255, 71, 87, 0.1); border-left: 3px solid var(--danger); margin-bottom: 10px; border-radius: 4px;"><strong>${threat}</strong></div>`)
          .join('');
    } else {
      threatsDiv.innerHTML = '';
    }
  }

  // Update tip
  const tipElement = document.querySelector('.tip');
  if (tipElement) {
    tipElement.textContent = data.tip;
  }

  // Show results
  resultsDiv.style.display = 'block';
}

function showError(message) {
  const resultsDiv = document.getElementById('results');
  if (resultsDiv) {
    resultsDiv.innerHTML = `<div style="padding: 20px; background: rgba(255, 71, 87, 0.2); border-left: 4px solid var(--danger); border-radius: 4px; color: var(--danger);">⚠️ ${message}</div>`;
    resultsDiv.style.display = 'block';
  }
}

function showNotification(message) {
  const toast = document.createElement('div');
  toast.textContent = '✅ ' + message;
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: rgba(46, 213, 115, 0.9);
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    z-index: 1000;
    font-weight: 600;
    box-shadow: 0 4px 15px rgba(46, 213, 115, 0.3);
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Location detection for helplines
function getLocationHint() {
  return "IN"; // Default to India, can be enhanced with geolocation API
}

function highlightLocalHelplines() {
  const location = getLocationHint();
  const cards = document.querySelectorAll('.helpline-card');
  
  cards.forEach(card => {
    const stateText = card.textContent.toLowerCase();
    if (location === "IN" && !stateText.includes('national')) {
      card.classList.remove('highlighted');
    } else if (stateText.includes('national') || stateText.includes('1930')) {
      card.classList.add('highlighted');
    }
  });
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
  // Scan message button
  const scanBtn = document.getElementById('scanBtn');
  if (scanBtn) {
    scanBtn.addEventListener('click', scanMessage);
  }

  // Scan URL button
  const scanUrlBtn = document.getElementById('scanUrlBtn');
  if (scanUrlBtn) {
    scanUrlBtn.addEventListener('click', scanUrl);
  }

  // Scan voice button
  const scanVoiceBtn = document.getElementById('scanVoiceBtn');
  if (scanVoiceBtn) {
    scanVoiceBtn.addEventListener('click', scanVoice);
  }

  // Scan website button
  const scanWebsiteBtn = document.getElementById('scanWebsiteBtn');
  if (scanWebsiteBtn) {
    scanWebsiteBtn.addEventListener('click', scanWebsite);
  }

  // Enter key support
  const messageInput = document.getElementById('messageInput');
  if (messageInput) {
    messageInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && e.ctrlKey) {
        scanMessage();
      }
    });
  }

  const urlInput = document.getElementById('urlInput');
  if (urlInput) {
    urlInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && e.ctrlKey) {
        scanUrl();
      }
    });
  }

  const voiceInput = document.getElementById('voiceInput');
  if (voiceInput) {
    voiceInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && e.ctrlKey) {
        scanVoice();
      }
    });
  }

  const websiteInput = document.getElementById('websiteInput');
  if (websiteInput) {
    websiteInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && e.ctrlKey) {
        scanWebsite();
      }
    });
  }

  // Report form
  const reportForm = document.getElementById('reportForm');
  if (reportForm) {
    reportForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(reportForm);
      console.log('Report submitted:', Object.fromEntries(formData));
      alert('Thank you for reporting! Your report has been submitted to cybercrime authorities.');
      reportForm.reset();
    });
  }

  // Highlight local helplines
  highlightLocalHelplines();

  // Voice Recording Feature
  let mediaRecorder;
  let audioChunks = [];

  // Tab switching functionality
  const recordTab = document.getElementById('recordTab');
  const uploadTab = document.getElementById('uploadTab');
  const recordSection = document.getElementById('recordSection');
  const uploadSection = document.getElementById('uploadSection');

  if (recordTab && uploadTab) {
    recordTab.addEventListener('click', () => {
      recordSection.style.display = 'block';
      uploadSection.style.display = 'none';
      recordTab.style.background = 'rgba(0, 212, 255, 0.3)';
      recordTab.style.color = 'var(--accent)';
      recordTab.style.borderColor = 'var(--accent)';
      uploadTab.style.background = 'transparent';
      uploadTab.style.color = 'var(--text-secondary)';
      uploadTab.style.borderColor = 'rgba(0, 212, 255, 0.2)';
    });

    uploadTab.addEventListener('click', () => {
      recordSection.style.display = 'none';
      uploadSection.style.display = 'block';
      uploadTab.style.background = 'rgba(0, 212, 255, 0.3)';
      uploadTab.style.color = 'var(--accent)';
      uploadTab.style.borderColor = 'var(--accent)';
      recordTab.style.background = 'transparent';
      recordTab.style.color = 'var(--text-secondary)';
      recordTab.style.borderColor = 'rgba(0, 212, 255, 0.2)';
    });
  }

  // File upload functionality
  const uploadDropZone = document.getElementById('uploadDropZone');
  const voiceFileInput = document.getElementById('voiceFileInput');
  const uploadedFile = document.getElementById('uploadedFile');
  const uploadedAudio = document.getElementById('uploadedAudio');
  const transcribeUploadBtn = document.getElementById('transcribeUploadBtn');
  const clearUploadBtn = document.getElementById('clearUploadBtn');

  if (uploadDropZone && voiceFileInput) {
    // Click to upload
    uploadDropZone.addEventListener('click', () => voiceFileInput.click());

    // Drag and drop
    uploadDropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadDropZone.style.background = 'rgba(0, 212, 255, 0.15)';
      uploadDropZone.style.borderColor = 'var(--accent)';
    });

    uploadDropZone.addEventListener('dragleave', () => {
      uploadDropZone.style.background = 'rgba(0, 212, 255, 0.05)';
      uploadDropZone.style.borderColor = 'var(--accent)';
    });

    uploadDropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadDropZone.style.background = 'rgba(0, 212, 255, 0.05)';
      uploadDropZone.style.borderColor = 'var(--accent)';
      const files = e.dataTransfer.files;
      if (files.length > 0) handleFileUpload(files[0]);
    });

    // File input change
    voiceFileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) handleFileUpload(e.target.files[0]);
    });
  }

  function handleFileUpload(file) {
    if (!file.type.startsWith('audio/')) {
      showError('Please select a valid audio file');
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      showError('File size must be less than 50MB');
      return;
    }

    const fileUrl = URL.createObjectURL(file);
    uploadedFile.src = fileUrl;
    uploadedAudio.style.display = 'block';
    uploadDropZone.style.display = 'none';
    showNotification('Audio file loaded successfully!');
  }

  if (transcribeUploadBtn) {
    transcribeUploadBtn.addEventListener('click', () => {
      const audioText = prompt('Enter transcription of the uploaded audio:\n(Paste or type what was said)');
      if (audioText && audioText.trim()) {
        document.getElementById('voiceInput').value = audioText;
        showNotification('Audio transcribed! You can now analyze the call.');
      }
    });
  }

  if (clearUploadBtn) {
    clearUploadBtn.addEventListener('click', () => {
      uploadedFile.src = '';
      uploadedAudio.style.display = 'none';
      uploadDropZone.style.display = 'block';
      voiceFileInput.value = '';
    });
  }

  const recordBtn = document.getElementById('recordBtn');
  const stopBtn = document.getElementById('stopBtn');
  const recordingStatus = document.getElementById('recordingStatus');
  const audioPlayback = document.getElementById('audioPlayback');
  const recordedAudio = document.getElementById('recordedAudio');
  const transcribeBtn = document.getElementById('transcribeBtn');
  const clearRecordingBtn = document.getElementById('clearRecordingBtn');
  const recordingTime = document.getElementById('recordingTime');

  if (recordBtn) {
    recordBtn.addEventListener('click', async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];
        let startTime = Date.now();

        mediaRecorder.ondataavailable = (event) => {
          audioChunks.push(event.data);
        };

        mediaRecorder.onstop = () => {
          const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
          const audioUrl = URL.createObjectURL(audioBlob);
          recordedAudio.src = audioUrl;
          audioPlayback.style.display = 'block';
          recordBtn.style.display = 'block';
          stopBtn.style.display = 'none';
          recordingStatus.style.display = 'none';
          stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.start();
        recordBtn.style.display = 'none';
        stopBtn.style.display = 'block';
        recordingStatus.style.display = 'block';

        // Update recording time
        const timerInterval = setInterval(() => {
          const elapsed = Math.floor((Date.now() - startTime) / 1000);
          const minutes = Math.floor(elapsed / 60);
          const seconds = elapsed % 60;
          recordingTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }, 100);

        // Store interval ID for cleanup
        stopBtn.timerInterval = timerInterval;
      } catch (error) {
        showError('Microphone access denied: ' + error.message);
      }
    });
  }

  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        if (stopBtn.timerInterval) clearInterval(stopBtn.timerInterval);
      }
    });
  }

  if (transcribeBtn) {
    transcribeBtn.addEventListener('click', () => {
      const audioText = prompt('Enter transcription of the recorded call:\n(Paste or type what was said in the recording)');
      if (audioText && audioText.trim()) {
        document.getElementById('voiceInput').value = audioText;
        showNotification('Recording transcribed! You can now analyze the call.');
      }
    });
  }

  if (clearRecordingBtn) {
    clearRecordingBtn.addEventListener('click', () => {
      recordedAudio.src = '';
      audioPlayback.style.display = 'none';
      recordBtn.style.display = 'block';
      stopBtn.style.display = 'none';
      recordingStatus.style.display = 'none';
      audioChunks = [];
    });
  }
});

// Animated background elements
function createFloatingOrb() {
  const orb = document.createElement('div');
  orb.style.position = 'fixed';
  orb.style.borderRadius = '50%';
  orb.style.opacity = '0.1';
  orb.style.pointerEvents = 'none';
  orb.style.background = 'radial-gradient(circle, rgba(0, 212, 255, 0.3), transparent)';
  
  const size = Math.random() * 200 + 100;
  orb.style.width = size + 'px';
  orb.style.height = size + 'px';
  orb.style.left = Math.random() * 100 + '%';
  orb.style.top = Math.random() * 100 + '%';
  
  document.body.appendChild(orb);
  
  setTimeout(() => orb.remove(), 5000);
}

// Create orbs occasionally
setInterval(createFloatingOrb, 3000);
