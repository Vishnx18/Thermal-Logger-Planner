# From heat balance to a recording plan
Prerequisites are exponential decay, derivatives, sorting, sets and basic probability vocabulary. Here the risk is a maximum, so no probability distribution is assumed.
## Walkthrough and 30-minute plan
1. Minutes 0–6. Draw surface, core and sensor. Heat crosses a conductance in W/K. Divide power by capacity to get K/s. Write the sensor slope as the core minus reading divided by lag.
2. Minutes 6–13. Multiply the sensor equation by exp(t/τ) and integrate a decaying exponential. Match the result in THEORY.md to advance in src/heat.js. Check why equal rates need a limit.
3. Minutes 13–20. Follow scenarios from an empty order to the last event. For readings 4,7,6,5 K remove the largest. The best survivor is 6 K. Against an 8 K peak, the deficit is 2 K. Two readings must reach 6 K to keep that bound.
4. Minutes 20–26. Trace cover and plan. Mark the rightmost two slots in each qualifying interval, reusing earlier choices. Compare with deleting readings explicitly in tests/reference.py.
5. Minutes 26–30. Run the app at both lag settings. Explain to a rig operator why a larger acquisition rate may leave systematic sensor delay.

Common errors include resetting the sensor at shutdown, treating indices as seconds and comparing different budgets. Read the report references for scheduled sensing and SciPy propagation.
## Practice
Personal extensions pending — add a CSV export, a two-reading loss option and a calibrated lag fit. Quiz — Why the second highest? Which state jumps? When does interval covering fail? Check against the deletion example, surface balance and disconnected guard.
Debugging challenge — change loss+1 to 1 in cover's call on a temporary branch. Compare the certificate gap and exhaustive regression, then revert.
