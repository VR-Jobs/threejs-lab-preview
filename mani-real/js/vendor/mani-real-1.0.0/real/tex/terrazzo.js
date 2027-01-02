const c = new URL("./terrazzo-c.webp", import.meta.url).href;
const n = new URL("./terrazzo-n.webp", import.meta.url).href;
const m = new URL("./terrazzo-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-335", "title": "白水磨石", "license": "CC0-1.0", "author": "ambientCG / Lennart Demes", "tile": 1.0, "mean": [0.7065, 0.6696, 0.6309], "metal": 0.0, "rough": 0.223});
