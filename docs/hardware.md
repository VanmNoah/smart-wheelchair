# Hardware evidence and design decisions

This document summarizes the recovered printed 2024 secondary-school capstone report. References below are the original printed page numbers, not PDF scan indices. No new measurements were performed.

| Subsystem | Historical documentation | Evidence |
| --- | --- | --- |
| Arduino Nano | Central processing | pp. 11, 24–35 |
| Nextion HMI | 480 × 272 capacitive touchscreen; UART at 9600 baud | pp. 9–15 |
| Power conversion | 12 V to 5 V and 5 V to 3.3 V buck converters | p. 16 |
| Battery monitoring | Two nominal 12 V batteries in series, midpoint and pack measurements | pp. 17–18 |
| Current sensing | Hall-effect current measurement explored | p. 19 |
| Rear sensing | Three ultrasonic channels in extended listing | pp. 20, 29–35 |
| GPS and speed | Location and wheel-speed concepts in extended listing | pp. 21, 23, 29–35 |
| Storage | SD card with SPI and CSV logging | pp. 10, 22, 24–35 |
| PCBs | Prototype, main board and interconnect board | p. 36 |
| Mechanical integration | Autodesk Inventor mounts and enclosures | pp. 37–42 |

## Historical design decisions

The report describes measuring the first battery and total pack voltage, then deriving the second battery voltage by subtraction. It documents changes to the divider resistors and identifies measurement accuracy as a limitation. The HMI design separated an overview, location, seat/screen concepts, technical information and settings.

## Evidence boundary

The prototype photographs show physical PCB assembly and a wheelchair exhibition. The report describes a broader feature set than the last-used firmware listing. A documented design or photographed assembly is not proof of calibrated measurement or successful hardware validation. No exact electrical schematic, bill of materials, CAD source files or validated deployment instructions are published here.
