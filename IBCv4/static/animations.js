// 3D Animations and Security Scanning Effects
// Premium visual effects for IBC

// Initialize 3D animations on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeScanningAnimation();
  initializeParticleSystem();
  // initializeCardAnimations(); // Disabled: 3D card animations removed
  initializeMouseTrackingEffect();
});

// Scanning Animation Effect
function initializeScanningAnimation() {
  const scanButtons = document.querySelectorAll('[id*="scanBtn"], [id*="Btn"]');
  
  scanButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Create scanning effect
      const scanOverlay = document.createElement('div');
      scanOverlay.className = 'scan-overlay';
      scanOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        pointer-events: none;
        z-index: 9999;
        background: linear-gradient(180deg, transparent 0%, rgba(6, 182, 212, 0.1) 50%, transparent 100%);
        animation: scanPulse 0.8s ease-out forwards;
      `;
      document.body.appendChild(scanOverlay);
      
      setTimeout(() => scanOverlay.remove(), 800);
      
      // Add ripple effect
      createRippleEffect(button);
    });
  });
}

// Ripple Effect on Button Click
function createRippleEffect(element) {
  const ripple = document.createElement('span');
  const rect = element.getBoundingClientRect();
  
  ripple.style.cssText = `
    position: absolute;
    width: 20px;
    height: 20px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.8) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    animation: rippleExpand 0.6s ease-out forwards;
    left: ${rect.width / 2}px;
    top: ${rect.height / 2}px;
    transform: translate(-50%, -50%);
  `;
  
  element.style.position = 'relative';
  element.appendChild(ripple);
  
  setTimeout(() => ripple.remove(), 600);
}

// Particle System Animation
function initializeParticleSystem() {
  const container = document.body;
  
  // Create floating particles
  for (let i = 0; i < 5; i++) {
    createParticle(container);
  }
}

function createParticle(container) {
  const particle = document.createElement('div');
  const size = Math.random() * 5 + 2;
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  const duration = Math.random() * 10 + 15;
  
  particle.style.cssText = `
    position: fixed;
    width: ${size}px;
    height: ${size}px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.8) 0%, rgba(168, 85, 247, 0.4) 100%);
    border-radius: 50%;
    left: ${x}px;
    top: ${y}px;
    pointer-events: none;
    z-index: -1;
    box-shadow: 0 0 ${size * 2}px rgba(99, 102, 241, 0.6);
    animation: particleFloat ${duration}s linear infinite;
    opacity: 0.3;
  `;
  
  container.appendChild(particle);
  
  // Move particle
  let offsetX = (Math.random() - 0.5) * 100;
  let offsetY = (Math.random() - 0.5) * 100;
  
  const moveParticle = () => {
    const newX = x + offsetX * Math.sin(Date.now() / 1000);
    const newY = y + offsetY * Math.cos(Date.now() / 1000);
    
    particle.style.left = newX + 'px';
    particle.style.top = newY + 'px';
    
    requestAnimationFrame(moveParticle);
  };
  
  moveParticle();
}

// Card Hover 3D Effect - DISABLED
// function initializeCardAnimations() {
//   const cards = document.querySelectorAll('.input-card, .results-card, .card');
//   
//   cards.forEach(card => {
//     card.addEventListener('mousemove', function(e) {
//       const rect = this.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;
//       
//       const centerX = rect.width / 2;
//       const centerY = rect.height / 2;
//       
//       const rotateX = (y - centerY) / 10;
//       const rotateY = (centerX - x) / 10;
//       
//       this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
//     });
//     
//     card.addEventListener('mouseleave', function() {
//       this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
//     });
//   });
// }

// Mouse Tracking Glow Effect
function initializeMouseTrackingEffect() {
  const glowElement = document.createElement('div');
  glowElement.style.cssText = `
    position: fixed;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: -1;
    filter: blur(40px);
  `;
  
  document.body.appendChild(glowElement);
  
  document.addEventListener('mousemove', function(e) {
    glowElement.style.left = (e.clientX - 100) + 'px';
    glowElement.style.top = (e.clientY - 100) + 'px';
  });
}

// Score Animation on Results Update
function animateScoreBar(element, targetScore) {
  const fillElement = element.querySelector('.meter-fill');
  if (!fillElement) return;
  
  let currentScore = 0;
  const increment = targetScore / 30; // 30 frames
  
  const animate = () => {
    if (currentScore < targetScore) {
      currentScore += increment;
      fillElement.style.width = currentScore + '%';
      requestAnimationFrame(animate);
    } else {
      fillElement.style.width = targetScore + '%';
    }
  };
  
  animate();
}

// Security Scan Line Animation
function startSecurityScan(container) {
  const scanLine = document.createElement('div');
  scanLine.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.8), transparent);
    animation: scanLineMove 2s ease-in-out infinite;
    z-index: 10;
  `;
  
  container.style.position = 'relative';
  container.appendChild(scanLine);
  
  setTimeout(() => scanLine.remove(), 2000);
}

// Glitch Effect (optional fun effect)
function createGlitchEffect(element) {
  element.classList.add('glitch-effect');
  
  setTimeout(() => {
    element.classList.remove('glitch-effect');
  }, 500);
}

// Export functions for use in other scripts
window.AnimationEffects = {
  ripple: createRippleEffect,
  glitch: createGlitchEffect,
  scan: startSecurityScan,
  animateScore: animateScoreBar
};
