import { assignAgent, getVisionAgents } from '../api/vision';
import { camerasToBind } from './plateCamera';

// Otopark art arda değişebilir: bağlama işlemleri sırayla yapılır, yalnızca son seçim uygulanır.
let queue = Promise.resolve();
let latestLot = '';

/**
 * Ortak plaka kameralarını seçili otoparka bağlar; bundan sonra okunan plakalar o otoparka yazılır.
 * → güncel ajan listesi; sırada beklerken başka otopark seçildiyse null
 */
export function bindCamerasToLot(lot) {
  latestLot = lot;
  const result = queue.then(async () => {
    if (latestLot !== lot) return null;
    const agents = await getVisionAgents();
    const moved = await Promise.all(camerasToBind(agents, lot).map((c) => assignAgent(c.id, { lot })));
    return moved.length ? agents.map((a) => moved.find((m) => m.id === a.id) || a) : agents;
  });
  queue = result.catch(() => {});
  return result;
}
