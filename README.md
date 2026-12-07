# ⏰ Digiclock

A clean, aesthetic digital clock web project built with HTML, CSS, and Vanilla JavaScript. It automatically changes its background atmosphere and sun/moon positions according to the time of day.

---

## ✨ Features

- **Time-Aware Atmosphere**: Changes sky colors across Dawn, Morning, Afternoon, Sunset, and Night.
- **12H / 24H Format**: Switch between standard AM/PM time and 24-hour military format.
- **Show/Hide Seconds**: Toggle seconds display in settings.
- **Settings & Simulation**: Preview all sky atmospheres anytime with built-in preview buttons.
- **Saved Preferences**: Remembers your chosen settings in local storage.

---

## 🧠 How It Works

1. **Time Detection**: The clock checks your local system time every second using JavaScript's `Date()` object.
2. **Atmosphere Matching**: Converts the current hour and minute into decimal time (e.g. 6:30 AM = `6.5`) to determine which part of the day it is (Dawn, Morning, Afternoon, Sunset, or Night).
3. **Smooth Movement**: Calculates the progress between the start and end of that time period, moving the sun or moon across the sky using CSS variables.

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2026 Digiclock Project

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
"# digi-clock" 
