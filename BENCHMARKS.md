# Measurements
Linux AMD EPYC 9V74, Node 24.24.0, single process. npm run bench warms three times and times 21 complete paired studies including scenario generation. Median 186.927 ms, nearest-rank p95 699.947 ms. Peak RSS 240,012 KiB includes the runtime and garbage collection. Browser rendering excluded. Host load affects latency.

Schedule | Seconds after shutdown | Worst deficit K
---|---|---:
Uniform | 0, 2, 4, 6 | 1.074996
Optimized | 2.4, 2.8, 3.2, 3.6 | 0.428136

See benchmarks/results.json and benchmarks/reference.json. For R scenarios and M slots storage is O(R(M+n)) including n pulse IDs. The search takes O(42(RM + M²)) after scenario construction, plus O(R B log B) for witness sorting at budget B. Order enumeration can grow factorially.
