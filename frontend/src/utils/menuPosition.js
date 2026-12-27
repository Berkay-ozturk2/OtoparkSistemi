/** Açılır menü ile ekran kenarı arasında kalacak en az boşluk (px) */
const EDGE_GAP = 8;

/**
 * Açılır menünün düğmesine göre yatay konumu (px, `left`): 'start' düğmenin soluna, 'end' sağına hizalar;
 * menü ekrandan taşacaksa içeri kaydırır.
 * button: düğmenin ekrandaki yeri ({ left, right })
 */
export function menuOffset(button, menuWidth, viewportWidth, align = 'start') {
  const wanted = align === 'end' ? button.right - menuWidth : button.left;
  const max = viewportWidth - menuWidth - EDGE_GAP;
  return Math.max(EDGE_GAP, Math.min(wanted, max)) - button.left;
}
