// The scanned street seating is a box of parts laid out side by side. This is the complete bench in it, its ends moved up against the seat.
import { Group } from 'three';
import set from './bench-parts.js';
const part = ([a, b, x]) => { const p = set.cut([a, -0.1, -0.6], [b, 1.2, 0.6]), h = p.home; return [p, [h[0] + 0.975 + x, h[1], h[2]]]; };
const L = [[-2, 0.06, 0], [-2.2, -2, 0.13], [0.06, 0.3, -0.14]].map(part);
const bench = {
  size: [2.2, 0.87, 0.67],
  make({ at = [0, 0, 0], ry = 0 } = {}) { const g = Object.assign(new Group(), { name: 'Bench' }); for (const [p, o] of L) g.add(p.make({ at: o })); g.position.set(...at); g.rotation.y = ry; return g; },
  parts: () => L.flatMap(([p, o]) => p.parts().map(q => ({ ...q, geometry: q.geometry.translate(...o) }))),
  pieces: () => [bench],
};
export default bench;
