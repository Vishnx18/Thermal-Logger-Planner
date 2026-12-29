# Thermal response and robust allocation

Start at constant ambient. Surface rise $s$, core rise $c$ and probe rise $y$ are in kelvin. Heat capacities are 1 and 3 J/K. Internal and ambient conductances are 0.6 and 0.4 W/K. A pulse adds $Q/C_s$ to the surface only. Between pulses

$$\dot s=-s+0.6c,\qquad \dot c=0.2(s-c),\qquad \tau\dot y=c-y.$$

The first two balances sum after weighting by capacity to give energy loss $0.4s$ W. Eliminating $s$ gives $\ddot c+1.2\dot c+0.08c=0$. Let $l,r$ be the smaller and larger positive roots of $x^2-1.2x+0.08=0$. The core response is $A e^{-lt}+B e^{-rt}$ with $A=(\dot c_0+rc_0)/(r-l)$ and $B=c_0-A$. For positive initial slope the maximum occurs at $\log(1+\dot c_0/(lA))/(r-l)$ clipped to the interval, otherwise at zero. Include the infinite final tail.

Use an integrating factor for the sensor. With $k=1/\tau$ the response is $y_0e^{-kt}+A F(l)+B F(r)$ where

$$F(a)=k(e^{-at}-e^{-kt})/(k-a).$$

At coincident rates use $kt e^{-kt}$. Negative exponents ensure stability. The implementation uses expm1 to limit cancellation and the coincident limit within 1e-10 inverse seconds. Propagation has no integration step. Only sample selection is discretized.

## Minimax decision
For scenario i and slot j let $D_{ij}=P_i-y_{ij}$ where P is the continuous core peak over the whole test. With L arbitrary losses, the worst survivor has the (L+1)th smallest deficit among selected slots. To guarantee error E, each row needs at least L+1 chosen slots with $D_{ij}\le E$.

When the accepted slots are intervals, sweep in increasing right endpoint and fill any shortfall with the latest unused slots in the interval. An optimal completion can exchange its earlier extras for these slots. Already processed intervals have sufficient fixed choices and later intervals containing a displaced slot also contain its rightward replacement. This proves minimum cardinality. For equal right ends only the narrowest interval matters. Extra budget can be filled anywhere without increasing error.

The default tables are checked for contiguous threshold sets during search. An arbitrary thermal history may have a dip followed by a rise. The solver rejects disconnected sets it encounters. Do not assume arbitrary multipulse signals are unimodal. Bisection starts just below zero and at the uniform error. After 42 steps bracket width is at most the original width divided by $2^{42}$ in exact arithmetic. Tied schedules can differ.
