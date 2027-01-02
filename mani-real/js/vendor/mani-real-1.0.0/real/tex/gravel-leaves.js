const c = new URL("./gravel-leaves-c.webp", import.meta.url).href;
const n = new URL("./gravel-leaves-n.webp", import.meta.url).href;
const m = new URL("./gravel-leaves-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-086", "title": "林下腐殖层", "license": "CC0-1.0", "author": "eye-candy.xyz", "tile": 2.14, "mean": [0.3823, 0.2368, 0.1113], "metal": 0.0, "rough": 0.922});
