const c = new URL("./sandstone-c.webp", import.meta.url).href;
const n = new URL("./sandstone-n.webp", import.meta.url).href;
const m = new URL("./sandstone-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-302", "title": "中世纪粗木板", "license": "CC0-1.0", "author": "ambientCG / Lennart Demes", "tile": 1.5, "mean": [0.5014, 0.3278, 0.1475], "metal": 0.0, "rough": 0.79});
