# Data flow
~~~mermaid
flowchart LR
  Fixture --> Orders
  Orders --> ThermalModes
  ThermalModes --> SensorTable
  SensorTable --> IntervalCover
  SensorTable --> Uniform
  IntervalCover --> Witness
  Uniform --> Witness
  Witness --> SVG
  Witness --> JSON
~~~
src/heat.js owns the physical kernel and planner. study accepts heat (1–8 entries, 0–100 J), before (zero-based precedence pairs), gap (0.1–3 s), lags (1–3 entries, 0.1–5 s), slots (2–24), step (0.1–1 s), budget (2 through slots) and loss (0 or 1). Cycles fail. CLI returns JSON or structured stderr with nonzero exit. Slot zero is shutdown. Peak time uses the first pulse as origin. Each witness records the order, lag, readings, lost IDs and highest survivor. The SVG connects grid values by straight lines. Static UI has no telemetry or remote database credentials.
