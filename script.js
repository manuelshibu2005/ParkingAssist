/**
 * Smart Parking Assistant - Website Script
 * Handles mobile navigation and the hero distance demo animation.
 */
(function () {
  'use strict';

  // ---------- Mobile navigation ----------
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---------- Hero demo animation ----------
  const distanceEl = document.getElementById('demoDistance');
  const zoneEl = document.getElementById('demoZone');
  const ring = document.getElementById('ringProgress');
  const signalDanger = document.getElementById('signalDanger');
  const signalWarning = document.getElementById('signalWarning');
  const signalSafe = document.getElementById('signalSafe');

  if (!distanceEl || !zoneEl || !ring) return;

  // Simulated readings (cm) - mimics a car approaching then backing away
  const readings = [
    52, 48, 44, 40, 36, 32, 28, 24, 20, 17, 14, 11, 9, 8, 9, 11, 14, 18, 22, 28, 34, 42, 50
  ];
  let index = 0;
  const dangerLimit = 15;
  const circumference = 2 * Math.PI * 70; // r=70

  function getZone(distance) {
    if (distance <= dangerLimit) return 'DANGER';
    if (distance <= dangerLimit * 2) return 'WARNING';
    return 'SAFE';
  }

  function updateDisplay() {
    const distance = readings[index];
    const zone = getZone(distance);

    // Number
    distanceEl.textContent = distance;

    // Zone label
    zoneEl.textContent = zone + ' ZONE';

    // Ring progress: map distance (5..60cm) to ring offset
    const clamped = Math.max(5, Math.min(60, distance));
    const ratio = (clamped - 5) / (60 - 5); // 0 = very close, 1 = far
    const offset = circumference * (1 - (0.25 + ratio * 0.72));
    ring.style.strokeDasharray = String(circumference);
    ring.style.strokeDashoffset = String(offset);

    // Ring and zone color by state (purple / neon-green palette)
    var zoneColor;
    if (zone === 'DANGER') {
      zoneColor = '#7e57c2';
    } else if (zone === 'WARNING') {
      zoneColor = '#a98edb';
    } else {
      zoneColor = '#6f45c6';
    }
    ring.style.stroke = zoneColor;
    zoneEl.style.color = zoneColor;

    // Signal lamps
    signalDanger.className = 'signal' + (zone === 'DANGER' ? ' active-danger' : '');
    signalWarning.className = 'signal' + (zone === 'WARNING' ? ' active-warning' : '');
    signalSafe.className = 'signal' + (zone === 'SAFE' ? ' active-safe' : '');

    index = (index + 1) % readings.length;
  }

  // Initial render and interval
  updateDisplay();
  setInterval(updateDisplay, 900);

  // ---------- Smooth reveal on scroll (subtle) ----------
  const revealTargets = document.querySelectorAll(
    '.overview-card, .step-card, .feature-card, .media-card, .zone-item, .project-info-card'
  );

  revealTargets.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.22s ease';
  });

  function revealOnScroll() {
    const windowH = window.innerHeight;
    revealTargets.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < windowH - 60) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  window.addEventListener('load', revealOnScroll);
  // Run once in case already in view
  revealOnScroll();
})();
