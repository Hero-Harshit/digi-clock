/**
 * Time Configuration and Helper Functions (Student Notes & Project Utils)
 * ------------------------------------------------------------------------
 * Here I define:
 * 1. The 5 sky periods (Dawn, Morning, Afternoon, Sunset, Night) with their hours and sun/moon positions
 * 2. Helper functions (padding zero, linear interpolation for smooth motion, localStorage saving)
 */

const TIME_CONFIG = {
  DAWN: {
    id: 'dawn',
    name: 'Dawn',
    startHour: 5, // 5:00 AM
    endHour: 7,   // 7:00 AM
    greeting: 'Quiet Dawn',
    greetingIcon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M4.93 10.93l2.83-2.83M2 18h4M20 18h2M19.07 10.93l-2.83-2.83M16 18a4 4 0 00-8 0"/></svg>`,
    sun: { visible: true, xStart: 25, xEnd: 35, yStart: 75, yEnd: 60 },
    moon: { visible: false },
    stars: false,
    birds: true,
    mist: true
  },
  MORNING: {
    id: 'morning',
    name: 'Morning',
    startHour: 7,  // 7:00 AM
    endHour: 12,  // 12:00 PM
    greeting: 'Good Morning',
    greetingIcon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`,
    sun: { visible: true, xStart: 35, xEnd: 50, yStart: 60, yEnd: 25 },
    moon: { visible: false },
    stars: false,
    birds: true,
    mist: false
  },
  AFTERNOON: {
    id: 'afternoon',
    name: 'Afternoon',
    startHour: 12, // 12:00 PM
    endHour: 17,  // 5:00 PM
    greeting: 'Good Afternoon',
    greetingIcon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>`,
    sun: { visible: true, xStart: 50, xEnd: 70, yStart: 25, yEnd: 48 },
    moon: { visible: false },
    stars: false,
    birds: true,
    mist: false
  },
  SUNSET: {
    id: 'sunset',
    name: 'Sunset',
    startHour: 17,   // 5:00 PM
    endHour: 19.5,  // 7:30 PM
    greeting: 'Golden Sunset',
    greetingIcon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 18a5 5 0 00-10 0M12 9v4M4.22 10.22l2.83 2.83M19.78 10.22l-2.83 2.83M1 18h22M4 21h16"/></svg>`,
    sun: { visible: true, xStart: 70, xEnd: 82, yStart: 48, yEnd: 80 },
    moon: { visible: false },
    stars: false,
    birds: true,
    mist: true
  },
  NIGHT: {
    id: 'night',
    name: 'Night',
    startHour: 19.5, // 7:30 PM
    endHour: 5,     // 5:00 AM next day
    greeting: 'Good Night',
    greetingIcon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
    sun: { visible: false },
    moon: { visible: true, xStart: 20, xEnd: 80, yStart: 25, yEnd: 20 },
    stars: true,
    birds: false,
    mist: false
  }
};

/**
 * Reusable utility functions
 */
const Utils = {
  // Pad single digits with leading zero (e.g. 7 -> "07")
  padZero(num) {
    return num.toString().padStart(2, '0');
  },

  // Linear Interpolation: calculates smooth intermediate position between point A and point B
  // t is progress from 0.0 to 1.0
  lerp(a, b, t) {
    return a + (b - a) * Math.max(0, Math.min(1, t));
  },

  // Save settings in the browser's localStorage so user doesn't lose choices on page refresh
  saveStorage(key, value) {
    try {
      localStorage.setItem(`living_clock_${key}`, JSON.stringify(value));
    } catch (e) {
      console.warn('Unable to access localStorage:', e);
    }
  },

  // Load saved preference from localStorage or use a default fallback
  getStorage(key, fallback) {
    try {
      const item = localStorage.getItem(`living_clock_${key}`);
      return item ? JSON.parse(item) : fallback;
    } catch (e) {
      return fallback;
    }
  }
};

// Export to window global scope
window.TIME_CONFIG = TIME_CONFIG;
window.Utils = Utils;
