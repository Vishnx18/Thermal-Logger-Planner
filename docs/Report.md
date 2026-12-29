# Sampling the cooldown of an impact batch
## Abstract and motivation
A logger retaining four readings can miss the temperature maximum when a probe responds slowly or a record disappears. This simulation compares equal spacing with a common minimax schedule under one deletion. A test engineer could use the experiment to decide which timing assumptions to investigate on a rig.
## Prior methods and design
[Day 009 and external comparisons](../NOVELTY.md) motivate separating the true core peak from the observation process. The [derivation](../THEORY.md) couples a two-mass impact response to a first-order probe. The JavaScript implementation enumerates allowed orders, caches readings and uses interval multicover to search a deficit threshold. The [architecture](../ARCHITECTURE.md) exposes both methods through a CLI and a standalone application.
## Experiment and results
Eight synthetic pulses at 0.7 s intervals, four disjoint precedence pairs and probe time constants of 0.15, 0.4 and 1 s define 7,560 cases. Candidate times span shutdown through 6 s at 0.4 s increments. The [benchmark](../BENCHMARKS.md) shows a 60.2% reduction in worst shortfall at fixed budget. With two readings the optimized error rises to 0.517 K. Replacing the slowest probe by a 3 s case raises the four-reading deficit to 1.599 K. Thus extra readings alone cannot remove lag. See [independent verification](../VALIDATION.md).
## Limitations and next experiment
A missing reading is adversarial. Burst loss, time jitter, calibration drift and probe back-action are excluded. The three lags are individual scenarios, with no guarantee between them. Clustered schedules could be fragile to a single long outage. Test contiguous blackout intervals next, then compare with calibrated measurements.
## References
[SciPy matrix exponential](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.expm.html) · [Scheduled Sampling for Robust Sensing](https://opendl.ifip-tc6.org/db/conf/cnsm/cnsm2014/LimamN14.pdf) · [Heat pulse methods](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2017RG000584)
