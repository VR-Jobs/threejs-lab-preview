const c = new URL("./leaf-pine.webp", import.meta.url).href;
const n = new URL("./leaf-pine-n.webp", import.meta.url).href;
import { card } from '../../kit/real.js';
export default await card(c, n, 0);
