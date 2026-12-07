/**
 * Core Clock Engine (Student Project)
 * ---------------------------------------------------------------
 * This class handles:
 *  1. Getting current system time with new Date()
 *  2. Converting hours to 12-hour or 24-hour format
 *  3. Padding numbers with leading zeros (e.g. 9 -> "09")
 *  4. Updating DOM elements every second accurately without drifting!
 */

class ClockEngine {
  constructor(environmentManager, settingsManager) {
    this.envManager = environmentManager;
    this.settings = settingsManager;

    // Grab all HTML elements we need to update
    this.hoursEl = document.getElementById('clockHours');
    this.minutesEl = document.getElementById('clockMinutes');
    this.secondsEl = document.getElementById('clockSeconds');
    this.secondsWrapper = document.getElementById('secondsWrapper');
    this.ampmEl = document.getElementById('clockAmpm');
    this.dateDisplayEl = document.getElementById('dateDisplay');
    this.timezoneEl = document.getElementById('timezoneInfo');

    this.initTimezoneDisplay();
    this.start();
  }

  // Detect user's timezone using browser's Intl API (pretty neat trick!)
  initTimezoneDisplay() {
    if (!this.timezoneEl) return;
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
      this.timezoneEl.textContent = tz;
    } catch (e) {
      this.timezoneEl.textContent = 'Local Time';
    }
  }

  /**
   * Main ticking function - runs every 1 second
   */
  tick() {
    const now = new Date();

    // 1. Get raw numbers for hours, minutes, and seconds
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    let ampmText = '';

    // If 12-hour format is selected, convert 0-23 to 1-12 AM/PM
    if (!this.settings.is24Hour) {
      ampmText = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // Midnight 0 should show as 12
    }

    // Add leading zero helper: 5 -> "05"
    const formattedHours = window.Utils.padZero(hours);
    const formattedMinutes = window.Utils.padZero(minutes);
    const formattedSeconds = window.Utils.padZero(seconds);

    // 2. Update the text on screen (only if changed to avoid unnecessary DOM redraws)
    if (this.hoursEl.textContent !== formattedHours) {
      this.hoursEl.textContent = formattedHours;
    }
    if (this.minutesEl.textContent !== formattedMinutes) {
      this.minutesEl.textContent = formattedMinutes;
    }
    if (this.secondsEl.textContent !== formattedSeconds) {
      this.secondsEl.textContent = formattedSeconds;
    }

    // Show/hide AM-PM tag based on format
    if (this.ampmEl) {
      this.ampmEl.textContent = ampmText;
      this.ampmEl.style.display = this.settings.is24Hour ? 'none' : 'inline-block';
    }

    // Show/hide seconds part based on user toggle
    if (this.secondsWrapper) {
      this.secondsWrapper.classList.toggle('hidden', !this.settings.showSeconds);
    }

    // 3. Update the calendar date text (e.g. Wednesday, August 19, 2026)
    this.updateDate(now);

    // 4. Update the sky background colors if we are in AUTO live mode
    if (this.settings.previewTheme === 'auto') {
      const { period, progress } = this.envManager.determineTimePeriod(now);
      this.envManager.applyEnvironment(period, progress);
    }
  }

  /**
   * Format full readable date string
   */
  updateDate(date) {
    if (!this.dateDisplayEl) return;
    const weekday = date.toLocaleDateString(undefined, { weekday: 'long' });
    const monthDayYear = date.toLocaleDateString(undefined, {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });

    this.dateDisplayEl.innerHTML = `<strong>${weekday}</strong>, ${monthDayYear}`;
  }

  start() {
    this.tick();
    
    const scheduleNextTick = () => {
      const now = new Date();
      // Calculate exact milliseconds until the next second boundary to prevent drift
      const delay = 1000 - now.getMilliseconds();
      this.timerId = setTimeout(() => {
        this.tick();
        scheduleNextTick();
      }, delay);
    };

    scheduleNextTick();
  }
}

// Attach to window so other scripts can access it
window.ClockEngine = ClockEngine;
