# Microduck Lab — coding agent instructions

- Treat this as a learning lab. Favor small, runnable experiments with explanations over broad refactors.
- Use the official simulator and actual robot policy contracts; do not substitute a made-up physics model.
- Read upstream documentation and inspect the pinned source before changing behavior. Keep upstream source isolated. Track lab-specific implementations in this repository. For changes inside the submodule, create a properly licensed fork or commit patches here; do not leave important work untracked in a detached submodule checkout.
- Use Node 22+ for browser experiments, Python 3.12 and uv for future Python projects. Separate CPU simulation/inference from CUDA training.
- Keep each experiment reproducible: specify model/policy versions, reset conditions, random seed when applicable, action sequence, success measures, and how to run.
- Start with simulation; never automatically deploy to physical hardware. Confirm action limits and safe test conditions with the owner before hardware deployment.
- Run lab tests (`node --test tests/*.test.mjs`) and build/test the simulator for any changes touching it. Report which checks were actually executed.
- Keep Codespaces instructions iPad-friendly. No committed API tokens, credentials, or private robot logs.
