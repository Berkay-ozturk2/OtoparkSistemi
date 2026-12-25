/**
 * Demo araçları ("Demo verisi üret") yalnızca geliştirmede görünür; sunum/üretim derlemesinde gizlidir.
 * Derlenmiş sürümde de gerekiyorsa derlemeden önce VITE_DEMO_TOOLS=true verilir.
 */
export const DEMO_TOOLS = import.meta.env.DEV || import.meta.env.VITE_DEMO_TOOLS === 'true';
