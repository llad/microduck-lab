# Experiment 001: walk, turn, stop

Goal: establish a repeatable flat-ground locomotion baseline, then measure whether additional behaviors change stability or accuracy.

**Currently runnable:** a command schedule generator independent of the robot. **Not yet wired:** actual MuJoCo loop, simulated trajectory and measurements. No training or physical hardware is required.

```bash
node experiments/walk-turn-stop.mjs
node --test tests/*.test.mjs
```

Manual simulator protocol: reset on flat ground, allow the robot to settle, walk forward, stop, turn, stop. The generated timeline specifies nominal intent in m/s and rad/s; manual input is an approximation. The schedule uses 50 Hz commands and a conservative initial pace. On integration, map these values to the pinned simulator's command contract and verify supported limits.

Record start/end position and heading, elapsed simulation time, whether it fell, and whether it remained stable after stopping. Repeat five times from the same initial conditions. Compare with an unchanged upstream run; do not claim physical performance from this experiment.

Next: expose an experiment runner in the upstream game loop, disable competing manual input while it runs, log actual simulation state, and add a reset-and-repeat button.
