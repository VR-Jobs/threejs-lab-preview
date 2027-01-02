const c = new URL("./grass-c.webp", import.meta.url).href;
const n = new URL("./grass-n.avif", import.meta.url).href;
const m = new URL("./grass-m.avif", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-084", "title": "花园草坪", "license": "CC0-1.0", "author": "ambientCG / Lennart Demes", "tile": 1.4, "mean": [0.1269, 0.1612, 0.0343], "metal": 0.0, "rough": 0.779});
