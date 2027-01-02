const c = new URL("./rubber-c.avif", import.meta.url).href;
const n = new URL("./rubber-n.avif", import.meta.url).href;
const m = new URL("./rubber-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-134", "title": "橡胶表面", "license": "CC0-1.0", "author": "ambientCG / Lennart Demes", "tile": 0.75, "mean": [0.0157, 0.0275, 0.0339], "metal": 0.0, "rough": 0.587});
