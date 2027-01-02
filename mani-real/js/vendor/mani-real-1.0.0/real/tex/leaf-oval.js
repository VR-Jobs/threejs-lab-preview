const c = new URL("./leaf-oval.webp", import.meta.url).href;
const n = new URL("./leaf-oval-n.webp", import.meta.url).href;
import { card } from '../../kit/real.js';
export default await card(c, n, 0);
