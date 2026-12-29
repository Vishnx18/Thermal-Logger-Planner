# Thermal Logger Planner
Day 010 · Computational mechanics and instrumentation · Vishnu Karthick Pandian C · Amrita Vishwa Vidyapeetham, Coimbatore

Four readings, one missing. How closely can a logger capture the hottest point inside a component after eight impacts? This study chooses a common sampling schedule across 2,520 legal pulse sequences and three first-order sensor responses. It reduces worst-case underestimation from **1.075 K to 0.428 K** in the synthetic example.

[Interactive simulator](https://thermal-logger-planner.vercel.app/) · [Search and pinned Day 009 attribution](NOVELTY.md)

## Reproduce
Use Node 24. No application dependencies. Run these commands from the repository root.

~~~sh
npm ci --offline --ignore-scripts --no-audit
npm run build
npm test
node src/cli.js examples/startup.json
npm run bench
python3 -m pip install -r tests/requirements.txt
python3 tests/reference.py
~~~

Open dist/index.html. Switch between optimized and uniform worst cases. Increase the slowest sensor time constant to 3 s and export both schedules. The simulator runs locally. Browser test setup is in .github/workflows/verify.yml.

## Scope
AI-assisted implementation and documentation. Fixed thermal network, synthetic pulses and discrete lag cases. No experimental calibration, safety guarantee or reuse licence. Source available for inspection.

[Deployed source](https://github.com/Vishnx18/Thermal-Logger-Planner/commit/fd2a680f9d79261fad4c97914ef8d6f7674a2519) · [Report](docs/Report.md) · [Theory](THEORY.md) · [Verification](VALIDATION.md) · [Benchmarks](BENCHMARKS.md) · [Architecture](ARCHITECTURE.md) · [Learning](LEARN.md) · [Interview](INTERVIEW.md)

![Optimized sampling with the 3.2 second reading lost](assets/study.png)
