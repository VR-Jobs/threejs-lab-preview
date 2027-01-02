const c = new URL("./slate-c.webp", import.meta.url).href;
const n = new URL("./slate-n.avif", import.meta.url).href;
const m = new URL("./slate-m.avif", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-178", "title": "褐灰岩", "license": "CC0-1.0", "author": "ambientCG / Lennart Demes", "tile": 1.0, "mean": [0.1101, 0.0808, 0.0679], "metal": 0.0, "rough": 0.683});
