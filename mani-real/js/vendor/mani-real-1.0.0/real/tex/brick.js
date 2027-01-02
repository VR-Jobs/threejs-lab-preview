const c = new URL("./brick-c.webp", import.meta.url).href;
const n = new URL("./brick-n.webp", import.meta.url).href;
const m = new URL("./brick-m.webp", import.meta.url).href;
import { texSet } from '../../kit/real.js';
export default await texSet(c, n, m, {"id": "MT-008", "title": "中世纪红砖", "license": "CC0-1.0", "author": "Rob Tuytel", "tile": 2.0, "mean": [0.2275, 0.1332, 0.0881], "metal": 0.0, "rough": 0.937});
