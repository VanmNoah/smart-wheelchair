# Engineering review — 2026 reconstruction

Source: recovered 2024 capstone report, printed pages 9–42. Original source files and physical validation records are not available.

| Finding | Proposed improvement |
|---|---|
| D4 assigned to Hall input and SD chip select (p.29) | Allocate distinct pins after reviewing SPI requirements |
| Ultrasonic thresholds checked from largest to smallest (pp.32–33) | Evaluate nearest threshold first; test boundary cases |
| Speed uses digitalRead (p.31) | Derive speed from pulse frequency and calibrated wheel circumference |
| Blocking logging delay (p.34) | Schedule logging independently |
| Voltage-based percentage estimate (p.30) | Label as approximate; validate against battery chemistry and load |
| Current logging in last-used listing lacks demonstrated measurement update | Represent unavailable data explicitly |

These are static review findings, not hardware test results. Any future simulation must use synthetic data and must not issue physical motion commands.
