# Historical firmware evidence (2024)

The recovered report contains two printed listings: the last-used version (pp. 24–27) and an extended version (pp. 28–35). Neither has been independently compiled against the original hardware, libraries or Nextion project.

## Selected excerpts

The following fragments are transcribed from the report, preserving the original identifiers. They are illustrative excerpts, not a complete sketch.

Extended listing, p. 29:

```cpp
const int hallSensorPin = 4;
```

The same listing initializes the SD module with:

```cpp
SD.begin(4);
```

The shared pin assignment is a static-review finding, not a demonstrated runtime failure.

Battery calculation, p. 30:

```cpp
V1i = analogRead(V1_pin);
V1map = mapFloat(V1i, 0, 1023, 0, 15);
Vti = analogRead(Vt_pin);
Vtmap = mapFloat(Vti, 0, 1023, 0.0, 29.7);
V2i = Vtmap - V1map;
```

This shows the historical conversion and subtraction approach. The constants are original assumptions, not newly calibrated measurements.

## Modern reconstruction

See [the engineering review](../../docs/engineering-review.md) and [browser simulation](../../simulation/). The reconstructed software is deliberately disconnected from real equipment. No firmware upload, physical motion control or medical-device use is supported.
