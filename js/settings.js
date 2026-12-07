/**
 * Settings & Preview Manager (Student Project)
 * -------------------------------------------------------------
 * This file handles:
 * 1. Opening and closing the settings modal (with clicks and Escape key)
 * 2. Saving the user's choices (24-hour vs 12-hour format, show seconds, reduced animations) to localStorage
 * 3. Atmosphere simulation demo buttons (so we can test different skies without waiting hours!)
 */

class SettingsManager {
  constructor(environmentManager) {
    this.envManager = environmentManager;

    // Load saved settings from browser localStorage (or fallback to defaults if first visit)
    this.is24Hour = window.Utils.getStorage('format_24h', true);
    this.showSeconds = window.Utils.getStorage('show_seconds', true);
    this.reducedMotion = window.Utils.getStorage('reduced_motion', false);
    this.previewTheme = 'auto'; // Default is always AUTO live time

    this.initDOM();
    this.bindEvents();
    this.applyInitialState();
  }

  // Find all the modal and button elements in HTML
  initDOM() {
    this.modalBackdrop = document.getElementById('settingsModal');
    this.settingsOpenBtn = document.getElementById('openSettingsBtn');
    this.settingsCloseBtn = document.getElementById('closeSettingsBtn');

    this.modalToggle24H = document.getElementById('modalToggle24H');
    this.modalToggleSeconds = document.getElementById('modalToggleSeconds');
    this.modalToggleReducedMotion = document.getElementById('modalToggleReducedMotion');

    this.previewBtns = document.querySelectorAll('.preview-btn');
  }

  // Set the switches to match whatever was loaded from localStorage
  applyInitialState() {
    if (this.modalToggle24H) this.modalToggle24H.checked = this.is24Hour;
    if (this.modalToggleSeconds) this.modalToggleSeconds.checked = this.showSeconds;
    if (this.modalToggleReducedMotion) this.modalToggleReducedMotion.checked = this.reducedMotion;

    // Apply reduced motion class to body if enabled
    if (this.reducedMotion) {
      document.body.classList.add('reduced-motion');
    }
  }

  // Setup click and change event listeners
  bindEvents() {
    // 24-Hour toggle switch in modal
    if (this.modalToggle24H) {
      this.modalToggle24H.addEventListener('change', (e) => this.setFormat(e.target.checked));
    }

    // Seconds display toggle switch in modal
    if (this.modalToggleSeconds) {
      this.modalToggleSeconds.addEventListener('change', (e) => this.setSeconds(e.target.checked));
    }

    // Reduced motion toggle switch in modal
    if (this.modalToggleReducedMotion) {
      this.modalToggleReducedMotion.addEventListener('change', (e) => {
        this.reducedMotion = e.target.checked;
        window.Utils.saveStorage('reduced_motion', this.reducedMotion);
        document.body.classList.toggle('reduced-motion', this.reducedMotion);
      });
    }

    // Open & Close Settings Modal
    if (this.settingsOpenBtn) {
      this.settingsOpenBtn.addEventListener('click', () => this.openSettings());
    }
    if (this.settingsCloseBtn) {
      this.settingsCloseBtn.addEventListener('click', () => this.closeSettings());
    }
    // Close when clicking outside the modal panel (on the backdrop)
    if (this.modalBackdrop) {
      this.modalBackdrop.addEventListener('click', (e) => {
        if (e.target === this.modalBackdrop) this.closeSettings();
      });
    }

    // Close when pressing the 'Escape' key on keyboard
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modalBackdrop.classList.contains('open')) {
        this.closeSettings();
      }
    });

    // Preview Atmosphere theme buttons (Dawn, Morning, Sunset, Night, etc.)
    this.previewBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.preview;
        this.setPreviewTheme(theme);
      });
    });
  }

  // Open modal popup
  openSettings() {
    this.modalBackdrop.classList.add('open');
    this.modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  // Close modal popup
  closeSettings() {
    this.modalBackdrop.classList.remove('open');
    this.modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  // Change 12H vs 24H time format and save to localStorage
  setFormat(is24) {
    this.is24Hour = is24;
    window.Utils.saveStorage('format_24h', is24);
    if (this.modalToggle24H) this.modalToggle24H.checked = is24;
    // Re-tick clock immediately so the user sees the change right away
    if (window.clockApp) window.clockApp.tick();
  }

  // Toggle or set seconds visibility and save to localStorage
  setSeconds(show) {
    this.showSeconds = show;
    window.Utils.saveStorage('show_seconds', show);
    if (this.modalToggleSeconds) {
      this.modalToggleSeconds.checked = show;
    }
    if (window.clockApp) window.clockApp.tick();
  }

  // Preview an atmosphere mode (Dawn, Morning, Sunset, Night, or Live Auto)
  setPreviewTheme(themeId) {
    this.previewTheme = themeId;
    this.previewBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.preview === themeId);
    });

    if (themeId === 'auto') {
      // Revert back to real-world live time based on system clock
      const now = new Date();
      const { period, progress } = this.envManager.determineTimePeriod(now);
      this.envManager.applyEnvironment(period, progress);
    } else {
      // Apply forced preview mode
      const upperKey = themeId.toUpperCase();
      const config = window.TIME_CONFIG[upperKey];
      if (config) {
        this.envManager.applyEnvironment(config, 0.5);
      }
    }
  }
}

// Export for other scripts to use
window.SettingsManager = SettingsManager;
