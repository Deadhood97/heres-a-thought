# Research and asset notes

- MIT Mathematics, [Traffic Modeling](https://math.mit.edu/sites/traffic/): backwards-travelling traffic clusters; the animation is an illustrative kinematic model, not a measurement or simulation of a particular road.
- MIT, [traffic experiment comparison](https://math.mit.edu/traffic/?lv=true): observed congestion clusters.
- FHWA, [traffic flow principles](https://ops.fhwa.dot.gov/publications/fhwahop18013/appa.htm): reference supplied in handoff; unavailable during this review, so not relied upon for an additional claim.
- Moyalan et al., [Optimal Control of Emergency Evacuations Leveraging Equivalent Circuit Models](https://escholarship.org/content/qt5kx1c41b/qt5kx1c41b_noSplash_f83967a8ec8e0b03d0b0e8608340cc28.pdf), section 3.2 and table 2: steady-state traffic flow conservation and a model-dependent current-law analogy. Cars/min and amperes are distinct quantities.

All artwork is original SVG/React geometry. Typography uses locally available Arial/Helvetica-compatible system sans-serif, with sans-serif fallback. No external imagery, audio or font files are included.

Proof model: the density plot is the inverse local stretch of the same illustrative vehicle-position mapping, normalized to the free-flow density. The circuit is a schematic ideal DC parallel network, with a source, two branch resistors and a closed return. The example currents (2 A, 1 A, 3 A) are consistent, for example, with an ideal 2 V source and 1 Ω / 2 Ω branches. Animated particles indicate direction and are not individually counted to produce those values. The traffic example assumes no net accumulation over the interval; the analogy concerns the common conservation structure, not identical mechanisms.

Editorial study: the road and circuit share the same continuously transformed paths. The car trajectories use the same illustrative kinematic model tested in `traffic.test.mjs`. Current labels are an illustrative steady-state parallel circuit, not measurements or a claim that cars and charge have the same units or mechanisms. The artwork and paper texture are original SVG geometry; the sans-serif uses system fonts.
