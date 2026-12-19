import test from "node:test";
import assert from "node:assert/strict";
import { commandAtTick, timeline } from "../experiments/walk-turn-stop.mjs";

test("phase changes on simulation ticks", () => {
  for (const [tick, phase] of [[0,"settle"],[49,"settle"],[50,"walk"],[199,"walk"],[200,"pause"],[250,"turn"],[350,"stop"],[449,"stop"],[450,"complete"]]) {
    assert.equal(commandAtTick(tick).phase, phase);
  }
});
test("completed run commands zero velocity forever", () => {
  assert.deepEqual(commandAtTick(1000), {phase:"complete",forward:0,lateral:0,yaw:0,done:true});
});
test("timeline is reproducible and includes explicit stop", () => {
  const rows = timeline();
  assert.equal(rows.length,451);
  assert.equal(rows.at(-1).time,9);
  assert.equal(rows.at(-1).done,true);
  assert.deepEqual(rows,timeline());
});
test("reject invalid ticks", () => {
  for (const tick of [-1,1.1,NaN,Infinity]) assert.throws(() => commandAtTick(tick),RangeError);
});
