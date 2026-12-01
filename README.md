# Future Care Mobility

**Embedded wheelchair monitoring — secondary-school capstone (2023–2024)**

An educational Electricity–Electronics project at Don Bosco Helchteren exploring accessible wheelchair telemetry and maintenance information.

## Original prototype, 2024

![Electric wheelchair with the historical prototype installed](assets/wheelchair-prototype.webp)

| Main and interconnect PCBs | Assembled prototype electronics |
| --- | --- |
| ![Original custom circuit boards](assets/main-and-interconnect-pcbs.webp) | ![Arduino Nano, modules and wiring on the assembled board](assets/assembled-pcb.webp) |

*Photographs from the original secondary-school project. They show physical integration, not evidence of certified safety or calibrated sensor performance.*

## Engineering scope

| Subsystem | Technology |
|---|---|
| Processing | Arduino Nano, Arduino C++ |
| Interface | Nextion capacitive HMI, 480 × 272, UART 9600 baud |
| Storage | SPI SD card, CSV logging |
| Electronics | Custom main and interconnect PCBs, buck converters, voltage dividers |
| Extended firmware | GPS, Hall sensing, current sensing, three rear ultrasonic channels |
| Mechanical design | Autodesk Inventor mounts and enclosures |

## Evidence and provenance

The recovered printed 2024 report includes two firmware listings, HMI screenshots, PCB illustrations and CAD renders. Prototype photographs also survive. The last-used firmware focuses on voltage monitoring, maintenance messages and logging; the extended listing explores additional sensors. Full hardware validation is not established.

The 2026 case study is a modernized reconstruction and engineering review, not the original school deliverable. See [engineering review](docs/engineering-review.md), [hardware evidence](docs/hardware.md) and [historical firmware excerpts](firmware/original/README.md).

## Safety

Educational monitoring prototype only. Not a certified medical device or validated wheelchair controller. No clinical or production-readiness claims.

## Run the modernized simulation

Serve the repository using any local static HTTP server (for example `python -m http.server 8000`) and open `/simulation/`. All inputs are synthetic; no hardware is connected.

```bash
node --test tests/model.test.mjs
```

[System architecture](docs/architecture.md) · [Simulation logic](simulation/model.mjs) · [Tests](tests/model.test.mjs)
