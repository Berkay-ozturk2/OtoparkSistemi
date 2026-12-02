/** Liste uç noktaları önbellekte her zaman dizi olarak tutulur (SignalR eşitlemesi buna dayanır) */
export const asArray = (x) => (Array.isArray(x) ? x : []);
