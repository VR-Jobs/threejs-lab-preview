const c = new URL("./gravel-c.webp", import.meta.url).href;
const n = new URL("./gravel-n.webp", import.meta.url).href;
const m = new URL("./gravel-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-122", "title": "灰色碎石", "license": "CC0-1.0", "author": "ambientCG / Lennart Demes", "tile": 1.6, "mean": [0.1557, 0.1571, 0.1444], "metal": 0.0, "rough": 0.873});
