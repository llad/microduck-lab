# Microduck Lab

An independent, public lab for exploring Pollen Robotics' Microduck: simulation, behavior design, and reinforcement learning. The first milestone is an iPad-friendly development setup.

## Start on an iPad

1. On GitHub, choose **Code → Codespaces → Create codespace on main**. Allow time for the first setup: this downloads the simulator, its Git LFS assets, and JavaScript dependencies.
2. Open the Codespaces terminal and run:

   ```bash
   bash scripts/run-simulator.sh
   ```

3. Open port **5173** in the Ports panel (Open in Browser). Keep the port private. Use the simulator's touch controls or a connected controller; a keyboard also works.
4. Stop the server with Ctrl+C; stop the Codespace when finished to conserve compute time.

If setup did not complete, run `bash scripts/setup-simulator.sh` first. A CPU Codespace is sufficient for serving the browser app; the browser handles the simulation. GPU training is a separate workflow.

You can also try the [official hosted simulator](https://huggingface.co/spaces/pollen-robotics/microduck-simulator) without a Codespace.

## Local or cloud development

Prerequisites: Git, Git LFS, Bash, Node.js 22 or newer.

```bash
git clone https://github.com/llad/microduck-lab.git
cd microduck-lab
bash scripts/setup-simulator.sh
bash scripts/run-simulator.sh
```

The official simulator is a Git submodule at `upstream/simulator`, pinned to [a0d6bdc](https://huggingface.co/spaces/pollen-robotics/microduck-simulator/commit/a0d6bdcb515a73dbcae72ef6b5d281f18cf5da7d). Its original source, license and assets remain upstream; the setup script fetches them. Do not use `git submodule update --remote` casually: an upgrade should be a deliberate, tested commit.

Run lab tests with `node --test tests/*.test.mjs`. Run the upstream tests and build with `cd upstream/simulator/app && npm test && npm run build`.

## Lab layout

- `upstream/simulator/`: official MuJoCo WebAssembly / ONNX browser implementation.
- `scripts/`: dependency setup and simulator launcher.
- `experiments/`: reproducible scenario definitions and original experiment code.
- `tests/`: tests for lab code.
- `docs/`: learning roadmap and experiment workflow.
- `AGENTS.md`: guidance for coding agents.

## First experiment

Start with [walk, turn, stop](experiments/README.md). The scenario command generator and tests are included; the generator is **not yet connected to the simulator's policy loop**. Reproduce the run manually first, then use Codex to implement the integration and measurement.

## Upstream references

- [Simulator source](https://huggingface.co/spaces/pollen-robotics/microduck-simulator/tree/main)
- [Training environments and sim-to-real pipeline](https://github.com/pollen-robotics/microduck_rl)
- [Robot firmware and runtime](https://github.com/pollen-robotics/microduck)
- [Robot simulation documentation](https://github.com/pollen-robotics/microduck/blob/main/docs/robot/simulation.md)

This lab is not affiliated with Pollen Robotics. The upstream app uses Apache-2.0; upstream models and assets retain their respective terms. Review those terms before redistributing model weights, meshes, or generated builds. Public repository: never commit secrets, robot pairing details, or private logs.
