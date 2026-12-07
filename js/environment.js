/**
 * Environment & Atmosphere Simulation (Student Notes)
 * -------------------------------------------------------------
 * What this file does:
 * 1. Generates 80 random star elements in the night sky with CSS variables
 * 2. Checks current hour & minute to figure out whether it's Dawn, Morning, Afternoon, Sunset, or Night
 * 3. Updates CSS variables (--sun-x, --sun-y, --moon-x, --moon-y) so the sun/moon move across the screen!
 */

class EnvironmentManager {
  constructor() {
    this.currentTheme = null;
    this.starsLayer = document.getElementById('starsLayer');
    this.sunElement = document.getElementById('sunElement');
    this.moonElement = document.getElementById('moonElement');
    this.brandPeriod = document.getElementById('brandPeriod');
    this.greetingText = document.getElementById('greetingText');
    this.greetingIcon = document.getElementById('greetingIcon');
    
    // Create starry sky on initialization
    this.initStars();
  }

  /**
   * Randomly spawn 80 tiny star divs with different opacities and twinkle delays
   */
  initStars() {
    if (!this.starsLayer) return;
    this.starsLayer.innerHTML = '';
    const starCount = 80;

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      
      // Random coordinates: keep y above 65% so stars don't render inside the mountains
      const x = Math.random() * 100;
      const y = Math.random() * 65;
      const size = Math.random() * 2 + 1; // 1px to 3px
      const baseOpacity = Math.random() * 0.7 + 0.3;

      star.style.left = `${x}%`;
      star.style.top = `${y}%`;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.setProperty('--star-base-opacity', baseOpacity);

      // Give 60% of stars a CSS twinkle animation
      if (Math.random() > 0.4) {
        star.classList.add('twinkle');
        star.style.setProperty('--twinkle-duration', `${Math.random() * 3 + 2}s`);
        star.style.setProperty('--twinkle-delay', `${Math.random() * 5}s`);
      }

      this.starsLayer.appendChild(star);
    }
  }

  /**
   * Figure out which part of the day we're in by converting current time to a decimal
   * (e.g. 7:30 AM = 7.5) and calculating progress percentage between start & end hour
   */
  determineTimePeriod(date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const decimalTime = hours + minutes / 60;

    const { DAWN, MORNING, AFTERNOON, SUNSET, NIGHT } = window.TIME_CONFIG;

    // Check if within Dawn (5:00 - 7:00)
    if (decimalTime >= DAWN.startHour && decimalTime < DAWN.endHour) {
      const progress = (decimalTime - DAWN.startHour) / (DAWN.endHour - DAWN.startHour);
      return { period: DAWN, progress };
    } 
    // Check if within Morning (7:00 - 12:00)
    else if (decimalTime >= MORNING.startHour && decimalTime < MORNING.endHour) {
      const progress = (decimalTime - MORNING.startHour) / (MORNING.endHour - MORNING.startHour);
      return { period: MORNING, progress };
    } 
    // Check if within Afternoon (12:00 - 17:00)
    else if (decimalTime >= AFTERNOON.startHour && decimalTime < AFTERNOON.endHour) {
      const progress = (decimalTime - AFTERNOON.startHour) / (AFTERNOON.endHour - AFTERNOON.startHour);
      return { period: AFTERNOON, progress };
    } 
    // Check if within Sunset (17:00 - 19:30)
    else if (decimalTime >= SUNSET.startHour && decimalTime < SUNSET.endHour) {
      const progress = (decimalTime - SUNSET.startHour) / (SUNSET.endHour - SUNSET.startHour);
      return { period: SUNSET, progress };
    } 
    // Otherwise it's Night (19:30 to 5:00 next day)
    else {
      // Night wraps around midnight (19.5 -> 24 and 0 -> 5)
      let progress = 0;
      if (decimalTime >= NIGHT.startHour) {
        progress = (decimalTime - NIGHT.startHour) / (24 - NIGHT.startHour + NIGHT.endHour);
      } else {
        progress = (decimalTime + (24 - NIGHT.startHour)) / (24 - NIGHT.startHour + NIGHT.endHour);
      }
      return { period: NIGHT, progress };
    }
  }

  /**
   * Apply data-theme attribute on <body> and move the celestial bodies via CSS variables
   */
  applyEnvironment(periodConfig, progress = 0.5) {
    // Only update body attribute when the theme actually changes to keep it fast
    if (this.currentTheme !== periodConfig.id) {
      document.body.setAttribute('data-theme', periodConfig.id);
      this.currentTheme = periodConfig.id;

      // Update badge label and greeting text
      if (this.brandPeriod) {
        this.brandPeriod.textContent = periodConfig.name;
      }
      if (this.greetingText) {
        this.greetingText.textContent = periodConfig.greeting;
      }
      if (this.greetingIcon && periodConfig.greetingIcon) {
        this.greetingIcon.innerHTML = periodConfig.greetingIcon;
      }
    }

    // Calculate dynamic position of the Sun using lerp()
    if (periodConfig.sun && periodConfig.sun.visible) {
      const sunX = window.Utils.lerp(periodConfig.sun.xStart, periodConfig.sun.xEnd, progress);
      const sunY = window.Utils.lerp(periodConfig.sun.yStart, periodConfig.sun.yEnd, progress);
      document.documentElement.style.setProperty('--sun-x', `${sunX}%`);
      document.documentElement.style.setProperty('--sun-y', `${sunY}%`);
    }

    // Calculate dynamic position of the Moon using lerp()
    if (periodConfig.moon && periodConfig.moon.visible) {
      const moonX = window.Utils.lerp(periodConfig.moon.xStart, periodConfig.moon.xEnd, progress);
      const moonY = window.Utils.lerp(periodConfig.moon.yStart, periodConfig.moon.yEnd, progress);
      document.documentElement.style.setProperty('--moon-x', `${moonX}%`);
      document.documentElement.style.setProperty('--moon-y', `${moonY}%`);
    }
  }
}

// Export for other scripts to use
window.EnvironmentManager = EnvironmentManager;
