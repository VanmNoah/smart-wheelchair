# System architecture

## Historical prototype (2024)

The recovered secondary-school capstone documentation describes an Arduino Nano, a Nextion touchscreen, custom PCBs, voltage monitoring and SD logging. Extended firmware explores GPS, current, wheel-speed and ultrasonic sensing. The following is a functional reconstruction, not an electrical wiring diagram.

```mermaid
flowchart LR
  B[Battery measurements] --> M[Arduino Nano]
  S[Extended sensor experiments] -.-> M
  M -->|UART| H[Nextion HMI]
  M -->|SPI| L[SD logging]
  P[Power conversion] -.-> M
```

## 2026 browser demonstration

Synthetic inputs feed pure data-processing functions and a browser dashboard. There is no hardware interface, serial connection, actuator command, or patient data.

```mermaid
flowchart LR
  I[Manual synthetic inputs] --> V[Validated telemetry]
  V --> D[Dashboard]
  V --> E[Illustrative status]
  V --> C[Local CSV export]
```

## Verification boundary

Software tests validate only the reconstructed data-processing rules. They do not establish original hardware accuracy, electrical safety, accessibility compliance or clinical suitability.
