export function createFrameClock() {
  const start = performance.now();
  let last = start;
  return () => {
    const now = performance.now();
    const delta = Math.min(0.1, (now - last) / 1000);
    last = now;
    return { time: (now - start) / 1000, delta };
  };
}
