# Learning roadmap

## 1. Observe and control
Run the official simulator. Try forward motion, turning, sitting, recovery and reset. Explore how the camera and touch controls behave on an iPad.

## 2. Inspect the physics and policy
Trace the input → command → policy → actuator → physics → rendering path in the upstream app. Identify the MuJoCo model, collision geometry, observation vector, and ONNX network. Compare the simulation control loop with the training repo's inference code.

## 3. Script a repeatable experiment
Begin with the walk/turn/stop scenario. Integrate its deterministic command schedule into the simulator (rather than simulating keyboard events); reset and log actual position, heading, falls and elapsed simulation time. Add a replayable run and a baseline result.

## 4. Change the world
Add an obstacle or uneven terrain to a test scene, then measure repeatable behavior across environments. Preserve the original model and compare with baseline.

## 5. Train a behavior
Use the official mjlab/PPO training environment on CUDA-capable compute (or an authorized cloud GPU job). Start from a supported task. Inspect observations, rewards, randomization, checkpoints and validation, and track the exact versions used. CPU Codespaces are for editing/basic simulation, not large training runs.

## 6. Test sim-to-real
Export with the official tooling and verify the policy contract, offline simulation, and limitations first. Start physical tests only with explicit owner approval and safe conditions.
