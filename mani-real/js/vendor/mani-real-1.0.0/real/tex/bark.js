const c = new URL("./bark-c.webp", import.meta.url).href;
const n = new URL("./bark-n.avif", import.meta.url).href;
const m = new URL("./bark-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-364", "title": "松树皮", "license": "CC0-1.0", "author": "Dimitrios Savva", "tile": 2.0, "mean": [0.1382, 0.0887, 0.0538], "metal": 0.0, "rough": 0.707});
