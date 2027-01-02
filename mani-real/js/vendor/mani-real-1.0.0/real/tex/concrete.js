const c = new URL("./concrete-c.webp", import.meta.url).href;
const n = new URL("./concrete-n.avif", import.meta.url).href;
const m = new URL("./concrete-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-068", "title": "浅灰细面水泥", "license": "CC0-1.0", "author": "ambientCG / Lennart Demes", "tile": 1.1, "mean": [0.4818, 0.4818, 0.4818], "metal": 0.0, "rough": 0.758});
