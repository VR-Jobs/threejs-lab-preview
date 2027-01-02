const c = new URL("./plaster-c.webp", import.meta.url).href;
const n = new URL("./plaster-n.avif", import.meta.url).href;
const m = new URL("./plaster-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-072", "title": "白色涂料墙", "license": "CC0-1.0", "author": "ambientCG / Lennart Demes", "tile": 1.0, "mean": [0.5147, 0.5191, 0.4957], "metal": 0.0, "rough": 0.758});
