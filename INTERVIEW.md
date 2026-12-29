# AI-assisted interview practice
## 30 seconds
A slow temperature sensor can understate the core peak after repeated impacts. With four readings and one loss, the simulator chooses times that reduce worst-case underestimation from 1.075 K to 0.428 K across 7,560 synthetic cases.
## Two minutes
Explain the energy balance and why a probe follows the core with a delay. Identify the continuous core maximum by setting its derivative to zero. Propagate the probe analytically instead of resetting it at shutdown. Remove the largest selected reading to model one arbitrary loss. Turn an acceptable error into a requirement for two qualified slots per scenario. Show the optimized and uniform witnesses, then explain why neither is a physical calibration.
## Five minutes
Use minute one for the sensor integrating factor in THEORY.md. In minute two draw a row of acceptable slots. In minute three demonstrate the right-end exchange argument with intervals [1,4] and [3,6]. In minute four explain bisection, matrix exponential verification and deletion enumeration. Close by changing the slowest lag to 3 s, discussing memory and why a burst outage needs a different objective.

## Fifteen technical questions
1. Why measure rise? It removes a constant ambient offset.
2. What jumps? Only surface temperature under instantaneous deposition.
3. Why solve continuously? An event grid can miss the interior peak.
4. Why preserve history? Sensor output contains earlier stored response.
5. What gives the convolution? Multiply the linear ODE by its integrating factor.
6. How are coincident rates handled? The limiting mode is kt exp(-kt).
7. Why second highest? An adversary removes the largest reading.
8. Why a shared plan? Order and sensor case are unknown at configuration.
9. What justifies bisection? Relaxing the allowed error only expands feasible choices.
10. What supports greedy allocation? Rightward exchange preserves upcoming interval coverage.
11. What invalidates it? A disconnected acceptable set may lose coverage under exchange.
12. What is cached? R scenario rows with M readings and n IDs, O(R(M+n)) space.
13. What dominates time? Factorial order enumeration and 42 scans of O(RM + M²) each.
14. Why separate modules? The CLI and browser share deterministic decisions while Python is independent.
15. Why exhaustive validation? It checks the optimization without relying on the interval argument.

## Difficult follow-ups
1. Prove minimum cardinality under two losses.
2. Can the response develop a local minimum?
3. How would you certify continuous lag uncertainty?
4. How would slot jitter change acceptance?
5. Can a sensor overestimate a global peak?
6. How does quantization affect tied times?
7. Can you reduce memory by streaming?
8. How would you charge for sensor wakeups?
9. What happens under correlated burst loss?
10. How would you find all tied optima?

## Coding exercises
1. Enumerate ties within tolerance.
2. Add a minimum gap.
3. Fit lag to a step.
4. Stream scenarios in batches.
5. Export each deletion witness.

## Viva
1. Define thermal capacity.
2. Explain the time constant.
3. Identify the independent reference.
4. Explain worst-case versus expected loss.
5. Name one source of experimental bias.

## Résumé options
Describe your actual contribution separately. No personal implementation assumed.
- AI-assisted thermal logger simulation evaluated 7,560 synthetic scenarios.
- AI-assisted schedule optimization reduced worst-case simulated deficit by 60.2% at four samples.
- AI-assisted verification checked all 1,820 four-slot schedules with explicit deletion.
