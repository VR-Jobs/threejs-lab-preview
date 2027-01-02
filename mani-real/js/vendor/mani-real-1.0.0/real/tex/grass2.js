const c = new URL("./grass2-c.webp", import.meta.url).href;
const n = new URL("./grass2-n.webp", import.meta.url).href;
const m = new URL("./grass2-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-085", "title": "杂叶草丛", "license": "CC0-1.0", "author": "Charlotte Baglioni", "tile": 2.0, "mean": [0.3198, 0.2357, 0.1061], "metal": 0.0, "rough": 0.685});
