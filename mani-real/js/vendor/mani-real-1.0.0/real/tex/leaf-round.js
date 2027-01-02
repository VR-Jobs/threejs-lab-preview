const c = new URL("./leaf-round.webp", import.meta.url).href;
const n = new URL("./leaf-round-n.webp", import.meta.url).href;
import { card } from '../../kit/real.js';
export default await card(c, n, 0);
