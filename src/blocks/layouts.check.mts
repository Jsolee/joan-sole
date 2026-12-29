// node src/blocks/layouts.check.mts: no two blocks share a spot, nothing sinks into the ground, and every scene is drawn.
import assert from "node:assert/strict";
import { bake, layouts, N, STRIDE, stats, withAI } from "./layouts.ts";
import { scenes } from "./scenes.ts";

assert.deepEqual(Object.keys(layouts).sort(), Object.keys(scenes).sort());
for (const [name, layout] of Object.entries(layouts)) {
  const a = bake(layout), seen = new Set<string>();
  let shown = 0;
  for (let i = 0; i < N; i++) {
    const [x, y, z, s] = a.subarray(i * STRIDE);
    assert.ok([x, y, z].every(Number.isFinite), `${name} ${i}`);
    if (!s) continue;
    shown++;
    assert.ok(y >= 0.49, `${name}: block ${i} is underground`);
    const spot = [x, y, z].map((v) => Math.round(v * 10)).join();
    assert.ok(!seen.has(spot), `${name}: two blocks at ${spot}`);
    seen.add(spot);
  }
  console.log(name.padEnd(9), shown);
}
assert.equal(N, 3273);
assert.equal(withAI.filter(Boolean).length, 2777);
assert.equal(stats("bitllets")!.n, 492);
