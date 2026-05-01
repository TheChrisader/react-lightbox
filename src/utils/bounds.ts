export function calculateBounds(
  container: HTMLElement,
  scale: number
): { minX: number; maxX: number; minY: number; maxY: number } {
  const { clientWidth, clientHeight } = container;
  const scaledWidth = clientWidth * scale;
  const scaledHeight = clientHeight * scale;

  const excessWidth = Math.max(0, scaledWidth - clientWidth);
  const excessHeight = Math.max(0, scaledHeight - clientHeight);

  return {
    minX: -excessWidth / 2,
    maxX: excessWidth / 2,
    minY: -excessHeight / 2,
    maxY: excessHeight / 2,
  };
}
